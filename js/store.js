/* Vruddh Saathi - data layer.
 *
 * Everything is saved in this browser's localStorage, so the app works with no server.
 * All the app code talks to VS.store only. To make friends & chat work between different
 * phones/computers, replace the functions in the "friends" and "messages" sections with calls
 * to a real backend - nothing else in the app has to change.
 */
(function (VS) {
  const P = 'vs.';
  const read = (k, d) => { try { const v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { localStorage.setItem(P + k, JSON.stringify(v)); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const norm = (e) => String(e || '').trim().toLowerCase();

  const listeners = new Set();
  const notify = () => listeners.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
  window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith(P)) notify(); });

  const store = {
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    // ---------- profile / sign-in (email, gender, age, pin code only) ----------
    users() { return read('users', {}); },
    me() { const e = read('session', null); return e ? this.users()[e] || null : null; },
    signIn({ email, gender, age, pin }) {
      email = norm(email);
      const users = this.users();
      users[email] = { email, gender, age: Number(age), pin: String(pin), created: (users[email] || {}).created || Date.now() };
      write('users', users); write('session', email);
      notify();
      return users[email];
    },
    signOut() { localStorage.removeItem(P + 'session'); notify(); },
    firstName(u) { const n = (u ? u.email : '').split('@')[0].replace(/[._\d]+/g, ' ').trim().split(' ')[0] || 'friend'; return n.charAt(0).toUpperCase() + n.slice(1); },

    // ---------- per-person settings ----------
    prefs() { const u = this.me(); return Object.assign({ textSize: 1, slotTimes: { morning: '08:00', afternoon: '14:00', night: '21:00' }, notify: false }, read('prefs.' + (u ? u.email : '_'), {})); },
    setPrefs(patch) { const u = this.me(); write('prefs.' + u.email, Object.assign(this.prefs(), patch)); notify(); },

    // ---------- medicines ----------
    meds() { const u = this.me(); return read('meds.' + u.email, []); },
    saveMeds(list) { const u = this.me(); write('meds.' + u.email, list); notify(); },
    addMeds(items) {
      const list = this.meds();
      const start = VS.todayKey();
      items.forEach((m) => list.push(Object.assign({ id: uid(), start, food: 'any', slots: ['morning'], days: null, notes: '' }, m)));
      this.saveMeds(list);
    },
    removeMed(id) { this.saveMeds(this.meds().filter((m) => m.id !== id)); },
    doses() { const u = this.me(); return read('doses.' + u.email, {}); },
    toggleDose(medId, slot, date = VS.todayKey()) {
      const u = this.me(); const all = this.doses();
      all[date] = all[date] || {};
      const key = medId + '|' + slot;
      if (all[date][key]) delete all[date][key]; else all[date][key] = Date.now();
      write('doses.' + u.email, all); notify();
    },
    // is this medicine still on the schedule today? (days === null means "ongoing")
    medActiveOn(m, date = VS.todayKey()) {
      if (!m.days) return true;
      return VS.daysBetween(m.start, date) < m.days;
    },
    daysLeft(m, date = VS.todayKey()) { return m.days ? Math.max(0, m.days - VS.daysBetween(m.start, date)) : null; },

    // ---------- saved schemes, hobbies ----------
    saved(kind) { const u = this.me(); return read(kind + '.' + u.email, []); },
    toggleSaved(kind, id) {
      const u = this.me(); const l = this.saved(kind); const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else l.push(id);
      write(kind + '.' + u.email, l); notify(); return i < 0;
    },

    // ---------- daily games ----------
    gameLog() { const u = this.me(); return read('games.' + u.email, {}); },
    recordGame(gameId, score, outOf) {
      const u = this.me(); const log = this.gameLog(); const d = VS.todayKey();
      log[d] = log[d] || {};
      if (!log[d][gameId]) log[d][gameId] = { score, outOf };
      write('games.' + u.email, log); notify();
    },
    gamesDoneToday() { const l = this.gameLog()[VS.todayKey()] || {}; return Object.keys(l); },
    gameStreak() {
      const log = this.gameLog(); let streak = 0; const d = new Date();
      if (!log[VS.todayKey(d)]) d.setDate(d.getDate() - 1); // today not played yet: count from yesterday
      while (log[VS.todayKey(d)] && Object.keys(log[VS.todayKey(d)]).length) { streak++; d.setDate(d.getDate() - 1); }
      return streak;
    },

    // ---------- friends (by email) ----------
    _links() { return read('links', []); },
    friendState(email) {
      const me = this.me().email; email = norm(email);
      const l = this._links().find((x) => (x.from === me && x.to === email) || (x.from === email && x.to === me));
      if (!l) return null;
      if (l.status === 'accepted') return 'friends';
      return l.from === me ? 'sent' : 'incoming';
    },
    friends() {
      const me = this.me().email; const users = this.users();
      return this._links().filter((l) => l.status === 'accepted' && (l.from === me || l.to === me))
        .map((l) => { const e = l.from === me ? l.to : l.from; return users[e] || { email: e }; });
    },
    incoming() { const me = this.me().email; return this._links().filter((l) => l.status === 'pending' && l.to === me); },
    outgoing() { const me = this.me().email; return this._links().filter((l) => l.status === 'pending' && l.from === me); },
    sendRequest(email) {
      const me = this.me().email; email = norm(email);
      if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, msg: 'That does not look like an email address.' };
      if (email === me) return { ok: false, msg: 'That is your own email.' };
      const st = this.friendState(email);
      if (st === 'friends') return { ok: false, msg: 'You are already friends.' };
      if (st === 'sent') return { ok: false, msg: 'You already sent a request to this person.' };
      const links = this._links();
      if (st === 'incoming') { links.find((x) => x.from === email && x.to === me).status = 'accepted'; write('links', links); notify(); return { ok: true, msg: 'They had already asked you, so you are now friends!' }; }
      links.push({ from: me, to: email, status: 'pending', ts: Date.now() });
      write('links', links); notify();
      const known = !!this.users()[email];
      return { ok: true, msg: known ? 'Request sent.' : 'Request saved. They will see it when they join Vruddh Saathi with this email.' };
    },
    accept(email) {
      const me = this.me().email; const links = this._links();
      const l = links.find((x) => x.from === email && x.to === me && x.status === 'pending');
      if (l) { l.status = 'accepted'; write('links', links); notify(); }
    },
    decline(email) {
      const me = this.me().email;
      write('links', this._links().filter((x) => !(x.from === email && x.to === me && x.status === 'pending'))); notify();
    },

    // ---------- direct messages ----------
    allMsgs() { return read('msgs', []); },
    thread(email) {
      const me = this.me().email; email = norm(email);
      return this.allMsgs().filter((m) => (m.from === me && m.to === email) || (m.from === email && m.to === me)).sort((a, b) => a.ts - b.ts);
    },
    send(to, text, extra = {}) {
      text = String(text || '').trim(); if (!text) return null;
      const msgs = this.allMsgs(); const me = this.me().email;
      const m = Object.assign({ id: uid(), from: me, to: norm(to), text: text.slice(0, 2000), ts: Date.now() }, extra);
      msgs.push(m); write('msgs', msgs); notify(); return m;
    },
    inject(m) { const msgs = this.allMsgs(); msgs.push(m); write('msgs', msgs); notify(); },
    markRead(email) {
      const me = this.me().email; const seen = read('seen.' + me, {});
      seen[norm(email)] = Date.now(); write('seen.' + me, seen);
    },
    unread(email) {
      const me = this.me().email; const seen = read('seen.' + me, {})[norm(email)] || 0;
      return this.allMsgs().filter((m) => m.from === norm(email) && m.to === me && m.ts > seen).length;
    },
    totalUnread() { return this.friends().reduce((n, f) => n + this.unread(f.email), 0) + this.incoming().length; },
  };

  VS.store = store;
})(window.VS);
