# Step 1 — Google Sheet Setup (no code, ~10 minutes)

This sheet is the single source of truth. The booth form writes to it; the dashboard reads from it.

## A. Create the sheet
1. Go to **sheets.google.com** (logged in as your WCD Google account).
2. Click **Blank spreadsheet**. Name it **WCD Archidex 2026 Leads**.
3. You do NOT need to type any column headers — the script creates them automatically.

## B. Add the backend script
1. In the sheet, click **Extensions → Apps Script**.
2. Delete any code in the editor.
3. Open the file `apps-script/Code.gs` from this project, copy ALL of it, and paste it in.
4. Click the 💾 save icon.

## C. Deploy as a web app
1. Click **Deploy → New deployment**.
2. Click the gear ⚙️ next to "Select type" → choose **Web app**.
3. Settings:
   - Description: `archidex backend`
   - Execute as: **Me**
   - Who has access: **Anyone**  ← important, otherwise the form can't save
4. Click **Deploy**. Google will ask you to authorize — click through **Authorize access → your account → Advanced → Go to (unsafe) → Allow**. (It says "unsafe" only because it's your own unverified script — it's fine.)
5. **Copy the Web app URL** — it ends in `/exec`. This is your `SCRIPT_URL`.

## D. Paste the URL into both apps
1. Open `form/index.html` in a text editor. Near the bottom, find:
   `var SCRIPT_URL = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';`
   Replace with your `/exec` URL (keep the quotes).
2. Do the same in `dashboard/index.html`.
3. While you're in `form/index.html`, also set `WCD_WHATSAPP` to your WhatsApp business number (digits only, e.g. `60123456789`).
4. In `dashboard/index.html`, change `DASH_PASSWORD` to whatever password you want.

## E. Test before deploying
Open `form/index.html` by double-clicking it, submit a test lead, then check the Google Sheet — a "Leads" tab with your test row should appear within ~20 seconds.

> ⚠️ If you ever edit Code.gs later, you must do **Deploy → Manage deployments → ✏️ edit → Version: New version → Deploy** for changes to go live. The URL stays the same.
