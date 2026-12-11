/* Vruddh Saathi - daily games, friends and chat */
(function (VS) {
  const { h, toast } = VS;
  const store = VS.store;
  const C = VS.content;

  // ================================================================== Daily games
  const GAMES = [
    { id: 'songs', cls: 'brick', e: '🎵', t: 'Gaana Pehchano', s: 'Name the film that the old song comes from' },
    { id: 'memory', cls: 'saffron', e: '🃏', t: 'Yaad Karo', s: 'Match the pairs of things from the good old days' },
    { id: 'proverbs', cls: 'maroon', e: '📜', t: 'Kahawat Poori Karo', s: 'Finish the Hindi and Marathi sayings' },
  ];

  function dailyRand(game) { return VS.rng(VS.seedFrom(VS.todayKey() + game)); }

  VS.route(/^\/games$/, {
    back: '/home', crumb: 'Daily games',
    render() {
      const done = store.gameLog()[VS.todayKey()] || {};
      const streak = store.gameStreak();
      return h('div', null,
        h('p', { class: 'lead' }, 'Three gentle games, fresh every day. Nothing is timed.'),
        h('div', { class: 'streak' }, streak ? `🔥 ${streak}-day streak. Keep it going!` : 'Play today to start a streak.'),
        h('div', { class: 'tiles' }, GAMES.map((g, i) => h('a', { class: 'tile ' + g.cls, href: '#/games/' + g.id, style: `--i:${i}` },
          h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, g.e),
          h('span', { class: 'tile-body' }, h('span', { class: 'tile-title' }, g.t), h('span', { class: 'tile-sub' }, g.s),
            h('span', { class: 'glance' }, done[g.id] ? '✓ Done today: ' + (g.id === 'memory' ? `${done[g.id].score} moves` : `${done[g.id].score} of ${done[g.id].outOf}`) : 'Not played yet')),
          h('span', { class: 'tile-go' }, '→')))));
    },
  });

  // generic multiple-choice runner
  function quiz(gameId, questions, intro) {
    let i = 0, score = 0;
    const box = h('section', { class: 'card game' });
    const already = (store.gameLog()[VS.todayKey()] || {})[gameId];
    const finish = () => {
      if (!already) store.recordGame(gameId, score, questions.length);
      const msg = score === questions.length ? 'Wonderful! Every one right!' : score >= questions.length / 2 ? 'Well done!' : 'Good effort. Come back tomorrow for new ones.';
      box.replaceChildren(h('h2', null, `You got ${score} of ${questions.length}`), h('p', { class: 'lead' }, msg),
        h('div', { class: 'row' }, h('a', { class: 'btn', href: '#/games' }, 'Back to games'), VS.ui.share(`I scored ${score}/${questions.length} on today's game on Vruddh Saathi. Can you beat me?`)));
    };
    const draw = () => {
      const q = questions[i]; let answered = false;
      const fb = h('p', { class: 'feedback', 'aria-live': 'polite' });
      const next = h('button', { class: 'btn', hidden: true, onclick: () => { i++; i < questions.length ? draw() : finish(); } }, i + 1 < questions.length ? 'Next question →' : 'See my score');
      const hint = q.hint && h('button', { class: 'btn ghost small', onclick: (e) => { e.target.replaceWith(h('span', { class: 'tag soft' }, 'Hint: ' + q.hint)); } }, 'Need a hint?');
      const opts = q.options.map((o, k) => h('button', { class: 'opt', onclick: (e) => {
        if (answered) return; answered = true;
        const right = k === q.answer; if (right) score++;
        opts.forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('right'); });
        if (!right) e.currentTarget.classList.add('wrong');
        fb.textContent = right ? '✔ Correct! ' + (q.explain || '') : '✘ Not quite. ' + (q.explain || 'The answer is ' + q.options[q.answer] + '.');
        next.hidden = false; next.focus();
      } }, o));
      box.replaceChildren(
        h('div', { class: 'progress' }, `Question ${i + 1} of ${questions.length}`, h('div', { class: 'bar' }, h('div', { style: `width:${(i / questions.length) * 100}%` }))),
        h('h2', { class: 'q' }, q.prompt), hint, h('div', { class: 'opts' }, opts), fb, next);
    };
    draw();
    return h('div', null, intro && h('p', { class: 'lead' }, intro), already && h('p', { class: 'note' }, `You already finished this today (${already.score}/${already.outOf}). Playing again is just for fun.`), box);
  }

  VS.route(/^\/games\/songs$/, {
    back: '/games', crumb: 'Gaana Pehchano', noAutoRender: true,
    render() {
      const r = dailyRand('songs');
      const pool = C.songQuiz; const picks = VS.shuffle(pool, r).slice(0, 5);
      const qs = picks.map((p) => {
        const wrong = VS.shuffle(pool.filter((x) => x.a !== p.a), r).slice(0, 3).map((x) => x.a);
        const options = VS.shuffle([p.a, ...wrong], r);
        return { prompt: p.q, options, answer: options.indexOf(p.a), hint: 'released in ' + p.year, explain: `${p.a} (${p.year}).` };
      });
      return quiz('songs', qs, 'Five old favourites. Take your time. Humming helps!');
    },
  });

  VS.route(/^\/games\/proverbs$/, {
    back: '/games', crumb: 'Kahawat Poori Karo', noAutoRender: true,
    render() {
      const r = dailyRand('proverbs'); const pool = C.proverbs;
      const picks = VS.shuffle(pool, r).slice(0, 5);
      const qs = picks.map((p) => {
        const wrong = VS.shuffle(pool.filter((x) => x.lang === p.lang && x.a !== p.a), r).slice(0, 3).map((x) => x.a);
        const options = VS.shuffle([p.a, ...wrong], r);
        return { prompt: `${p.before} ____`, options, answer: options.indexOf(p.a), explain: `${p.before} ${p.a}.`, hint: p.lang + ' saying' };
      });
      return quiz('proverbs', qs, 'Choose the word that completes each saying.');
    },
  });

  VS.route(/^\/games\/memory$/, {
    back: '/games', crumb: 'Yaad Karo', noAutoRender: true,
    render() {
      const r = dailyRand('memory');
      const items = VS.shuffle(C.memoryItems, r).slice(0, 6);
      const deck = VS.shuffle([...items, ...items].map((e, i) => ({ e, id: i })), r);
      let open = [], moves = 0, matched = 0, lock = false;
      const already = (store.gameLog()[VS.todayKey()] || {}).memory;
      const status = h('p', { class: 'lead', 'aria-live': 'polite' }, 'Turn over two cards at a time. Find all 6 pairs.');
      const grid = h('div', { class: 'memgrid' });
      const cards = deck.map((c) => {
        const b = h('button', { class: 'memcard', 'aria-label': 'Card, face down', onclick: () => flip(b, c) }, h('span', { class: 'face' }, c.e), h('span', { class: 'back', 'aria-hidden': 'true' }, '?'));
        c.el = b; return b;
      });
      grid.append(...cards);
      function flip(b, c) {
        if (lock || b.classList.contains('up') || b.classList.contains('gone')) return;
        b.classList.add('up'); b.setAttribute('aria-label', 'Card ' + c.e); open.push(c);
        if (open.length === 2) {
          moves++; lock = true; const [x, y] = open;
          if (x.e === y.e) { setTimeout(() => { x.el.classList.add('gone'); y.el.classList.add('gone'); open = []; lock = false; matched++; status.textContent = `${matched} of 6 pairs found.`; if (matched === 6) win(); }, 450); }
          else setTimeout(() => { x.el.classList.remove('up'); y.el.classList.remove('up'); x.el.setAttribute('aria-label', 'Card, face down'); y.el.setAttribute('aria-label', 'Card, face down'); open = []; lock = false; }, 900);
        }
      }
      function win() {
        if (!already) store.recordGame('memory', moves, 6);
        status.textContent = `🎉 All pairs found in ${moves} moves!`;
        wrap.append(h('div', { class: 'row' }, h('a', { class: 'btn', href: '#/games' }, 'Back to games'), VS.ui.share(`I matched all the pairs in ${moves} moves on Vruddh Saathi!`)));
      }
      const wrap = h('section', { class: 'card game' }, status, grid);
      return h('div', null, already && h('p', { class: 'note' }, `You already finished this today (${already.score} moves). Playing again is just for fun.`), wrap);
    },
  });

  // ================================================================== Friends
  const BOT = { email: 'saathi.bot@vruddhsaathi.app', gender: 'other', age: 0, pin: '000000', isBot: true };
  const BOT_REPLIES = [
    'Namaste! I am Saathi Bot, a practice friend. Real friends you add by email will chat with you the same way.',
    'That sounds lovely! Tell me more.',
    'I will remember that. Have you tried the daily games today?',
    'A short walk and some chai always helps. 😊',
  ];
  function ensureBot() {
    const users = store.users();
    if (!users[BOT.email]) { const all = JSON.parse(localStorage.getItem('vs.users') || '{}'); all[BOT.email] = BOT; localStorage.setItem('vs.users', JSON.stringify(all)); }
    if (!store.friendState(BOT.email)) {
      const links = store._links(); links.push({ from: store.me().email, to: BOT.email, status: 'accepted', ts: Date.now() }); localStorage.setItem('vs.links', JSON.stringify(links));
    }
  }

  const label = (u) => (u.isBot ? '🤖 Saathi Bot (practice friend)' : store.firstName(u) + ' · ' + u.email);

  VS.route(/^\/friends$/, {
    back: '/home', crumb: 'Friends & chat',
    render({ me }) {
      const email = h('input', { type: 'email', placeholder: 'friend\'s email address', 'aria-label': 'Friend\'s email' });
      const msg = h('p', { class: 'fine', 'aria-live': 'polite' });
      const friends = store.friends(); const inc = store.incoming(); const out = store.outgoing();
      const draft = VS.draft;
      return h('div', null,
        draft && h('section', { class: 'card feature' }, h('h3', null, '💬 Who would you like to send this to?'), h('pre', { class: 'script' }, draft.text),
          friends.length ? h('div', { class: 'row' }, friends.map((f) => h('a', { class: 'btn small', href: '#/friends/chat/' + encodeURIComponent(f.email) }, store.firstName(f)))) : h('p', null, 'Add a friend first, below.'),
          h('button', { class: 'btn ghost small', onclick: () => { VS.draft = null; VS.render(); } }, 'Cancel')),
        h('section', { class: 'card' }, h('h2', null, 'Find a friend by email'),
          h('form', { class: 'row', onsubmit: (e) => { e.preventDefault(); const r = store.sendRequest(email.value); msg.textContent = r.msg; msg.className = 'fine ' + (r.ok ? '' : 'error'); if (r.ok) email.value = ''; } }, email, h('button', { class: 'btn', type: 'submit' }, 'Send request')), msg,
          h('p', { class: 'fine' }, 'Your friend will see your request when they sign in with that email.')),
        inc.length ? h('section', { class: 'card feature' }, h('h2', null, 'Friend requests'), inc.map((l) => h('div', { class: 'friend-row' }, h('span', null, l.from), h('span', { class: 'row' },
          h('button', { class: 'btn small', onclick: () => { store.accept(l.from); toast('You are now friends.'); } }, 'Accept'), h('button', { class: 'btn small ghost', onclick: () => store.decline(l.from) }, 'Not now'))))) : null,
        h('section', { class: 'card' }, h('h2', null, 'My friends'),
          friends.length ? friends.map((f) => h('a', { class: 'friend-row link', href: '#/friends/chat/' + encodeURIComponent(f.email) },
            h('span', { class: 'avatar' }, (f.isBot ? '🤖' : store.firstName(f)[0])), h('span', { class: 'fname' }, label(f)), store.unread(f.email) ? h('span', { class: 'dot' }, store.unread(f.email)) : h('span', { class: 'tile-go' }, '→')))
            : h('p', null, 'No friends yet. Add one above, or try a practice chat.'),
          out.length ? h('p', { class: 'fine' }, 'Waiting for a reply from: ' + out.map((o) => o.to).join(', ')) : null,
          !friends.some((f) => f.isBot) && h('button', { class: 'btn ghost small', onclick: () => { ensureBot(); VS.render(); } }, '🤖 Try a practice chat with Saathi Bot')),
        h('p', { class: 'note' }, 'ℹ In this version, friends and messages are stored in this browser, so two people can chat when they use the same device. To chat between different phones, the app needs an online service. See the README for how to add one.'));
    },
  });

  function reviewForm(onSend) {
    const act = h('select', { 'aria-label': 'Activity' }, ['Yoga (Habuild)', 'Healthy recipes channel', 'Medicine tracker', 'Health schemes', 'Home remedies', 'Housekeeping', 'Blinkit groceries', 'Cab booking', 'A hobby', 'Daily games'].map((a) => h('option', { value: a }, a)));
    let stars = 5; const starBox = h('div', { class: 'stars', role: 'radiogroup', 'aria-label': 'Stars' });
    const drawStars = () => starBox.replaceChildren(...[1, 2, 3, 4, 5].map((n) => h('button', { type: 'button', class: 'star' + (n <= stars ? ' on' : ''), 'aria-label': n + ' stars', onclick: () => { stars = n; drawStars(); } }, '★')));
    drawStars();
    const text = h('textarea', { rows: 2, placeholder: 'What did you think?' });
    return h('details', { class: 'card soft' }, h('summary', null, '⭐ Share a review'),
      h('label', { class: 'field' }, h('span', null, 'About'), act), starBox, text,
      h('button', { class: 'btn small', onclick: () => { if (!text.value.trim()) { toast('Write a few words first.'); return; } onSend(`${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}  ${act.value}\n${text.value.trim()}`, { kind: 'review' }); text.value = ''; } }, 'Send review'));
  }

  VS.route(/^\/friends\/chat\/(.+)$/, {
    back: '/friends', noAutoRender: true,
    render({ me, params, onLeave }) {
      const email = decodeURIComponent(params[0]).toLowerCase();
      if (store.friendState(email) !== 'friends') { VS.go('/friends'); return h('div'); }
      const friend = store.users()[email] || { email };
      const list = h('div', { class: 'msgs', 'aria-live': 'polite' });
      const input = h('textarea', { rows: 2, placeholder: 'Type a message…', 'aria-label': 'Message' });
      if (VS.draft) { input.value = VS.draft.text; }
      const draw = () => {
        const msgs = store.thread(email);
        list.replaceChildren(...(msgs.length ? msgs.map((m) => h('div', { class: 'bubble ' + (m.from === me.email ? 'mine' : 'theirs') + (m.kind === 'review' ? ' review' : '') }, h('div', { class: 'btext' }, m.text), h('small', null, VS.fmtTime(m.ts)))) : [h('p', { class: 'fine center' }, 'Say hello! 👋')]));
        list.scrollTop = list.scrollHeight; store.markRead(email);
      };
      // The bot replies as the bot, not as the user.
      const sendReal = (text, extra) => {
        const m = store.send(email, text, extra); if (!m) return; VS.draft = null; input.value = ''; draw();
        if (friend.isBot) setTimeout(() => { store.inject({ id: 'b' + Date.now(), from: BOT.email, to: me.email, text: BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)], ts: Date.now() }); }, 900);
      };
      const off = store.onChange(draw); onLeave(off);
      setTimeout(draw, 0);
      return h('div', { class: 'chat' },
        h('div', { class: 'chat-head' }, h('span', { class: 'avatar big' }, friend.isBot ? '🤖' : store.firstName(friend)[0]), h('div', null, h('b', null, friend.isBot ? 'Saathi Bot' : store.firstName(friend)), h('small', null, friend.email))),
        list,
        h('div', { class: 'composer' }, input, h('button', { class: 'btn', onclick: () => sendReal(input.value) }, 'Send')),
        reviewForm(sendReal));
    },
  });
})(window.VS);
