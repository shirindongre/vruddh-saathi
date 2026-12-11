/* Vruddh Saathi - reading a prescription photo.
 *
 * Step 1: tidy the photo (grey-scale + contrast) so the reader can see the ink.
 * Step 2: OCR with Tesseract.js (free, runs inside the browser; the photo never leaves the phone).
 * Step 3: turn the raw text into medicine rows with parsePrescription().
 * Step 4: the person checks and corrects the rows before they are saved. Handwriting is hard for
 *         any OCR engine, so this check step is a deliberate part of the design.
 *
 * To use a stronger handwriting reader later (for example a vision AI model), replace
 * VS.ocr.readImage() so that it returns text; the rest of the app is unchanged.
 */
(function (root) {
  const VS = root.VS = root.VS || {};

  const FORMS = 'tab|tabs|tablet|tablets|cap|caps|capsule|capsules|syp|syrup|susp|suspension|inj|injection|drops|drop|oint|ointment|cream|gel|lotion|powder|sachet|inhaler';
  const FORM_RE = new RegExp('^(?:\\d+\\s*[.)\\-:]\\s*)?(' + FORMS + ')\\.?\\s+', 'i');
  const STRENGTH_RE = /(\d+(?:\.\d+)?)\s?(mg|mcg|µg|g|ml|iu|units?)\b/i;
  const PATTERN_RE = /(?<![\d.])([0-9½¼]|\d\/\d)\s*[-–—]\s*([0-9½¼]|\d\/\d)\s*[-–—]\s*([0-9½¼]|\d\/\d)(?![\d.])/;
  const DURATION_RE = /(?:x|for|×|\bfor\b)?\s*(\d{1,3})\s*(days?|d|weeks?|wks?|w|months?|mths?)\b/i;

  function slotsFromPattern(a, b, c) {
    const on = (v) => v && v !== '0';
    const s = [];
    if (on(a)) s.push('morning'); if (on(b)) s.push('afternoon'); if (on(c)) s.push('night');
    return s;
  }

  function parseLine(raw) {
    let line = String(raw || '').replace(/[|_]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (line.length < 3) return null;
    const lower = line.toLowerCase();

    const pm = line.match(PATTERN_RE);
    const word = (re) => re.test(lower);
    let slots = [];
    if (pm) slots = slotsFromPattern(pm[1], pm[2], pm[3]);
    else if (word(/\b(qid|q\.?i\.?d|four times)\b/)) slots = ['morning', 'afternoon', 'night'];
    else if (word(/\b(tds|tid|t\.?d\.?s|thrice|three times)\b/)) slots = ['morning', 'afternoon', 'night'];
    else if (word(/\b(bd|bid|b\.?d|twice|two times)\b/)) slots = ['morning', 'night'];
    else if (word(/\b(hs|at night|bedtime|night)\b/)) slots = ['night'];
    else if (word(/\b(od|o\.?d|once|daily|morning)\b/)) slots = ['morning'];
    const asNeeded = word(/\b(sos|prn|as needed|if needed|when needed)\b/);
    if (asNeeded && !pm) slots = [];
    if (word(/\bmorning\b/) && !slots.includes('morning')) slots.unshift('morning');
    if (word(/\bafternoon\b/) && !slots.includes('afternoon')) slots.push('afternoon');
    if (word(/\b(night|bedtime|hs)\b/) && !slots.includes('night')) slots.push('night');

    const fm = line.match(FORM_RE);
    // A real medicine line has either a form word (Tab./Cap./Syp.) or a dosing pattern.
    if (!fm && !pm && !slots.length && !asNeeded) return null;

    let food = 'any';
    if (word(/\b(after food|after meals?|after breakfast|after lunch|after dinner|a\/c|pc|p\.c\.)\b/)) food = 'after';
    else if (word(/\b(before food|before meals?|empty stomach|b\/f|ac|a\.c\.)\b/)) food = 'before';
    else if (word(/\b(with food|with meals?|with milk)\b/)) food = 'with';

    let days = null;
    const withoutPattern = pm ? line.replace(PATTERN_RE, ' ') : line;
    const dm = withoutPattern.match(DURATION_RE);
    if (dm) {
      const n = parseInt(dm[1], 10); const u = dm[2].toLowerCase();
      days = u.startsWith('w') ? n * 7 : u.startsWith('m') ? n * 30 : n;
      if (days > 400) days = null;
    }

    // name: text after the form word up to the strength/pattern/frequency words
    let rest = fm ? line.slice(fm[0].length) : line;
    let strength = '';
    const sm = rest.match(STRENGTH_RE);
    if (sm) strength = sm[1] + ' ' + sm[2].toLowerCase();
    let name = rest
      .replace(PATTERN_RE, ' | ')
      .split(/\||\b\d+(?:\.\d+)?\s?(?:mg|mcg|µg|g|ml|iu)\b/i)[0]
      .replace(/\b(od|bd|bid|tds|tid|qid|hs|sos|daily|after|before|with|morning|night|afternoon|x|for)\b.*$/i, '')
      .replace(/[^A-Za-z0-9 \-().]/g, ' ')
      .replace(/\s+/g, ' ').trim();
    name = name.replace(/^\d+\s*[.)]\s*/, '');
    if (!name || name.length < 2) return null;
    name = name.split(' ').map((w) => (w.length > 2 ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w)).join(' ');

    return {
      name, strength, form: fm ? fm[1].toLowerCase().replace(/s$/, '') : '',
      slots: slots.length || asNeeded ? slots : ['morning'], food, days, asNeeded,
      guessedSlots: !slots.length && !asNeeded,
    };
  }

  function parsePrescription(text) {
    return String(text || '').split(/\r?\n/).map(parseLine).filter(Boolean);
  }

  // ---------- image tidy-up + OCR (browser only) ----------
  function loadImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => res({ img, url });
      img.onerror = () => rej(new Error('Could not open that picture.'));
      img.src = url;
    });
  }

  async function preprocess(file) {
    const { img, url } = await loadImage(file);
    const max = 2200; const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, c.width, c.height);
    const d = ctx.getImageData(0, 0, c.width, c.height); const px = d.data;
    let lo = 255, hi = 0;
    for (let i = 0; i < px.length; i += 4) { const g = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11); px[i] = px[i + 1] = px[i + 2] = g; if (g < lo) lo = g; if (g > hi) hi = g; }
    const span = Math.max(1, hi - lo);
    for (let i = 0; i < px.length; i += 4) { const v = Math.max(0, Math.min(255, ((px[i] - lo) / span) * 255 * 1.1)); px[i] = px[i + 1] = px[i + 2] = v; }
    ctx.putImageData(d, 0, 0);
    URL.revokeObjectURL(url);
    return c;
  }

  async function readImage(file, onProgress) {
    if (!root.Tesseract) throw new Error('The text reader could not be loaded. Please connect to the internet and refresh.');
    const canvas = await preprocess(file);
    const res = await root.Tesseract.recognize(canvas, 'eng', {
      logger: (m) => { if (m.status === 'recognizing text' && onProgress) onProgress(m.progress); },
    });
    return res.data.text || '';
  }

  VS.ocr = { readImage, parsePrescription, parseLine };
  if (typeof module !== 'undefined' && module.exports) module.exports = VS.ocr;
})(typeof window !== 'undefined' ? window : globalThis);
