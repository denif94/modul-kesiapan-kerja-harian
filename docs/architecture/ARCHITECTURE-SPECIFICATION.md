# Architecture Specification — Kesiapan Kerja Harian

| Metadata | Value |
|---|---|
| Document ID | KKH-ARCH-001 |
| Version | 0.1 |
| Status | As-built logical architecture from supplied source; production equivalence unverified |
| Runtime | Cloudflare Workers |
| Database | Cloudflare D1 / SQLite-compatible SQL |
| Archive integration | Google Apps Script, Google Drive, Google Sheets |

## 1. System context

```text
Employee / Supervisor / Manager / Admin
                |
                | HTTPS: HTML UI + POST JSON API
                v
      Cloudflare Worker (worker.js)
        |                     |
        | SQL binding DB      | /arsip + X-Arsip-Key
        v                     v
      D1 database      Google Apps Script
        |                     |
        | base64 media         +--> Google Drive monthly folders
        |                     +--> Google Sheets archive index
        +-------------------------- (media deleted after configured retention)
```

The Worker serves both the app HTML and JSON actions. UI is embedded as a long string in `worker.js`. There is no separate front-end build. `DB` must be a Worker D1 binding.

## 2. Runtime configuration

| Name | Type | Purpose |
|---|---|---|
| `DB` | D1 binding | App relational data and temporary media |
| `TOKEN_SECRET` | Worker secret | HMAC signature for bearer login tokens |
| `ARSIP_KEY` | Worker secret | Authorizes Apps Script requests to `/arsip` |
| `SETUP_KEY` | Worker secret | Authorizes initial/admin setup action |
| `UTC_OFFSET` | Source constant | Fixed local time offset, default UTC+8 |
| `PBKDF2_ITER` | Source constant | PIN hash iterations, currently 3,000 |
| `TOKEN_JAM` | Source constant | Token lifetime, currently 12 hours |
| `SIMPAN_FOTO_HARI` | Source constant | D1 media cleanup period after archive, 14 days |

Do not store actual secrets in Git or `arsip-drive.gs`. Its current URL/key literals are placeholders; move the archive key to Apps Script Script Properties before operationalizing the integration.

## 3. Components and responsibilities

### Worker

- `GET /` and other unmatched paths return the embedded HTML UI.
- `POST /api` dispatches a named action and performs authentication/authorization.
- `POST /arsip` serves a separate archive protocol protected by `X-Arsip-Key`.
- D1 helper functions perform prepared statements. Some related writes use `DB.batch`.
- Worker signs token payloads with HMAC-SHA-256 and hashes PINs using PBKDF2-HMAC-SHA-256.

### D1

Stores users, jobsite/department reference values, daily checks, measurement rounds, family validation, base64 media, decisions, audit-like logs, login failure windows, and reaction-test state. Schema details are in [Data Dictionary](../data/DATA-DICTIONARY.md).

### Archive script

The Apps Script polls pending completed/cancelled rows in batches of up to 12, writes media into monthly Drive folders and a row into a spreadsheet, then acknowledges items to the Worker. It creates a daily time trigger near 01:00 in the Apps Script project timezone. D1 media is removed by Worker cleanup after the configured retention period.

## 4. Data and trust boundaries

- Browser to Worker: bearer token in `Authorization`; source UI stores token in `localStorage`.
- Worker to D1: D1 binding; user input is sent through prepared SQL values in the provided implementation.
- Apps Script to Worker: shared `ARSIP_KEY` sent as `X-Arsip-Key`.
- Apps Script to Drive/Sheets: script requires Google permissions to create folders/files and edit a spreadsheet.
- Personal data is held in browser responses, D1, Drive files, and spreadsheet rows. Protect all copies and logs accordingly.

No separate object store, queue, email integration, identity provider, or offline synchronization component is present in the supplied code.

## 5. Reliability and transaction boundaries

The schema has a partial unique index on `(nik, tanggal)` for non-cancelled checks. Check creation, initial measurement, validation/media persistence, decisions, and remeasurements use D1 batch operations in several workflows. Other operations span multiple individual statements or external Drive/Sheets calls and are not a single atomic transaction.

Drive writes and D1 archive acknowledgements cannot be made one atomic distributed transaction. Current code must be treated as at-least-once/partially idempotent; duplicate Drive files or incomplete records are possible on retries/failures.

## 6. Limitations and required validation

- Production deployment, Worker compatibility date, route settings, D1 id, and environment-specific bindings are not represented in this repository.
- Current setup PDF's Cloudflare UI steps are point-in-time instructions, not a deploy pipeline.
- Worker source and live deployment have not been compared.
- No local full-stack emulator or browser integration suite exists.
- Run concurrency, CPU, quota, archive retry, and restore tests in a non-production environment.
- Read [Baseline and Gap Review](../reviews/BASELINE-AND-GAP-REVIEW.md) before treating the architecture as production-ready.
