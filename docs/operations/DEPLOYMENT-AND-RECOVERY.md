# Deployment, Operations and Recovery

| Metadata | Value |
|---|---|
| Document ID | KKH-OPS-001 |
| Version | 0.1 |
| Status | As-supplied manual guide plus required operational controls |
| Production changes | Require owner approval |

## 1. Current deployment topology

- Cloudflare Worker with bundled UI and API.
- D1 binding named `DB`; base schema in `schema.sql`.
- Worker secrets: `TOKEN_SECRET`, `ARSIP_KEY`, `SETUP_KEY`.
- Separate Apps Script project with Drive/Sheets permissions and a daily trigger.
- Reported live URL: `https://tpb.deotoh.workers.dev/`; not verified from this environment.

The source repository currently has no Wrangler config, environment definitions, automated deploy workflow, or production backup job.

## 2. Deployment procedure (manual baseline)

1. Review diff and release notes; confirm the target is staging, not production.
2. Export a full D1 backup and verify a restore to an isolated database.
3. Deploy the reviewed Worker code through Cloudflare Dashboard or a subsequently approved Wrangler setup.
4. Verify the `DB` binding and secret names exist in the target environment. Never print secret values.
5. Apply only reviewed schema migrations; do not assume the initial `schema.sql` migrates existing tables.
6. Smoke-test public status/login and authenticated workflows with synthetic accounts.
7. Verify Apps Script archive integration in a test folder before enabling its production trigger.
8. Monitor Worker logs, D1 metrics, archive run logs, and quota/retention.
9. Record deploy version, operator, time, migration ids, test results, and rollback point.

No CI job may deploy to production automatically until an owner explicitly approves that capability and credentials policy.

## 3. Secrets and access

- Store Worker secrets only in Cloudflare secret bindings.
- Move Apps Script `ARSIP_KEY` out of source into Script Properties before use.
- Limit Cloudflare, D1, Apps Script, Drive and spreadsheet access to authorized maintainers.
- Rotate a secret if it was exposed; removing it from Git is not sufficient.
- Never copy NIK, production rows, photos, signatures, or secrets into issue reports or test artifacts.

## 4. Archive operations

The supplied Apps Script uses `cekKoneksi`, `arsipkan`, and `pasangJadwal`; the latter creates a daily trigger around 01:00 in the script timezone. Validate expected Drive folder, spreadsheet, file permissions, timezone, and test data before enabling the trigger.

Archive sequence:

1. Worker returns up to 12 prior-day completed/cancelled checks.
2. Apps Script writes any media and a summary row.
3. Apps Script acknowledges processed IDs through `/arsip`.
4. Worker records Drive IDs/links and marks checks archived.
5. Worker cleanup removes media past retention.

Inspect every failure and confirm Drive files and sheet rows before treating a run as successful. The current implementation does not prove a full end-to-end durable archive before acknowledgement.

## 5. Backup and restore

Drive archive is **not** a D1 backup. It omits users, master data, complete log state, and other operational tables.

Until a formal owner-approved policy exists:

- Keep encrypted full D1 exports in a separate access-controlled location, not in Git or the same Drive folder.
- Document backup timestamp, D1 identity/schema version, checksum, operator, and retention.
- Restore to an isolated database at a regular cadence and verify counts/relationships/media.
- Define business-approved RPO/RTO and retention; current source/PDF does not establish them.
- Do not perform production admin recovery or schema edits before an independently verified backup.

## 6. Setup/admin recovery

The current setup action is not a safe one-time setup: it remains available with a valid `SETUP_KEY` when no active Admin exists. The supplied PDF's SQL instruction to deactivate Admin can make setup visible again. Do not use that procedure in production until the setup flow is corrected and audited.

If Admin access is lost, use an owner-approved recovery plan, verify a full backup first, record the operator and actions, and rotate `SETUP_KEY`/related credentials if exposure is possible. Avoid manual D1 updates without reviewed recovery SQL.

## 7. Monitoring and incident response

Monitor:

- Worker 4xx/5xx, CPU, request volume, and exceptions.
- D1 storage/read/write use, schema version, and backup freshness.
- Login lockout activity and suspicious setup attempts.
- Apps Script execution logs, pending archive backlog, Drive capacity, missing media, and duplicate files.
- Access changes to Drive folder/spreadsheet.

For suspected data exposure: limit access, preserve logs, rotate affected secrets, assess affected records, and follow the organization's incident/privacy notification procedure. Never paste production data into public tickets.

## 8. Rollback

Rollback must restore a known Worker version and only a compatible schema. Do not roll back code across a forward-only schema migration without a tested compatibility path. Reconcile new records created since backup rather than overwriting them.
