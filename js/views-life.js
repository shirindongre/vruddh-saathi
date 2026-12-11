/* Vruddh Saathi - home services and hobbies */
(function (VS) {
  const { h, toast } = VS;
  const store = VS.store;
  const C = VS.content;

  VS.route(/^\/services$/, {
    back: '/home', crumb: 'Home services',
    render() {
      return h('div', null, h('p', { class: 'lead' }, 'Help at home, without the running around.'),
        VS.ui.sectionMenu([
          { path: '/services/housekeeping', cls: 'rose', e: '🧹', t: 'Housekeeping', s: 'Cleaning, dusting and household help' },
          { path: '/services/groceries', cls: 'saffron', e: '🛒', t: 'Groceries', s: 'Learn to use Blinkit, step by step' },
          { path: '/services/cab', cls: 'marigold', e: '🚕', t: 'Cab', s: 'A trusted cab you can book by phone call' },
        ]));
    },
  });

  // ------------------------------------------------------------ housekeeping
  VS.route(/^\/services\/housekeeping$/, {
    back: '/services', crumb: 'Housekeeping',
    render({ me }) {
      const hk = C.housekeeping;
      const city = VS.cityFromPin(me.pin);
      const picked = new Set(['sweep', 'dust']);
      let freq = 'once', when = 'morning';
      const summary = h('pre', { class: 'script' });
      const drawSummary = () => {
        const labels = hk.tasks.filter((t) => picked.has(t.id)).map((t) => t.label);
        summary.textContent = `Housekeeping request\nPin code: ${me.pin}${city ? ' (' + city + ')' : ''}\nWork needed: ${labels.join(', ') || '(none chosen)'}\nHow often: ${{ once: 'One time', daily: 'Every day', weekly: 'Once a week' }[freq]}\nPreferred time: ${when}`;
      };
      const taskBoxes = hk.tasks.map((t) => h('label', { class: 'chk big' }, h('input', { type: 'checkbox', checked: picked.has(t.id), onchange: (e) => { e.target.checked ? picked.add(t.id) : picked.delete(t.id); drawSummary(); } }),
        ' ' + t.label, !t.sure && h('small', { class: 'fine' }, ' (ask in the app; not confirmed)')));
      const sel = (opts, cur, cb) => h('select', { onchange: (e) => { cb(e.target.value); drawSummary(); } }, opts.map(([v, l]) => h('option', { value: v, selected: v === cur }, l)));
      drawSummary();
      return h('div', null,
        h('section', { class: 'card feature' },
          h('span', { class: 'tag good' }, 'Our recommendation' + (city ? ' for ' + city : '')),
          h('h2', null, hk.provider), h('p', null, hk.about),
          h('p', null, h('b', null, 'Rating: '), hk.rating),
          h('p', { class: 'note' }, 'ℹ ' + hk.note),
          h('div', { class: 'row' }, h('a', { class: 'btn', href: hk.site, target: '_blank', rel: 'noopener' }, 'Open Urban Company ↗'))),
        h('section', { class: 'card' },
          h('h3', null, 'What help do you need?'), h('div', { class: 'checks' }, taskBoxes),
          h('div', { class: 'grid2' },
            h('label', { class: 'field' }, h('span', null, 'How often?'), sel([['once', 'One time'], ['daily', 'Every day'], ['weekly', 'Once a week']], freq, (v) => { freq = v; })),
            h('label', { class: 'field' }, h('span', null, 'Best time of day'), sel([['morning', 'Morning'], ['afternoon', 'Afternoon'], ['evening', 'Evening']], when, (v) => { when = v; }))),
          h('p', null, 'Your request, ready to read out or send to family:'), summary,
          h('div', { class: 'row' },
            h('button', { class: 'btn ghost', onclick: async () => { try { await navigator.clipboard.writeText(summary.textContent); toast('Copied.'); } catch (e) { toast('Could not copy. Please select the text and copy it.'); } } }, '📋 Copy'),
            VS.ui.share('Can you help me book this on the Urban Company app?\n' + summary.textContent))));
    },
  });

  // ------------------------------------------------------------ groceries (Blinkit)
  VS.route(/^\/services\/groceries$/, {
    back: '/services', crumb: 'Groceries',
    render() {
      const b = C.blinkit;
      const video = b.videoId
        ? h('div', { class: 'video' }, h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + b.videoId, title: 'How to use Blinkit', allowfullscreen: true, loading: 'lazy' }))
        : h('div', { class: 'card soft' }, h('h3', null, '▶ Watch a Blinkit tutorial'), h('p', null, 'Open a list of short "how to order on Blinkit" videos on YouTube. Pick any that is clear to you.'),
          h('a', { class: 'btn', href: b.searchUrl, target: '_blank', rel: 'noopener' }, 'Find tutorial videos ↗'));
      return h('div', null,
        h('section', { class: 'card feature' }, h('h2', null, 'Blinkit: groceries to your door'),
          h('p', null, 'Order milk, vegetables, atta, even medicines from your phone, and they reach you in minutes. First, install the app:'),
          h('div', { class: 'row' },
            h('a', { class: 'btn', href: b.androidUrl, target: '_blank', rel: 'noopener' }, '📱 Android: Play Store'),
            h('a', { class: 'btn ghost', href: b.iosUrl, target: '_blank', rel: 'noopener' }, ' iPhone: App Store'),
            h('a', { class: 'btn ghost', href: b.site, target: '_blank', rel: 'noopener' }, 'Use in browser'))),
        video,
        h('section', { class: 'card' }, h('h3', null, 'Step by step'),
          h('ol', { class: 'steps' }, b.steps.map((s, i) => h('li', null, h('span', { class: 'n' }, i + 1), h('div', null, h('b', null, s.t), h('p', null, s.d)))))),
        h('section', { class: 'card warn-card' }, h('h3', null, '🛡 Stay safe'), h('ul', null, b.safety.map((t) => h('li', null, t)))));
    },
  });

  // ------------------------------------------------------------ cab
  VS.route(/^\/services\/cab$/, {
    back: '/services', crumb: 'Cab',
    render({ me }) {
      const c = C.cab;
      const city = VS.cityFromPin(me.pin);
      const inList = city && c.cities.some((x) => city.toLowerCase().includes(x.toLowerCase()));
      const from = h('input', { type: 'text', placeholder: 'e.g. Flat 4, Sai Apartments, near the temple' });
      const to = h('input', { type: 'text', placeholder: 'e.g. Ruby Hall Clinic' });
      const when = h('input', { type: 'text', placeholder: 'e.g. Tomorrow 10:30 am' });
      const script = h('pre', { class: 'script' });
      const draw = () => { script.textContent = `"Hello, I would like to book a cab.\nPick-up: ${from.value || '________'}\nDrop: ${to.value || '________'}\nTime: ${when.value || '________'}\nPin code: ${me.pin}\nPlease tell me the approximate fare and the driver's name and number."`; };
      [from, to, when].forEach((i) => i.addEventListener('input', draw)); draw();
      return h('div', null,
        h('section', { class: 'card feature' },
          h('span', { class: 'tag good' }, 'Books by phone call'),
          h('h2', null, c.name), h('p', null, c.about),
          h('a', { class: 'btn big call', href: 'tel:' + c.phone }, '📞 Call ' + c.phoneDisplay),
          h('p', { class: inList ? '' : 'warn fine' }, inList ? `Meru runs in ${city}, near your pin code ${me.pin}.` : (city ? `We could not confirm Meru in ${city}. Ask on the call.` : `Meru runs in: ${c.cities.join(', ')} and more. Ask on the call if your area is covered.`)),
          h('p', { class: 'note' }, 'ℹ ' + c.note), h('a', { class: 'fine', href: c.source, target: '_blank', rel: 'noopener' }, 'Source: Mahindra Logistics')),
        h('section', { class: 'card' },
          h('h3', null, 'Get your words ready'), h('p', null, 'Fill these in and read the message out when they answer.'),
          h('label', { class: 'field' }, h('span', null, 'Pick-up address'), from), h('label', { class: 'field' }, h('span', null, 'Going to'), to), h('label', { class: 'field' }, h('span', null, 'When'), when),
          script, h('div', { class: 'row' }, VS.ui.share('Please help me book a Meru cab: call ' + c.phoneDisplay)),
          h('p', { class: 'fine' }, 'Tip: note the driver\'s name and cab number, and share them with family before you set off.')));
    },
  });

  // ================================================================== Hobbies
  VS.route(/^\/hobbies$/, {
    back: '/home', crumb: 'Hobbies',
    render() {
      let cat = VS._hobCat || 'all';
      const chips = h('div', { class: 'chips', role: 'tablist' });
      const box = h('div', { class: 'hobbies' });
      const draw = () => {
        const liked = store.saved('hobbies');
        chips.replaceChildren(
          h('button', { class: 'chip' + (cat === 'all' ? ' on' : ''), onclick: () => { cat = VS._hobCat = 'all'; draw(); } }, 'All 25'),
          h('button', { class: 'chip' + (cat === 'liked' ? ' on' : ''), onclick: () => { cat = VS._hobCat = 'liked'; draw(); } }, '❤ My favourites (' + liked.length + ')'),
          C.hobbyCategories.map((k) => h('button', { class: 'chip' + (cat === k.id ? ' on' : ''), onclick: () => { cat = VS._hobCat = k.id; draw(); } }, k.e + ' ' + k.label)));
        const groups = C.hobbyCategories.filter((k) => cat === 'all' || cat === 'liked' || cat === k.id);
        box.replaceChildren(...groups.map((k) => {
          const items = C.hobbies.filter((x) => x.cat === k.id && (cat !== 'liked' || liked.includes(x.id)));
          if (!items.length) return null;
          return h('section', { class: 'hob-group' }, h('h2', null, k.e + ' ' + k.label),
            h('div', { class: 'hob-grid' }, items.map((x, i) => h('article', { class: 'hobby c' + (i % 5) },
              h('div', { class: 'hobby-e' }, x.e), h('h3', null, x.t), h('p', null, x.d), h('span', { class: 'tag soft' }, x.effort),
              h('div', { class: 'row' },
                h('button', { class: 'btn small ghost', 'aria-pressed': liked.includes(x.id), onclick: () => { store.toggleSaved('hobbies', x.id); draw(); } }, liked.includes(x.id) ? '❤ Liked' : '♡ I like this'),
                VS.ui.share(`I want to try "${x.t}". ${x.d} Would you like to join me?`))))));
        }).filter(Boolean));
        if (!box.children.length) box.append(h('p', { class: 'card empty' }, 'No favourites yet. Tap "♡ I like this" on any idea.'));
      };
      draw();
      return h('div', null, h('p', { class: 'lead' }, '25 things you can enjoy without travelling far.'), chips, box);
    },
  });
})(window.VS);
