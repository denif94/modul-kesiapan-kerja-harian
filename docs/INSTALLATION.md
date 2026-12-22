# Installation and operations guide

This guide is a sanitized Markdown adaptation of the supplied Cloudflare setup guide. It intentionally omits the account email and any secret values. Cloudflare and Google Apps Script menus may change over time.

## Components

1. Cloudflare Worker serves the UI and API.
2. Cloudflare D1 stores application records and temporary photo/signature data.
3. Google Apps Script copies completed records and associated media to Google Drive.

The Worker source currently has the UI embedded in `worker.js`; no separate HTML source was supplied.

## Prerequisites

- Cloudflare account and Google account.
- The Worker source, `schema.sql`, and `arsip-drive.gs`.
- Three different random secrets, each at least 32 characters: `TOKEN_SECRET`, `ARSIP_KEY`, and `SETUP_KEY`.
- A secure password manager for those secrets.

Never put secret values in Git, chat, email, screenshots, or issue reports.

## Cloudflare Worker and D1

1. Create a Cloudflare Worker and deploy `worker.js`.
2. Create a D1 database. Use the Dashboard's D1 Console to apply `schema.sql` to the intended database once.
3. Bind the database to the Worker under the exact variable name `DB`.
4. Add `TOKEN_SECRET`, `ARSIP_KEY`, and `SETUP_KEY` as Worker secrets.
5. Confirm the Worker's timezone offset in `worker.js` matches the operating region: UTC+7 for WIB, +8 for WITA, or +9 for WIT.
6. Open the Worker and use the first-install form to create the initial administrator.
7. Configure job sites, departments, and test users; perform the two-device smoke test below before inviting employees.

The schema uses `CREATE ... IF NOT EXISTS` for initial setup. This is not a migration system and will not update tables already deployed.

### Important setup recovery warning

The current public setup action accepts `SETUP_KEY` whenever there is no **active** admin. Deactivating the admin can therefore reopen setup; the setup secret is not automatically consumed or rotated. Do not follow the legacy PDF's admin-reset SQL on a live system without a verified backup and a controlled recovery procedure. Rotate `SETUP_KEY` and review the endpoint before production use.

## Google Drive archival setup

1. Create a Google Apps Script project and add the contents of `arsip-drive.gs`.
2. Set `WORKER_URL` to the Worker URL (without a trailing slash).
3. Set `ARSIP_KEY` to the same secret configured on the Worker. Prefer Apps Script Script Properties instead of committing a real key in source.
4. Set the Apps Script project timezone to `Asia/Makassar` if using WITA.
5. Run `cekKoneksi`, verify access and the result, then run `arsipkan` once.
6. Only after verifying files and spreadsheet output, run `pasangJadwal` to create the daily trigger.
7. Restrict Drive folder and spreadsheet sharing to authorized people.

The script archives completed/cancelled checks from prior dates. It stores photo/signature links in a Drive spreadsheet and deletes old media from D1 after the retention window. Test this process with non-production data first.

**The Drive archive is not a complete database backup.** It does not archive users, master data, or all operational logs. Maintain a separate D1 export/backup, store it independently, and test restoration.

## Smoke test

Use a disposable employee account and supervisor account with non-production data:

1. Sign in as an employee, submit the sleep/physical/mental/reaction check, and request family validation.
2. Submit a camera photo and on-screen signature.
3. Sign in as a supervisor in the permitted site/department, inspect the check, and record a decision.
4. Test an allowed rest decision and verify remeasurement is blocked until the rest time passes.
5. Confirm dashboard figures, history, and access scoping.
6. Run archival in a test Drive folder; verify the spreadsheet and media before checking D1 cleanup.
7. Remove or deactivate test accounts and data.

## Do not carry over unsafe legacy troubleshooting instructions

- The supplied PDF suggests reducing `PBKDF2_ITER` from 3000 to 1000 if login reaches the Worker CPU limit. This weakens protection for six-digit PINs. Do not lower it as a routine fix; benchmark and design an appropriate password-hashing and runtime strategy.
- The PDF's SQL-based administrator recovery relies on the reusable setup key. Follow the recovery warning above instead.
- A successful daily Drive archive is not proof that the whole database can be restored.

## Current deployment gaps

- No Wrangler config or reproducible deployment pipeline.
- No migration framework or production D1 backup/restore automation.
- No automated end-to-end or browser tests.
- The live Worker could not be reached from the environment used to prepare this repository; verify the deployed build and bindings independently.
