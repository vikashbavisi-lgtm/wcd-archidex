# WCD Archidex 2026 — Lead Capture System Summary

**Project Status:** Core system complete and tested. Ready for final dynamic form implementation.

**Last Updated:** 2026-07-26

---

## 🎯 What We Built

A complete lead capture system for WCD's Archidex 2026 booth with three components:

1. **Booth Form** (form/index.html) — Tablet/kiosk form for visitors
2. **Manager Dashboard** (dashboard/index.html) — Real-time analytics for managers
3. **Admin Panel + Form Builder** (admin.html, form-builder.html) — Settings & form configuration
4. **Google Apps Script Backend** (apps-script/Code.gs) — Serverless backend on Google Sheet

---

## 📱 Component Details

### 1. BOOTH FORM (form/index.html)

**Current Status:** ✅ Fully functional and tested locally

**Features:**
- Visitor registration form (8+ questions)
- Multi-select checkboxes, radio buttons, dropdowns
- WhatsApp integration (pre-filled message with visitor data)
- Offline-safe: queues leads in localStorage, retries automatically when wifi returns
- Duplicate phone detection (tagged in sheet, doesn't block submission)
- Auto-thank-you screen that resets after configurable timer (5-120 seconds)
- Beautiful WCD/VÉLLANO branding

**Current Fields (12 total):**
1. Your Primary Sector (radio) — Commercial, Hospitality, Healthcare, Residential, Education, Other
2. Your Role (dropdown) — Architect, Designer, Contractor, etc.
3. Products Currently Use (checkbox)
4. Products Keen On (checkbox)
5. Projects Working On (checkbox)
6. Project Timeline (dropdown)
7. How Soon Follow Up (dropdown) — ASAP, 1 week, 2 weeks, 1 month, catalogues, don't contact
8. Name (text, required)
9. Company (text, required)
10. Phone (tel, required, Malaysian format)
11. Email (email, optional)
12. Project Location (text, optional)

**Current Settings (localStorage keys):**
- `wcd_whatsapp` = `60123498710` (set during step D)
- `wcd_reset_seconds` = `15` (configurable via admin panel)
- `wcd_wa_prefix` = `Hi WCD,\n\n` (configurable via admin panel)
- `wcd_wa_suffix` = `\n\nLooking forward to hearing from you!` (configurable via admin panel)
- `wcd_form_fields` = JSON array of field configuration (set via form builder)

**Next Step:** Make it render dynamically from `wcd_form_fields` configuration instead of hardcoded HTML.

---

### 2. MANAGER DASHBOARD (dashboard/index.html)

**Current Status:** ✅ Fully functional and tested locally

**Features:**
- Password-protected (default: `WCD-Archidex-2026`, reads from localStorage)
- Real-time auto-refresh every 10 seconds
- Live/offline connection indicator (green dot = live)
- Displays metrics:
  - Total leads (all-time)
  - Leads today (resets at midnight)
  - % ASAP follow-ups (urgent leads)
  - Total leads needing follow-up within 1 month
  - Breakdown by sector (showing ASAP count + % VÉLLANO interest)
  - Breakdown by role
  - Top products of interest (ranked)
  - Urgency split (pie/bar)
  - Timeline split
  - Recent 10 leads table (sortable by urgency, time, sector, name)
- One-click CSV export (downloads all leads as Excel-ready CSV)
- Mobile-friendly

**Current Settings (localStorage keys):**
- `wcd_dash_pw` = `WCD-Archidex-2026` (configurable via admin panel)

---

### 3. ADMIN PANEL (admin.html)

**Current Status:** ✅ Fully functional and tested locally

**Features:**
- Login gate (password: `admin123` by default, changes to whatever you set)
- Edit WhatsApp business number (60123498710)
- Edit dashboard manager password
- Edit WhatsApp message prefix/suffix (customizable greeting/closing)
- Edit form reset timer (5-120 seconds)
- Change admin panel password itself
- Quick links to Google Sheet, Apps Script, Booth Form, Dashboard
- Display current settings (read-only reference)
- Clear all settings button (for troubleshooting)

**Current Settings (localStorage keys):**
- `wcd_admin_pw` = `admin123` (change immediately before deployment)
- `wcd_whatsapp` = `60123498710`
- `wcd_dash_pw` = `WCD-Archidex-2026`
- `wcd_reset_seconds` = `15`
- `wcd_wa_prefix` = `Hi WCD,\n\n`
- `wcd_wa_suffix` = `\n\nLooking forward to hearing from you!`

---

### 4. FORM BUILDER (form-builder.html)

**Current Status:** ✅ Fully functional and tested locally

**Features (NEW):**
- Login gate (reads `wcd_admin_pw`)
- Visual list of all form fields
- **Drag-to-reorder** fields
- **Edit** button opens modal editor with:
  - Change field label
  - Change field type (text, email, tel, number, date, radio, checkbox, dropdown)
  - Add help text
  - Mark field as required/optional
  - Edit options (for radio/checkbox/dropdown)
- **Delete** button removes field
- **Add New Field** button to add custom questions
- **Reset** button to restore default fields
- All changes auto-saved to localStorage in `wcd_form_fields` JSON

**Field Types Supported:**
- `text` — Text input
- `email` — Email input
- `tel` — Phone number
- `number` — Numeric input
- `date` — Date picker
- `radio` — Single choice (bullet points)
- `checkbox` — Multi-select (checkboxes)
- `dropdown` — Single choice (dropdown)

**Default Field Configuration:**
Stored in `wcd_form_fields` localStorage as JSON array with structure:
```json
{
  "id": 1,
  "name": "sector",
  "label": "1. Your Primary Sector",
  "type": "radio",
  "required": true,
  "help": "Pick one",
  "options": ["Commercial", "Hospitality", "Healthcare", ...]
}
```

---

## 🔗 Backend: Google Apps Script

**Status:** ✅ Deployed and active

**URL:** `https://script.google.com/macros/s/AKfycbxosi8i54O25LPpZ6i3qpd8xAoaal45TBKYk9hyT7EBplEJkpKKZLPaGD7xIw7NNymy/exec`

**Functions:**
- `doPost()` — Receives lead data from booth form, appends to Google Sheet, tags duplicates, returns JSON response
- `doGet()` — Returns all leads as JSON (used by dashboard for real-time metrics)

**Google Sheet:**
- Name: `WCD Archidex 2026 Leads`
- Tab name: `Leads`
- Auto-created headers: Timestamp, Name, Company, Phone, Email, Location, Sector, Role, Products Current, Products Keen, Projects, Timeline, Urgency, Duplicate Phone, Source
- Data auto-appended by Apps Script when form submitted

---

## 📊 WhatsApp Message Format

**Current template (configurable):**
```
Hi WCD,

Name: Vikash Bavisi
Company: Wallpaper & Carpets Distributors Sdn Bhd
Sector: Healthcare
Interested in: Custom print wallcoverings (VÉLLANO)
Projects: Refurbishment / renovation of existing space
Timeline: Immediate / within 1 month
Follow-up: ASAP / call me ASAP

Looking forward to hearing from you!
```

**Customizable parts:**
- Prefix (greeting) — default: `Hi WCD,\n\n`
- Suffix (closing) — default: `\n\nLooking forward to hearing from you!`
- Both configurable via admin panel
- Message auto-generates from collected form data

---

## 🚀 Local Testing Setup

**Current Status:** ✅ Working locally

**How to run locally:**
```bash
cd /Users/vikashbavisi/Documents/RESIZED/wcd-archidex
python3 -m http.server 8000
```

**Access locally:**
- Booth form: http://localhost:8000/form/index.html
- Dashboard: http://localhost:8000/dashboard/index.html
- Admin panel: http://localhost:8000/admin.html
- Form builder: http://localhost:8000/form-builder.html

**Testing flow:**
1. Fill booth form, submit
2. Within 20 seconds, lead appears in Google Sheet
3. Dashboard auto-refreshes and shows updated metrics
4. Form auto-resets after configured timer

---

## 📦 Deployment Plan

**Not yet done.** When ready:

1. Deploy booth form to Vercel: folder `form/` → URL `https://wcd-archidex-form.vercel.app`
2. Deploy dashboard to Vercel: folder `dashboard/` → URL `https://wcd-archidex-dashboard.vercel.app`
3. Deploy admin panel to Vercel: `admin.html` → URL `https://wcd-archidex-admin.vercel.app` (or similar)
4. Deploy form builder to Vercel: `form-builder.html` → URL `https://wcd-archidex-formbuilder.vercel.app` (or similar)
5. Regenerate QR code pointing to final booth form URL
6. All 4 apps share same Google Sheet via Apps Script URL

---

## 🔐 Security & Passwords

**Current Defaults (MUST CHANGE BEFORE DEPLOYMENT):**
- Admin panel password: `admin123` → change to something secure
- Dashboard password: `WCD-Archidex-2026` → change before showing to managers
- Form builder password: same as admin panel

**Password Storage:**
- All stored in browser localStorage (not sent to server)
- Per-browser/device (not synced across devices)
- Session-based (logs out when browser closed)

**Google Sheet Security:**
- Anyone with Apps Script URL can read all leads (don't post URL publicly)
- Only you can modify the Sheet
- Execute as: `Me (vikashbavisi@gmail.com)`

---

## 📋 Current Configuration Summary

| Setting | Current Value | Where to Change | Notes |
|---------|---------------|-----------------|-------|
| WhatsApp number | 60123498710 | Admin panel | Visitor messages go to this number |
| Dashboard password | WCD-Archidex-2026 | Admin panel | Change before deployment |
| Admin password | admin123 | Admin panel | Protects form builder & admin settings |
| Form reset timer | 15 seconds | Admin panel | How long thank-you screen shows |
| WA message prefix | Hi WCD,\n\n | Admin panel | Opening greeting |
| WA message suffix | \n\nLooking forward... | Admin panel | Closing message |
| Form fields | 12 questions | Form builder | Drag, edit, add, delete fields |

---

## ✅ What's Working

- [x] Booth form (hardcoded fields)
- [x] WhatsApp integration with formatted message
- [x] Offline-safe queueing (localStorage)
- [x] Google Apps Script backend (deployed)
- [x] Google Sheet auto-append
- [x] Duplicate phone detection
- [x] Manager dashboard (real-time)
- [x] CSV export
- [x] Admin panel (settings)
- [x] Form builder (visual UI)
- [x] Configurable passwords
- [x] Configurable WhatsApp message
- [x] Configurable reset timer
- [x] Local testing

---

## ⏳ What's Next

**PENDING: Dynamic Form Rendering**

Currently the booth form has **hardcoded HTML** for 12 fields. The form builder stores changes in `wcd_form_fields` localStorage, but the form doesn't read it yet.

**Next step:** Update `form/index.html` to:
1. Read field configuration from `wcd_form_fields` localStorage
2. Dynamically render all form sections based on configuration
3. Dynamically validate based on field types & required status
4. Dynamically collect data based on field configuration
5. Generate WhatsApp message from any field configuration
6. Maintain all existing features (offline-safe, queuing, duplicate detection, etc.)

This allows booth staff to add/remove/edit form questions without touching code.

---

## 📁 Project Structure

```
/Users/vikashbavishi/Documents/RESIZED/wcd-archidex/
├── form/
│   └── index.html                 ← Booth form (needs dynamic rendering update)
├── dashboard/
│   └── index.html                 ← Manager dashboard (complete)
├── admin.html                      ← Admin panel / settings (complete)
├── form-builder.html               ← Form field editor (complete)
├── apps-script/
│   └── Code.gs                     ← Google Apps Script backend (deployed)
├── qr-booth-form.png               ← QR code to booth form URL
├── make-qr.py                      ← Regenerate QR if URL changes
├── docs/
│   ├── 0-admin-guide.md            ← Admin panel usage
│   ├── 1-google-sheet-setup.md     ← Setup instructions
│   ├── 2-deployment.md             ← Deployment to Vercel
│   ├── 3-booth-staff-cheatsheet.md ← Booth team quick ref
│   └── 4-manager-quickstart.md     ← Manager quick ref
└── README.md                        ← Project overview
```

---

## 🎓 How to Use in Next Chat

Copy this summary and share with your next context so they understand:
1. What's been built and tested
2. Current state of each component
3. All localStorage keys and their purposes
4. The one remaining task: make form/index.html render dynamically

The implementer can then focus on that final piece without re-explaining the full architecture.

---

## 🔧 Technical Notes

- **Frontend:** Vanilla HTML/CSS/JavaScript (no frameworks)
- **Backend:** Google Apps Script (serverless)
- **Data:** Google Sheet (free, 1M rows)
- **Hosting:** Vercel (free, static sites)
- **Offline handling:** localStorage queuing with auto-retry
- **Real-time:** Dashboard polls every 10 seconds (not live WebSocket)
- **Security:** Client-side passwords, localStorage-based (not production-grade)

---

## 📞 Quick Reference

**Booth Form URL (when deployed):** https://wcd-archidex-form.vercel.app
**Dashboard URL (when deployed):** https://wcd-archidex-dashboard.vercel.app
**Admin Panel URL (when deployed):** https://wcd-archidex-admin.vercel.app
**Form Builder URL (when deployed):** https://wcd-archidex-formbuilder.vercel.app

**Apps Script URL (live now):** https://script.google.com/macros/s/AKfycbxosi8i54O25LPpZ6i3qpd8xAoaal45TBKYk9hyT7EBplEJkpKKZLPaGD7xIw7NNymy/exec

**Google Sheet:** WCD Archidex 2026 Leads (in your Google Drive)

**Test locally:** `python3 -m http.server 8000` then http://localhost:8000

---

**End of Summary — Ready for Next Context**
