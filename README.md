# WCD × Archidex 2026 — Lead Capture System

Three tiny web apps + a Google Sheet. No servers, no databases, free hosting.

```
admin.html             → settings panel (edit WhatsApp, dashboard password)
form/index.html        → booth form (tablet kiosk / QR on visitor phones)
dashboard/index.html   → password-protected live manager dashboard
apps-script/Code.gs    → Google Apps Script backend (paste into your Google Sheet)
qr-booth-form.png      → printable QR code pointing to the booth form
make-qr.py             → regenerate the QR if your deployed URL differs
docs/                  → step-by-step guides (do them in order 1 → 4)
```

## Setup order
1. **docs/1-google-sheet-setup.md** — create the sheet, deploy the script, paste the URL into the two HTML files.
2. **docs/2-deployment.md** — deploy `form/`, `dashboard/`, and `admin.html` to Vercel (drag-and-drop), print the QR.
3. **docs/3-booth-staff-cheatsheet.md** — print for the booth team.
4. **docs/4-manager-quickstart.md** — send to Syed/Dhiren.

## Managing settings (no HTML editing needed)
Open **`admin.html`** (password: `admin123` on first load, then change it) to:
- Edit WhatsApp business number
- Update dashboard password for managers
- Change admin panel password
- View all current settings
- Links to Google Sheet, Apps Script, Booth Form, Dashboard

All settings are saved locally and auto-sync to form/dashboard.

## How it works
Form queues every lead in localStorage FIRST, then posts to the Apps Script, retrying every 20s — a lead can't be lost even if wifi dies mid-submit. The script appends to the sheet and tags duplicate phone numbers. The dashboard GETs the whole sheet every 10s and renders metrics client-side; CSV export is one click.

> Note: passwords are client-side storage for a single event — fine for keeping curious visitors and accidental access out during a 3-day show, not bank-grade security. Anyone with the Apps Script URL could technically read the data, so don't post that URL publicly.
