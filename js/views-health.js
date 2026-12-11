/* Vruddh Saathi - medicine tracker, find treatment (schemes, remedies), healthy practices */
(function (VS) {
  const { h, toast } = VS;
  const store = VS.store;
  const C = VS.content;

  const SLOT = {
    morning: { label: 'Morning', e: '🌅' },
    afternoon: { label: 'Afternoon', e: '☀️' },
    night: { label: 'Night', e: '🌙' },
  };
  const FOOD = { any: '', before: 'before food', after: 'after food', with: 'with food' };

  // ================================================================== Medicine tracker
  let draft = null; // review panel state survives re-renders: { rows, raw, busy, progress, msg }

  const SAMPLE = `Dr. Mehta Clinic
Rx
1. Tab. Telmisartan 40 mg 1-0-0 after breakfast x 30 days
2. Tab. Metformin 500 mg 1-0-1 after food x 30 days
3. Cap. Pantoprazole 40 mg 1-0-0 before food x 15 days
4. Tab. Atorvastatin 10 mg HS x 30 days
5. Tab. Paracetamol 650 mg SOS`;

  function rowEditor(row, i, rerender) {
    const nm = h('input', { type: 'text', value: row.name, 'aria-label': 'Medicine name', oninput: (e) => { row.name = e.target.value; } });
    const st = h('input', { type: 'text', value: row.strength || '', placeholder: 'e.g. 500 mg', 'aria-label': 'Strength', oninput: (e) => { row.strength = e.target.value; } });
    const days = h('input', { type: 'number', min: 1, max: 400, value: row.days || '', placeholder: 'ongoing', 'aria-label': 'Number of days', oninput: (e) => { row.days = e.target.value ? +e.target.value : null; } });
    const food = h('select', { 'aria-label': 'Food', onchange: (e) => { row.food = e.target.value; } },
      Object.entries({ any: 'Any time', before: 'Before food', after: 'After food', with: 'With food' }).map(([v, l]) => h('option', { value: v, selected: row.food === v }, l)));
    const slots = h('div', { class: 'slotpick' }, Object.entries(SLOT).map(([k, s]) =>
      h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: row.slots.includes(k), onchange: (e) => { row.slots = e.target.checked ? [...new Set([...row.slots, k])] : row.slots.filter((x) => x !== k); } }), s.e + ' ' + s.label)));
    return h('div', { class: 'med-edit' },
      h('div', { class: 'grid2' }, h('label', { class: 'field' }, h('span', null, 'Medicine'), nm), h('label', { class: 'field' }, h('span', null, 'Strength'), st)),
      slots,
      h('div', { class: 'grid2' }, h('label', { class: 'field' }, h('span', null, 'Food'), food), h('label', { class: 'field' }, h('span', null, 'For how many days?'), days)),
      row.asNeeded && h('p', { class: 'fine' }, 'Marked "when needed" (SOS). It will be listed but not scheduled.'),
      row.guessedSlots && h('p', { class: 'fine warn' }, 'We could not read the timing for this one, so please tick the right times.'),
      h('button', { class: 'btn ghost small', onclick: () => { draft.rows.splice(i, 1); rerender(); } }, 'Remove this row'));
  }

  function reviewPanel(rerender) {
    const rows = draft.rows;
    return h('section', { class: 'card review' },
      h('h2', null, '✅ Please check what we found'),
      h('p', null, 'Handwriting is hard to read, even for people. Fix anything that looks wrong, then save.'),
      rows.length ? rows.map((r, i) => rowEditor(r, i, rerender)) : h('p', { class: 'fine warn' }, 'We could not find any medicine lines in the photo. Add them below, or try a clearer, well-lit photo.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: () => { rows.push({ name: '', strength: '', slots: ['morning'], food: 'any', days: null }); rerender(); } }, '+ Add a row'),
        h('button', { class: 'btn', onclick: () => {
          const ok = rows.filter((r) => r.name.trim());
          if (!ok.length) { toast('Nothing to save yet.'); return; }
          store.addMeds(ok.map((r) => ({ name: r.name.trim(), strength: (r.strength || '').trim(), slots: r.slots, food: r.food, days: r.days, asNeeded: !!r.asNeeded, source: 'photo' })));
          draft = null; toast(ok.length + ' medicine(s) added to your tracker.'); VS.render();
        } }, 'Save to my tracker'),
        h('button', { class: 'btn ghost', onclick: () => { draft = null; VS.render(); } }, 'Cancel')),
      draft.raw && h('details', { class: 'raw' }, h('summary', null, 'Show the text that was read from the photo'), h('pre', null, draft.raw)));
  }

  function addPanel() {
    const fileInput = h('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true, id: 'rx-file', onchange: async (e) => {
      const f = e.target.files[0]; if (!f) return;
      draft = { rows: [], raw: '', busy: true, progress: 0, preview: URL.createObjectURL(f) };
      VS.render();
      try {
        const text = await VS.ocr.readImage(f, (p) => { draft.progress = p; const b = document.getElementById('ocr-bar'); if (b) b.style.width = Math.round(p * 100) + '%'; });
        draft.raw = text; draft.rows = VS.ocr.parsePrescription(text);
      } catch (err) { draft.msg = err.message; }
      draft.busy = false; VS.render();
    } });
    return h('section', { class: 'card add-med' },
      h('h2', null, 'Add medicines'),
      h('p', null, 'Take a clear photo of the doctor\'s prescription. We read it and build your schedule. You get to check it first.'),
      fileInput,
      h('div', { class: 'row' },
        h('label', { class: 'btn big', for: 'rx-file', tabindex: 0 }, '📷 Photo of prescription'),
        h('button', { class: 'btn ghost', onclick: () => { draft = { rows: [], raw: '' }; draft.rows = VS.ocr.parsePrescription(SAMPLE); draft.raw = SAMPLE; VS.render(); } }, 'Try a sample prescription'),
        h('button', { class: 'btn ghost', onclick: () => { draft = { rows: [{ name: '', strength: '', slots: ['morning'], food: 'any', days: null }], raw: '' }; VS.render(); } }, '✍️ Type one in')));
  }

  function busyPanel() {
    return h('section', { class: 'card' },
      h('h2', null, 'Reading your prescription…'),
      draft.preview && h('img', { class: 'rx-preview', src: draft.preview, alt: 'Your prescription photo' }),
      h('div', { class: 'bar' }, h('div', { id: 'ocr-bar', style: 'width:' + Math.round((draft.progress || 0) * 100) + '%' })),
      h('p', { class: 'fine' }, 'This takes about half a minute the first time. The photo stays on your device.'));
  }

  function scheduleToday() {
    const meds = store.meds().filter((m) => store.medActiveOn(m) && !m.asNeeded);
    const prefs = store.prefs(); const today = VS.todayKey(); const doses = store.doses()[today] || {};
    if (!meds.length) return h('section', { class: 'card empty' }, h('h2', null, 'Today'), h('p', null, 'No medicines yet. Add your prescription above and your schedule will appear here.'));
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    return h('section', { class: 'today' }, h('h2', null, 'Today\'s medicines'),
      Object.entries(SLOT).map(([slot, s]) => {
        const items = meds.filter((m) => m.slots.includes(slot));
        if (!items.length) return null;
        const [hh, mm] = prefs.slotTimes[slot].split(':').map(Number);
        const due = nowMin >= hh * 60 + mm;
        const allDone = items.every((m) => doses[m.id + '|' + slot]);
        return h('div', { class: 'slot' + (allDone ? ' done' : '') + (due && !allDone ? ' due' : '') },
          h('div', { class: 'slot-head' }, h('span', { class: 'slot-emoji' }, s.e), h('b', null, s.label), h('span', { class: 'slot-time' }, prefs.slotTimes[slot]), allDone && h('span', { class: 'tag' }, 'All done ✓'), due && !allDone && h('span', { class: 'tag hot' }, 'Time now')),
          items.map((m) => {
            const t = doses[m.id + '|' + slot];
            return h('div', { class: 'dose' + (t ? ' taken' : '') },
              h('div', { class: 'dose-info' }, h('b', null, m.name + (m.strength ? ' ' + m.strength : '')), h('small', null, [FOOD[m.food], store.daysLeft(m) != null ? store.daysLeft(m) + ' day(s) left' : ''].filter(Boolean).join(' · '))),
              h('button', { class: 'btn small ' + (t ? 'done' : ''), 'aria-pressed': t ? 'true' : 'false', onclick: () => store.toggleDose(m.id, slot) }, t ? '✓ Taken ' + VS.fmtTime(t) : 'Mark as taken'));
          }));
      }));
  }

  function remindersCard() {
    const prefs = store.prefs();
    const times = Object.entries(SLOT).map(([k, s]) => h('label', { class: 'field inline' }, h('span', null, s.e + ' ' + s.label), h('input', { type: 'time', value: prefs.slotTimes[k], onchange: (e) => store.setPrefs({ slotTimes: Object.assign({}, prefs.slotTimes, { [k]: e.target.value }) }) })));
    return h('details', { class: 'card soft' }, h('summary', null, '⏰ Reminder times'),
      h('div', { class: 'grid3' }, times),
      h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: prefs.notify, onchange: async (e) => {
        if (e.target.checked && 'Notification' in window && Notification.permission !== 'granted') {
          const p = await Notification.requestPermission(); if (p !== 'granted') { e.target.checked = false; toast('Notifications were not allowed in your browser.'); return; }
        }
        store.setPrefs({ notify: e.target.checked });
      } }), ' Pop up a reminder at these times (only while this page is open)'));
  }

  function allMedsList() {
    const meds = store.meds();
    if (!meds.length) return null;
    return h('section', { class: 'card' }, h('h2', null, 'All my medicines'),
      h('ul', { class: 'medlist' }, meds.map((m) => {
        const active = store.medActiveOn(m);
        return h('li', { class: active ? '' : 'finished' },
          h('div', null, h('b', null, m.name + (m.strength ? ' ' + m.strength : '')),
            h('small', null, m.asNeeded ? 'When needed' : m.slots.map((s) => SLOT[s].label).join(', ') + (FOOD[m.food] ? ' · ' + FOOD[m.food] : '')),
            h('small', null, !active ? 'Course finished' : store.daysLeft(m) != null ? store.daysLeft(m) + ' day(s) left' : 'Ongoing')),
          h('button', { class: 'btn ghost small', onclick: () => { if (confirm('Remove ' + m.name + ' from your tracker?')) { store.removeMed(m.id); } } }, 'Remove'));
      })));
  }

  VS.route(/^\/medicine$/, {
    back: '/home', crumb: 'Medicine tracker',
    render() {
      const rerender = () => VS.render();
      if (draft && draft.busy) return busyPanel();
      return h('div', null,
        draft && draft.msg && h('p', { class: 'error' }, draft.msg),
        draft ? reviewPanel(rerender) : addPanel(),
        scheduleToday(), remindersCard(), allMedsList());
    },
  });

  // Gentle reminders while the page is open
  VS.startReminders = function () {
    setInterval(() => {
      const me = store.me(); if (!me) return;
      const prefs = store.prefs(); if (!prefs.notify) return;
      const now = new Date(); const hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      Object.entries(prefs.slotTimes).forEach(([slot, t]) => {
        if (t !== hm) return;
        const key = 'rem.' + VS.todayKey() + slot; if (sessionStorage.getItem(key)) return;
        const doses = store.doses()[VS.todayKey()] || {};
        const todo = store.meds().filter((m) => store.medActiveOn(m) && m.slots.includes(slot) && !doses[m.id + '|' + slot]);
        if (!todo.length) return;
        sessionStorage.setItem(key, '1');
        const msg = `${SLOT[slot].label} medicines: ` + todo.map((m) => m.name).join(', ');
        toast('💊 ' + msg);
        if ('Notification' in window && Notification.permission === 'granted') new Notification('Time for your medicines', { body: msg });
      });
    }, 30000);
  };

  // ================================================================== Find treatment
  VS.route(/^\/treatment$/, {
    back: '/home', crumb: 'Find treatment',
    render() {
      return h('div', null, h('p', { class: 'lead' }, 'Choose what you are looking for.'),
        VS.ui.sectionMenu([
          { path: '/treatment/schemes', cls: 'brick', e: '🏛️', t: 'Health schemes', s: 'Government schemes you may use, matched to your age and the treatment you need' },
          { path: '/treatment/remedies', cls: 'marigold', e: '🌿', t: 'Popular home remedies', s: 'Time-tested favourites and new ideas, with honest cautions' },
        ]));
    },
  });

  // ---------------------------------------------------------------- schemes
  function schemeStatus(s, me, proc) {
    const state = VS.stateFromPin(me.pin);
    const reasons = [];
    let ok = true;
    if (me.age < s.minAge) { ok = false; reasons.push(`For people aged ${s.minAge}+ (you will qualify in ${s.minAge - me.age} year${s.minAge - me.age === 1 ? '' : 's'}).`); }
    if (s.gender !== 'any' && s.gender !== me.gender) { ok = false; reasons.push('Not for your gender.'); }
    if (s.states.length && !(state && s.states.includes(state))) { ok = false; reasons.push('Only in ' + s.states.join(', ') + '.'); }
    const procOk = proc === 'any' || s.procedures.includes(proc);
    const stale = s.needsRecheck || VS.daysBetween(s.lastVerified, VS.todayKey()) > VS.SCHEMES.meta.staleAfterDays;
    return { fit: ok ? (s.conditional ? 'check' : 'yes') : 'no', reasons, procOk, stale };
  }

  function schemeCard(s, st, me) {
    const saved = store.saved('schemes').includes(s.id);
    const fitTag = st.fit === 'yes' ? h('span', { class: 'tag good' }, '✔ You are likely eligible') : st.fit === 'check' ? h('span', { class: 'tag' }, '? Depends on your situation') : h('span', { class: 'tag muted' }, 'Not for you right now');
    const fresh = st.stale
      ? h('span', { class: 'tag hot', title: 'This entry has not been checked against its official source recently' }, '⚠ Needs re-check')
      : h('span', { class: 'tag soft' }, 'Checked ' + VS.fmtDate(s.lastVerified));
    return h('article', { class: 'scheme ' + st.fit },
      h('div', { class: 'tags' }, h('span', { class: 'tag level' }, s.level), fitTag, fresh),
      h('h3', null, s.name),
      h('p', { class: 'headline' }, s.headline),
      st.reasons.length ? h('p', { class: 'fine warn' }, st.reasons.join(' ')) : null,
      h('details', null, h('summary', null, 'Read more'),
        h('h4', null, 'What you get'), h('p', null, s.benefit),
        h('h4', null, 'Who can get it'), h('p', null, s.eligibility),
        h('h4', null, 'How to apply'), h('ol', null, s.apply.map((a) => h('li', null, a))),
        h('h4', null, 'Documents to keep ready'), h('ul', null, s.documents.map((d) => h('li', null, d))),
        s.note && h('p', { class: 'note' }, 'ℹ ' + s.note),
        h('p', { class: 'fine' }, 'Sources: ', s.sources.map((x, i) => [i ? ', ' : '', h('a', { href: x.url, target: '_blank', rel: 'noopener' }, x.label)]))),
      h('div', { class: 'row' },
        s.site && h('a', { class: 'btn small', href: s.site, target: '_blank', rel: 'noopener' }, 'Official website ↗'),
        s.helpline && h('a', { class: 'btn small ghost', href: 'tel:' + s.helpline.replace(/\s/g, '') }, '📞 Call ' + s.helpline),
        h('button', { class: 'btn small ghost', 'aria-pressed': saved, onclick: () => { const on = store.toggleSaved('schemes', s.id); toast(on ? 'Saved to your list.' : 'Removed from your list.'); } }, saved ? '★ Saved' : '☆ Save'),
        VS.ui.share(`I was reading about "${s.name}" on Vruddh Saathi: ${s.headline}`)));
  }

  VS.route(/^\/treatment\/schemes$/, {
    back: '/treatment', crumb: 'Health schemes',
    render({ me }) {
      const D = VS.SCHEMES;
      const state = VS.stateFromPin(me.pin);
      let proc = VS._proc || 'any', showAll = !!VS._showAll, onlySaved = !!VS._onlySaved, q = VS._q || '';
      const list = h('div', { class: 'scheme-list' });
      const count = h('p', { class: 'fine' });

      const draw = () => {
        const saved = store.saved('schemes');
        let items = D.schemes.filter((s) => s.status !== 'closed').map((s) => ({ s, st: schemeStatus(s, me, proc) }));
        items = items.filter(({ s, st }) => st.procOk && (showAll || st.fit !== 'no') && (!onlySaved || saved.includes(s.id)) && (!q || (s.name + ' ' + s.headline).toLowerCase().includes(q.toLowerCase())));
        const rank = { yes: 0, check: 1, no: 2 };
        items.sort((a, b) => rank[a.st.fit] - rank[b.st.fit] || a.st.stale - b.st.stale);
        list.replaceChildren(...(items.length ? items.map(({ s, st }) => schemeCard(s, st, me)) : [h('p', { class: 'card empty' }, 'No schemes match these choices. Try "Anything / not sure", or tick "Show schemes that are not a match".')]));
        count.textContent = items.length + ' scheme' + (items.length === 1 ? '' : 's') + ' shown';
      };

      const procSel = h('select', { id: 'proc', onchange: (e) => { proc = VS._proc = e.target.value; draw(); } }, D.meta.procedures.map(([v, l]) => h('option', { value: v, selected: v === proc }, l)));
      const search = h('input', { type: 'search', placeholder: 'Search, e.g. cataract, dialysis', value: q, oninput: (e) => { q = VS._q = e.target.value; draw(); } });
      const stale = D.schemes.filter((s) => schemeStatus(s, me, 'any').stale).length;

      const view = h('div', null,
        h('section', { class: 'card profile-strip' },
          h('p', null, h('b', null, 'Showing schemes for: '), `${{ woman: 'a woman', man: 'a man', other: 'a person' }[me.gender]}, age ${me.age}, pin code ${me.pin}` + (state ? ` (${state})` : '')),
          h('p', { class: 'fine' }, 'Not right? Change it on your ', h('a', { href: '#/profile' }, 'profile'), '.')),
        h('div', { class: 'filters' },
          h('label', { class: 'field' }, h('span', null, 'What treatment do you need?'), procSel),
          h('label', { class: 'field' }, h('span', null, 'Search'), search),
          h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: showAll, onchange: (e) => { showAll = VS._showAll = e.target.checked; draw(); } }), ' Show schemes that are not a match for me'),
          h('label', { class: 'chk' }, h('input', { type: 'checkbox', checked: onlySaved, onchange: (e) => { onlySaved = VS._onlySaved = e.target.checked; draw(); } }), ' Only my saved schemes')),
        h('div', { class: 'freshness' },
          h('b', null, '🗓 List last refreshed ' + VS.fmtDate(D.meta.generatedAt) + '.'), ' ',
          `${D.schemes.length - stale} of ${D.schemes.length} entries were checked against official sources in the last ${D.meta.staleAfterDays} days; ${stale} are marked "Needs re-check".`,
          h('details', null, h('summary', null, 'How does this list stay up to date?'),
            h('p', null, 'Every entry shows where it came from and the date it was last checked. A refresh tool visits those official pages (PIB, the National Health Authority, the health ministry) and compares them with what we saved. If a page changed, the entry is flagged for a human to read and approve. Nothing health-related is rewritten automatically. Anything not checked for ' + D.meta.staleAfterDays + ' days is marked "Needs re-check" and drops down the list. Closed schemes are hidden.'))),
        count, list);
      draw();
      return view;
    },
  });

  // ---------------------------------------------------------------- remedies
  VS.route(/^\/treatment\/remedies$/, {
    back: '/treatment', crumb: 'Home remedies',
    render() {
      let tab = VS._remTab || 'popular';
      const box = h('div', { class: 'remedies' });
      const tabs = h('div', { class: 'tabs', role: 'tablist' });
      const draw = () => {
        tabs.replaceChildren(
          h('button', { class: 'tab' + (tab === 'popular' ? ' on' : ''), role: 'tab', 'aria-selected': tab === 'popular', onclick: () => { tab = VS._remTab = 'popular'; draw(); } }, 'Time-tested favourites'),
          h('button', { class: 'tab' + (tab === 'upcoming' ? ' on' : ''), role: 'tab', 'aria-selected': tab === 'upcoming', onclick: () => { tab = VS._remTab = 'upcoming'; draw(); } }, '✨ New & upcoming'));
        box.replaceChildren(...C.remedies[tab].map((r) => h('article', { class: 'remedy' },
          h('div', { class: 'remedy-head' }, h('span', { class: 'remedy-e' }, r.e), h('h3', null, r.name)),
          h('p', null, h('b', null, 'Used for: '), r.use),
          h('p', null, h('b', null, 'How: '), r.how),
          h('div', { class: 'tags' }, h('span', { class: 'tag soft' }, 'Evidence: ' + r.evidence)),
          h('p', { class: 'caution' }, '⚠ ' + r.caution),
          VS.ui.share(`Have you tried "${r.name}"? ${r.use}`))));
      };
      draw();
      return h('div', null,
        h('p', { class: 'note' }, 'These are everyday ideas, not cures, and they do not replace your doctor\'s medicines. Tell your doctor about anything you take regularly, especially if you are on medicines for blood pressure, sugar or blood thinning.'),
        tabs, box);
    },
  });

  // ================================================================== Healthy practices
  VS.route(/^\/practices$/, {
    back: '/home', crumb: 'Healthy practices',
    render() {
      return h('div', null, h('p', { class: 'lead' }, 'Small daily habits go a long way.'),
        VS.ui.sectionMenu([
          { path: '/practices/yoga', cls: 'saffron', e: '🧘', t: 'Yoga', s: 'Follow along with our recommended channel' },
          { path: '/practices/recipes', cls: 'marigold', e: '🥗', t: 'Healthy recipes', s: 'Fun, healthy cooking in Marathi' },
        ]));
    },
  });

  function channelCard(c, extra) {
    return h('section', { class: 'card channel' },
      h('h2', null, c.name), h('p', { class: 'lead' }, c.tagline),
      VS.ui.youtubeEmbed(c.youtubeChannelId, c.name + ' videos'),
      h('div', { class: 'row' },
        h('a', { class: 'btn', href: c.youtubeUrl, target: '_blank', rel: 'noopener' }, '▶ Open the channel on YouTube'),
        c.liveUrl && h('a', { class: 'btn ghost', href: c.liveUrl, target: '_blank', rel: 'noopener' }, 'Join the free live classes ↗')),
      c.liveNote && h('p', null, c.liveNote),
      c.note && h('p', { class: 'note' }, 'ℹ ' + c.note),
      h('p', { class: 'fine' }, 'If the video above does not play, use the button to open YouTube.'),
      extra);
  }

  VS.route(/^\/practices\/yoga$/, {
    back: '/practices', crumb: 'Yoga',
    render() {
      return h('div', null, C.yogaChannels.map((c) => channelCard(c)),
        h('section', { class: 'card soft' }, h('h3', null, 'Before you begin'), h('ul', null, C.yogaTips.map((t) => h('li', null, t)))));
    },
  });

  VS.route(/^\/practices\/recipes$/, {
    back: '/practices', crumb: 'Healthy recipes',
    render() { return h('div', null, C.recipeChannels.map((c) => channelCard(c))); },
  });
})(window.VS);
