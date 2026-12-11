/* Vruddh Saathi - router, page frame, sign-in, home dashboard */
(function (VS) {
  const { h, toast } = VS;
  const store = VS.store;

  VS.routes = [];
  VS.route = (pattern, def) => VS.routes.push(Object.assign({ re: pattern }, def));

  const go = (path) => { location.hash = '#' + path; };
  VS.go = go;

  // ------------------------------------------------------------------ frame
  function frame(def, body, me) {
    const unread = me ? store.totalUnread() : 0;
    const prefs = me ? store.prefs() : { textSize: 1 };
    document.documentElement.style.setProperty('--zoom', prefs.textSize);

    const top = h('header', { class: 'topbar' },
      h('a', { class: 'brand', href: '#/home', 'aria-label': 'Vruddh Saathi home' },
        h('span', { class: 'brand-mark', 'aria-hidden': 'true' }, 'वृ'),
        h('span', { class: 'brand-text' }, h('b', null, 'Vruddh Saathi'), h('small', null, 'your friendly helper'))),
      me && h('div', { class: 'top-actions' },
        h('div', { class: 'sizer', role: 'group', 'aria-label': 'Text size' },
          h('button', { class: 'chip', title: 'Smaller text', 'aria-label': 'Smaller text', onclick: () => store.setPrefs({ textSize: Math.max(0.9, +(prefs.textSize - 0.1).toFixed(2)) }) }, 'A−'),
          h('button', { class: 'chip', title: 'Bigger text', 'aria-label': 'Bigger text', onclick: () => store.setPrefs({ textSize: Math.min(1.5, +(prefs.textSize + 0.1).toFixed(2)) }) }, 'A+')),
        h('a', { class: 'chip', href: '#/friends' }, '💬 Friends', unread ? h('span', { class: 'dot' }, unread) : null),
        h('a', { class: 'chip', href: '#/profile' }, '👤 ' + store.firstName(me))));

    const crumbs = def.back && h('nav', { class: 'crumbs' },
      h('a', { class: 'back', href: '#' + def.back }, '← Back'),
      def.crumb && h('span', { class: 'crumb-title' }, def.crumb));

    return h('div', { class: 'shell' }, top, h('main', { id: 'main', tabindex: '-1' }, crumbs, body),
      h('footer', { class: 'foot' }, 'Vruddh Saathi gives general information, not medical advice. Always check with your doctor before changing medicines or starting a remedy.'));
  }

  // ------------------------------------------------------------------ boot / render
  let cleanup = null;
  VS.render = function () {
    if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; }
    const path = (location.hash || '#/home').slice(1) || '/home';
    const me = store.me();
    let def = null, m = null;
    for (const r of VS.routes) { m = path.match(r.re); if (m) { def = r; break; } }
    if (!def) def = { render: notFound };
    if (!me && !def.public) { go('/login'); return; }
    if (me && def.public) { go('/home'); return; }
    const ctx = { me, params: m ? m.slice(1) : [], onLeave: (fn) => { cleanup = fn; } };
    let body;
    try { body = def.render(ctx); } catch (e) { console.error(e); body = h('div', { class: 'card' }, h('h2', null, 'Something went wrong'), h('p', null, String(e.message || e))); }
    const root = document.getElementById('root');
    const y = window.scrollY, same = VS._lastPath === path;
    VS._lastPath = path; VS._current = def;
    root.replaceChildren(frame(def, body, me));
    document.title = (def.crumb ? def.crumb + ' · ' : '') + 'Vruddh Saathi';
    window.scrollTo(0, same ? y : 0);
  };

  // Re-render when data changes, except while the person is typing in a field.
  let pending = false;
  VS.softRender = function () {
    if (VS._current && VS._current.noAutoRender) return; // games and chat update themselves
    const a = document.activeElement;
    if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { if (!pending) { pending = true; a.addEventListener('blur', () => { pending = false; VS.render(); }, { once: true }); } return; }
    VS.render();
  };

  function notFound() { return h('div', { class: 'card' }, h('h2', null, 'Page not found'), h('a', { class: 'btn', href: '#/home' }, 'Go to home')); }

  // ------------------------------------------------------------------ sign in
  VS.route(/^\/login$/, {
    public: true, crumb: 'Sign in',
    render() {
      const f = {};
      const err = h('p', { class: 'error', role: 'alert' });
      const field = (label, input, hint) => h('label', { class: 'field' }, h('span', null, label), input, hint && h('small', null, hint));
      f.email = h('input', { type: 'email', required: true, autocomplete: 'email', placeholder: 'name@example.com' });
      f.gender = h('select', { required: true },
        h('option', { value: '' }, 'Please choose'), h('option', { value: 'woman' }, 'Woman'), h('option', { value: 'man' }, 'Man'), h('option', { value: 'other' }, 'Other / prefer not to say'));
      f.age = h('input', { type: 'number', min: 18, max: 120, inputmode: 'numeric', required: true, placeholder: 'e.g. 68' });
      f.pin = h('input', { type: 'text', inputmode: 'numeric', pattern: '[0-9]{6}', maxlength: 6, required: true, placeholder: '6 digits, e.g. 411001' });
      const form = h('form', { class: 'login-form', novalidate: true, onsubmit: (ev) => {
        ev.preventDefault(); err.textContent = '';
        const email = f.email.value.trim();
        if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'Please type your email address, like name@example.com'; f.email.focus(); return; }
        if (!f.gender.value) { err.textContent = 'Please choose one of the options for gender.'; f.gender.focus(); return; }
        const age = +f.age.value; if (!(age >= 18 && age <= 120)) { err.textContent = 'Please type your age as a number.'; f.age.focus(); return; }
        if (!/^\d{6}$/.test(f.pin.value.trim())) { err.textContent = 'Pin code must be exactly 6 digits.'; f.pin.focus(); return; }
        store.signIn({ email, gender: f.gender.value, age, pin: f.pin.value.trim() });
        go('/home');
      } },
        field('Email', f.email), field('Gender', f.gender), field('Age', f.age), field('Pin code', f.pin, 'We use it to show help near your home.'),
        err, h('button', { class: 'btn big', type: 'submit' }, 'Let\'s begin →'),
        h('p', { class: 'fine' }, 'That is all we ask. There is no password. Your details stay in this browser.'));

      // If this email already signed in on this device, fill in the rest for them.
      f.email.addEventListener('change', () => {
        const u = store.users()[f.email.value.trim().toLowerCase()];
        if (u) { f.gender.value = u.gender; f.age.value = u.age; f.pin.value = u.pin; }
      });

      return h('section', { class: 'login' },
        h('div', { class: 'login-art', 'aria-hidden': 'true' }, h('span', null, '🪔'), h('span', null, '☕'), h('span', null, '📻')),
        h('div', { class: 'login-card' },
          h('h1', null, 'Namaste! ', h('span', { class: 'wave' }, '🙏')),
          h('p', { class: 'lead' }, 'Vruddh Saathi helps with medicines, treatment, healthy habits, home help, hobbies, games and keeping in touch with friends.'),
          form));
    },
  });

  // ------------------------------------------------------------------ home dashboard
  const TILES = [
    { path: '/medicine', cls: 'marigold', e: '💊', t: 'Medicine tracker', s: 'Photo of your prescription. We make the schedule.' },
    { path: '/treatment', cls: 'brick', e: '🩺', t: 'Find treatment', s: 'Health schemes and home remedies' },
    { path: '/practices', cls: 'saffron', e: '🧘', t: 'Healthy practices', s: 'Yoga and healthy recipes' },
    { path: '/services', cls: 'rose', e: '🏠', t: 'Home services', s: 'Housekeeping, groceries and cab' },
    { path: '/hobbies', cls: 'maroon', e: '🎨', t: 'Hobbies', s: '25 ideas you can enjoy near home' },
    { path: '/games', cls: 'sand', e: '🎲', t: 'Daily games', s: 'Three gentle brain teasers, fresh every day' },
    { path: '/friends', cls: 'terracotta', e: '💬', t: 'Friends & chat', s: 'Find friends by email and share your thoughts' },
  ];

  VS.route(/^\/home$/, {
    crumb: '',
    render({ me }) {
      const hour = new Date().getHours();
      const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
      const tiles = TILES.map((t, i) => {
        let extra = null;
        if (t.path === '/medicine') extra = medicineGlance();
        if (t.path === '/games') { const n = store.gamesDoneToday().length; extra = h('span', { class: 'glance' }, n + ' of 3 played today' + (store.gameStreak() ? ' · 🔥 ' + store.gameStreak() + '-day streak' : '')); }
        if (t.path === '/friends') { const n = store.totalUnread(); if (n) extra = h('span', { class: 'glance' }, n + ' new'); }
        return h('a', { class: 'tile ' + t.cls, href: '#' + t.path, style: `--i:${i}` },
          h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, t.e),
          h('span', { class: 'tile-body' }, h('span', { class: 'tile-title' }, t.t), h('span', { class: 'tile-sub' }, t.s), extra),
          h('span', { class: 'tile-go', 'aria-hidden': 'true' }, '→'));
      });
      return h('div', null,
        h('section', { class: 'hello' },
          h('h1', null, greet + ', ' + store.firstName(me) + '!'),
          h('p', { class: 'lead' }, 'What would you like to do today?')),
        h('div', { class: 'tiles' }, tiles));
    },
  });

  function medicineGlance() {
    const meds = store.meds().filter((m) => store.medActiveOn(m));
    if (!meds.length) return h('span', { class: 'glance' }, 'Nothing added yet');
    const doses = store.doses()[VS.todayKey()] || {};
    let total = 0, done = 0;
    meds.forEach((m) => m.slots.forEach((s) => { total++; if (doses[m.id + '|' + s]) done++; }));
    return h('span', { class: 'glance' }, total ? `${done} of ${total} doses taken today` : 'Only "when needed" medicines');
  }

  // ------------------------------------------------------------------ profile
  VS.route(/^\/profile$/, {
    back: '/home', crumb: 'Your profile',
    render({ me }) {
      const sel = h('select', null, ['woman', 'man', 'other'].map((g) => h('option', { value: g, selected: g === me.gender }, { woman: 'Woman', man: 'Man', other: 'Other / prefer not to say' }[g])));
      const age = h('input', { type: 'number', min: 18, max: 120, value: me.age });
      const pin = h('input', { type: 'text', inputmode: 'numeric', maxlength: 6, value: me.pin });
      const state = VS.stateFromPin(me.pin), city = VS.cityFromPin(me.pin);
      return h('section', { class: 'card narrow' },
        h('h2', null, 'Your details'),
        h('p', null, h('b', null, 'Email: '), me.email),
        h('label', { class: 'field' }, h('span', null, 'Gender'), sel),
        h('label', { class: 'field' }, h('span', null, 'Age'), age),
        h('label', { class: 'field' }, h('span', null, 'Pin code'), pin, h('small', null, city || state ? `We read this as ${[city, state].filter(Boolean).join(', ')}.` : '')),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick: () => {
            if (!/^\d{6}$/.test(pin.value.trim()) || !(+age.value >= 18)) { toast('Please check your age and pin code.'); return; }
            store.signIn({ email: me.email, gender: sel.value, age: +age.value, pin: pin.value.trim() }); toast('Saved.'); go('/home');
          } }, 'Save'),
          h('button', { class: 'btn ghost', onclick: () => { store.signOut(); go('/login'); } }, 'Sign out')));
    },
  });

  // ------------------------------------------------------------------ small shared pieces
  VS.ui = {
    sectionMenu(items) {
      return h('div', { class: 'tiles two' }, items.map((t, i) =>
        h('a', { class: 'tile ' + t.cls, href: '#' + t.path, style: `--i:${i}` },
          h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, t.e),
          h('span', { class: 'tile-body' }, h('span', { class: 'tile-title' }, t.t), h('span', { class: 'tile-sub' }, t.s)),
          h('span', { class: 'tile-go', 'aria-hidden': 'true' }, '→'))));
    },
    chip(text, cls) { return h('span', { class: 'tag ' + (cls || '') }, text); },
    share(text) {
      return h('button', { class: 'btn ghost small', onclick: () => { VS.draft = { text }; go('/friends'); } }, '💬 Tell a friend');
    },
    youtubeEmbed(channelId, title) {
      const uploads = 'UU' + channelId.slice(2);
      return h('div', { class: 'video' },
        h('iframe', { src: 'https://www.youtube-nocookie.com/embed/videoseries?list=' + uploads, title, loading: 'lazy', allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
    },
  };
})(window.VS);
