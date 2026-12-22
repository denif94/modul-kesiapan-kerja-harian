# Initial source review

**Scope:** supplied `worker.js`, `schema.sql`, `arsip-drive.gs`, and the supplied installation guide. The standalone code files match the earlier ZIP byte-for-byte. The live Worker could not be resolved from the review environment, so no source-to-deployment comparison was possible.

This is a first-pass source review, not a penetration test or legal/privacy assessment.

## Findings to address

| Priority | Finding | Evidence and impact | Recommended action |
|---|---|---|---|
| High | PIN hashing cost is very low | `worker.js` uses PBKDF2-HMAC-SHA-256 with 3,000 iterations for six-digit PINs; the supplied guide advises lowering it to 1,000 on CPU errors. A copied D1 database would make PIN guessing much cheaper. | Do not lower the work factor. Revisit authentication (prefer strong user passwords or another reviewed mechanism), rate limits, and a Cloudflare-compatible KDF cost; benchmark within runtime limits. Require PIN resets if the production database or hashes were exposed. |
| High | Reusable setup secret can recreate the admin | `setup` is public and allows admin creation when no active admin exists. It upserts/reactivates the `admin` account; `SETUP_KEY` is not consumed or rotated. Deactivating the admin makes this recovery path available again. | Replace setup with a one-time initialization state that cannot be reopened by deactivating an account. Provide audited, authenticated recovery and rotate the setup secret after initialization. |
| High | Sensitive workforce/health data needs explicit safeguards | Checks contain NIK, sleep/health answers, scores, family-validator details, photos, signatures, and decision history. The Drive export includes identifiable details and media links. | Confirm legal basis, employee notice/consent where applicable, access/retention policy, data-subject handling, breach response, and Drive sharing. Restrict access and use synthetic data for development. |
| High | Drive archive is not a full backup | `arsip-drive.gs` exports completed/cancelled checks and selected media; it does not back up `users`, `master`, or all logs/state. | Create encrypted, independent D1 backups and test a full restore. Do not describe the Drive report as disaster recovery. |
| Medium | Possible HTML injection surface needs a focused test | The app constructs UI with `innerHTML`. Some displayed account data appears to pass through an escaping helper, but all dynamic fields and test-question rendering must be checked against hostile values. A successful injection could expose the bearer token kept in `localStorage`. | Add an XSS test using markup payloads in names, notes, and returned data; prefer `textContent`/DOM construction and a restrictive Content Security Policy. |
| Medium | Authentication hardening is incomplete | Bearer token is stored in `localStorage` for up to 12 hours. Five wrong PIN attempts block a user account for 10 minutes, enabling targeted account lockout; no source-level IP/device throttling is visible. | Use secure session lifecycle (shorter expiry, revocation/logout, rotation), limit attempts across user and source, and add monitoring. Reassess token storage after mitigating XSS. |
| Medium | Schema integrity is mostly application-enforced | Tables for measurements, validation, media, decisions, and checks do not declare foreign keys to their parent records. This allows orphan data if an operation is interrupted or a bug bypasses intended code paths. | Add and test foreign keys, cascade/retention behavior, and migration scripts after reviewing existing production data. |
| Medium | Archival success can be acknowledged without confirming every media file | `simpanFile_` returns `null` for missing/invalid data URLs, but `arsipkan` can still queue the record as done. D1 media may later be deleted by the retention cleanup. | Treat a required photo/signature failure as an archive failure; only acknowledge after verified Drive files and spreadsheet row are durable. Add retry/idempotency checks to avoid duplicate files. |
| Medium | No release/deployment safeguards | There is no account-specific config, schema migration process, CI, browser workflow test, or verified production backup procedure in the supplied project. | Use separate staging D1, reviewed migrations, CI checks, approved deployments, monitoring, and restore drills before making production changes. |

## Additional constraints

- The Worker bundles a large HTML string on one source line; the original `Index.src.html` mentioned by the source header was not supplied.
- Photos/signatures are stored as base64 in D1 until archival, increasing database usage and making backups more sensitive.
- The archived PDF contains a personal account email. It is not included in this repository; the installation guide here omits it.
- Secret-pattern checks found only placeholders in the source, but no dedicated secret-scanning tool was available. This is not a guarantee that all credentials are absent.

## Release gate

Do not use this initial repository snapshot to redeploy or modify production until the live source has been compared, the high-priority findings have been resolved or explicitly risk-accepted, and backups/restoration have been verified.
