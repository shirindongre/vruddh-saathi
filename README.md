# Vruddh Saathi

A friendly web helper for senior citizens. Plain HTML, CSS and JavaScript. No build step, no backend, no API keys.

## Run on your computer
Double-click `start.bat` (needs Python), then open http://localhost:8080.

## Deploy on Vercel (about 2 minutes)
- Easiest: go to vercel.com/new, choose "Upload"/drag this whole folder, framework "Other", no build command, output directory `.`.
- Or from this folder: `npx vercel --prod` (log in once when asked).
- Or push to GitHub and import the repo on vercel.com/new.

## Where things are
- `js/data/content.js` – recommended channels (HaBuild, recipes), cab number, Blinkit steps, remedies, 25 hobbies, game questions.
- `js/data/schemes.js` – the health schemes, each with sources and a "last checked" date.
- `tools/refresh_schemes.py` – checks the official pages for changes (see below).
- `js/store.js` – all saving (localStorage). Replace its friends/messages functions with a real backend to chat across devices.
- `js/ocr.js` – prescription reader (Tesseract.js in the browser) and the text-to-medicine parser.

## Keeping schemes current
Every scheme lists its official sources and a last-checked date. `python tools/refresh_schemes.py check` compares each source page with the last saved fingerprint and lists what changed; a person reviews, edits the entry, then runs `approve <id>`. Entries older than 90 days show "Needs re-check" in the app. Run it weekly (Windows Task Scheduler) or whenever you like.

## Known limits
- Friends and chat live in the browser's storage: two people can chat only on the same device until a backend is added.
- OCR reads printed text well and neat handwriting only roughly, so the app always asks the person to check the medicines before saving.
- Marathi recipe channel and the Blinkit video are placeholders: set `recipeChannels` and `blinkit.videoId` in `content.js`.
