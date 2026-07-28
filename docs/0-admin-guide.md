# Admin Panel — Settings Management

**URL:** `admin.html` (deploy it to Vercel alongside form/ and dashboard/)

**First login:** password is `admin123`. Change it immediately to something secure.

## What you can do here

### 1. Change WhatsApp Business Number
- Used for the "Continue on WhatsApp" button on the booth form.
- Enter Malaysian format: digits only (e.g. `60123498710`).
- Changes auto-sync to the booth form — no re-deploy needed.

### 2. Update Dashboard Manager Password
- The password Syed/managers use to log into the live dashboard.
- At least 6 characters.
- After you save it, Syed's next login will require the new password.

### 3. Update Admin Panel Password
- Your password for managing settings in this admin panel.
- Default is `admin123` — **change this immediately**.
- After you change it, log out and log back in with the new password.

### 4. Quick Links
One-click access to:
- **View Google Sheet** — opens your lead data in Google Drive
- **Edit Apps Script** — if you ever need to modify the backend code
- **Booth Form** — test the form URL
- **Dashboard** — test the manager dashboard

### 5. Current Settings (Read-only)
Shows what's currently saved in localStorage:
- WhatsApp business number
- Dashboard password
- Admin panel password

### 6. Danger Zone
**Clear All Settings** — resets everything to built-in defaults. Only use if something broke.

## Workflow: change something before the show

1. Open admin.html in your browser.
2. Log in (password: `admin123` if first time, or your updated password).
3. Edit the field (e.g., change WhatsApp number).
4. Click the Save button.
5. ✓ Done — it takes effect immediately on the form/dashboard.
6. No re-deploy, no code changes needed.

> **Note on passwords:** They're stored in the browser's localStorage, so each device/browser has its own copy. If you share the admin panel URL with someone else (not recommended), they could change your settings. Share the **form and dashboard URLs** with your team, not the admin panel.
