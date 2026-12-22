# Baseline and Gap Review

| Metadata | Value |
|---|---|
| Document ID | KKH-REVIEW-001 |
| Version | 0.1 |
| Status | Initial source/document consistency review |
| Evidence | Supplied `worker.js`, `schema.sql`, `arsip-drive.gs`, and installation PDF |

## 1. Evidence boundaries

The three source files in this repository were checked against the supplied standalone files and were identical. The application URL reported by the owner could not be resolved from the review environment, so source-to-production equivalence is unknown. The PDF contains personal account information and is intentionally not checked in; `docs/INSTALLATION.md` is the sanitized operational adaptation.

This is not a penetration test, medical validation, legal/privacy review, or deployment attestation.

## 2. Documentation inconsistencies / operational gaps

| Priority | Gap | Evidence | Required follow-up |
|---|---|---|---|
| High | Guide suggests weakening PIN hashing | The guide says lower `PBKDF2_ITER` from 3000 to 1000 on CPU-limit errors. | Do not reduce it as a routine workaround. Review authentication design and benchmark with the Cloudflare runtime before production. |
| High | Admin recovery reopens public setup | `setup` checks for an active ADMIN and upserts `admin`; `SETUP_KEY` is reusable and is not consumed/rotated. PDF instructs deactivating admin to make setup visible. | Replace with one-time setup and controlled recovery; do not use the documented SQL recovery in production until fixed and tested. |
| High | Drive archive is described as backup | Apps Script transfers completed/cancelled checks and media but does not back up users, master data, or all logs/state. | Create separate full D1 backups and test restore. |
| High | Sensitive employee/family data has no documented governance | Records contain NIK, readiness/health answers, validator data, photos, signatures, scores, and decisions. | Approve purpose, lawful basis, notices, access, retention, sharing, and incident response. |
| Medium | Archive can acknowledge missing media | Invalid/missing data URLs may produce no Drive file, but the record can still be marked archived; later D1 cleanup may remove its source media. | Make archival acknowledgement conditional on required media and spreadsheet/file verification; add idempotent retry behavior. |
| Medium | Token and lockout controls need review | Bearer token is stored in `localStorage` for 12 hours. Five failed PIN attempts cause a user-keyed 10-minute lockout; no source-level IP/device throttle was found. | Review session expiry/revocation, XSS exposure, distributed throttling, and monitoring. |
| Medium | No relational foreign keys in initial schema | Child tables use `id_pem` but do not declare references to `pemeriksaan`. | Design migrations after inspecting production data; enforce referential integrity and retention behavior. |
| Medium | Source has no deployment/migration/test scaffolding | No Wrangler config, migration framework, staging config, browser tests, or restore automation was supplied. | Establish staging, reviewed migrations, test coverage, release approvals, backups, and monitoring. |
| Medium | Dynamic UI uses `innerHTML` | HTML and UI are embedded in one large source line and dynamic templates are used. | Add focused XSS tests and use safe DOM insertion/CSP after tracing all dynamic values. |

## 3. Data handling constraints

- Do not add production D1 exports, employee identifiers, images/signatures, or secret values to Git.
- Keep the repository private and limit collaborators.
- Do not publish the provided installation PDF without removing the account email and other identifying details.
- Drive spreadsheet/folder permissions must be restricted. File links and personal data should not be broadly shared.
- The supplied source scan only checked common patterns; it is not proof that secrets are absent.

## 4. Release gate

Do not redeploy or modify production based only on this recovered snapshot. First compare live source/config/schema, capture a verified full backup, validate restore, resolve or explicitly risk-accept high-priority findings, and approve the product/privacy/safety baseline.
