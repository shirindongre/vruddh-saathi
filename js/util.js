/* Vruddh Saathi - small helpers shared by every page */
window.VS = window.VS || {};

(function (VS) {
  // Build DOM nodes safely (text is always inserted as text, never as HTML).
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v; // only used with trusted, static strings
        else if (k === 'dataset') Object.assign(el.dataset, v);
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'value') el.value = v;
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return el;
  }

  function toast(msg) {
    let box = document.getElementById('toast');
    if (!box) { box = h('div', { id: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.append(box); }
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => box.classList.remove('show'), 3200);
  }

  const pad = (n) => String(n).padStart(2, '0');
  function todayKey(d = new Date()) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function fmtDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function daysBetween(a, b) { return Math.floor((new Date(b) - new Date(a)) / 86400000); }
  function fmtTime(ts) { return new Date(ts).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }); }

  // Deterministic "daily" randomness: same questions all day, new ones tomorrow.
  function seedFrom(str) { let s = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { s = Math.imul(s ^ str.charCodeAt(i), 3432918353); s = (s << 13) | (s >>> 19); } return s >>> 0; }
  function rng(seed) { let a = seed; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(arr, rand = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---- Pin code helpers (approximate, based on India Post's first digits) ----
  const CITY_BY_PREFIX = [
    ['400', 'Mumbai'], ['401', 'Mumbai region'], ['402', 'Raigad'], ['410', 'Navi Mumbai / Pune region'],
    ['411', 'Pune'], ['412', 'Pune'], ['413', 'Solapur region'], ['422', 'Nashik'], ['431', 'Chhatrapati Sambhajinagar'], ['440', 'Nagpur'],
    ['110', 'Delhi'], ['560', 'Bengaluru'], ['600', 'Chennai'], ['500', 'Hyderabad'], ['700', 'Kolkata'],
    ['380', 'Ahmedabad'], ['302', 'Jaipur'], ['390', 'Vadodara'], ['395', 'Surat'], ['682', 'Kochi'], ['226', 'Lucknow'], ['462', 'Bhopal'], ['452', 'Indore'],
  ];
  function cityFromPin(pin) {
    pin = String(pin || '');
    const hit = CITY_BY_PREFIX.find(([p]) => pin.startsWith(p));
    return hit ? hit[1] : null;
  }
  function stateFromPin(pin) {
    pin = String(pin || '');
    if (!/^\d{6}$/.test(pin)) return null;
    const p3 = pin.slice(0, 3), p2 = +pin.slice(0, 2);
    if (p3 === '403') return 'Goa';
    if (p3 === '737') return 'Sikkim';
    if (p3 === '605') return 'Puducherry';
    if (p2 === 11) return 'Delhi';
    if (p2 === 12 || p2 === 13) return 'Haryana';
    if (p2 >= 14 && p2 <= 16) return 'Punjab';
    if (p2 === 17) return 'Himachal Pradesh';
    if (p2 === 18 || p2 === 19) return 'Jammu & Kashmir';
    if (p2 >= 20 && p2 <= 28) return 'Uttar Pradesh / Uttarakhand';
    if (p2 >= 30 && p2 <= 34) return 'Rajasthan';
    if (p2 >= 36 && p2 <= 39) return 'Gujarat';
    if (p2 >= 40 && p2 <= 44) return 'Maharashtra';
    if (p2 >= 45 && p2 <= 48) return 'Madhya Pradesh';
    if (p2 === 49) return 'Chhattisgarh';
    if (p2 === 50) return 'Telangana';
    if (p2 >= 51 && p2 <= 53) return 'Andhra Pradesh';
    if (p2 >= 56 && p2 <= 59) return 'Karnataka';
    if (p2 >= 60 && p2 <= 64) return 'Tamil Nadu';
    if (p2 >= 67 && p2 <= 69) return 'Kerala';
    if (p2 >= 70 && p2 <= 74) return 'West Bengal';
    if (p2 >= 75 && p2 <= 77) return 'Odisha';
    if (p2 === 78) return 'Assam';
    if (p2 === 79) return 'North-East';
    if (p2 >= 80 && p2 <= 85) return 'Bihar / Jharkhand';
    return null;
  }

  VS.h = h; VS.toast = toast; VS.todayKey = todayKey; VS.fmtDate = fmtDate; VS.daysBetween = daysBetween; VS.fmtTime = fmtTime;
  VS.seedFrom = seedFrom; VS.rng = rng; VS.shuffle = shuffle; VS.cityFromPin = cityFromPin; VS.stateFromPin = stateFromPin;
})(window.VS);
