# Step 2 — Deploy Both Apps to Vercel (free, ~10 minutes)

Do Step 1 (Google Sheet setup) FIRST so the SCRIPT_URL is already pasted into both files.

## One-time: create a Vercel account
1. Go to **vercel.com** → Sign Up → continue with your email (or GitHub if you have one).

## Deploy the booth form
1. Go to **vercel.com/new**.
2. Choose the drag-and-drop option ("Deploy without Git" / browse). If you don't see it: install nothing — just go to vercel.com/new and drag the **`form` folder** onto the page.
3. Project name: `wcd-archidex-form`.
4. Click **Deploy**. Done — your URL is `https://wcd-archidex-form.vercel.app` (or similar; Vercel shows it).

*If drag-and-drop isn't offered, easiest alternative: **netlify.com → drop.netlify.com** — literally drag the `form` folder onto the page, done. Everything works identically on Netlify.*

## Deploy the manager dashboard
Repeat the same steps with the **`dashboard` folder**, project name `wcd-archidex-dashboard`.

## QR code
- `qr-booth-form.png` in this folder points to `https://wcd-archidex-form.vercel.app`.
- If your real URL is different, regenerate: open Terminal in this folder and run
  `python3 make-qr.py https://YOUR-REAL-URL`
- Print it big (A5 or larger), laminate, put on the booth counter.

## Updating later (e.g. changed password or WhatsApp number)
Edit the file, then re-deploy the same way (drag the folder again). Vercel/Netlify keeps the same URL.

## Checklist before show day
- [ ] Test lead submitted from the tablet → appears in Google Sheet
- [ ] Test lead submitted from a phone via QR code
- [ ] WhatsApp button opens chat with pre-filled message to the right number
- [ ] Dashboard opens with password, shows the test leads, updates within 10s
- [ ] Turn on tablet **Guided Access** (iPad: Settings → Accessibility → Guided Access) so visitors can't leave the form
- [ ] Delete the test rows from the Google Sheet the night before the show
