# Data Migration and Source-Recovery Plan

| Metadata | Value |
|---|---|
| Document ID | KKH-MIG-001 |
| Version | 0.1 |
| Status | Plan only; no production data accessed or migrated |
| Current source | Supplied Worker, D1 schema, Apps Script, and sanitized install instructions |

## 1. Scope

There are two distinct migration concerns:

1. **Source recovery into Git** — completed: supplied code is preserved in the private repository; PDF details are sanitized and not committed.
2. **Live production reconciliation / data migration** — not performed. No Cloudflare Dashboard, D1 database, Drive archive, production dump, or live Worker source was accessed.

No employee-level data should be copied into this repository.

## 2. Preconditions for production reconciliation

- Obtain an owner-approved, read-only inventory of Worker deployments, bindings, secrets names (never values), D1 database/schema, Apps Script triggers, Drive folder/spreadsheet, and retention behavior.
- Compare the live Worker source/config with repository files and record commit/source hashes. Do not overwrite live source.
- Export the complete D1 database using an approved method; encrypt the export and store it outside this GitHub repository.
- Confirm export integrity and perform a restore into an isolated D1/test database before any migration.
- Inventory Drive media, spreadsheet rows, and Apps Script execution logs without exposing employee information to Git.
- Approve retention, privacy, and record ownership rules with the data owner.

## 3. Current migration inventory

| Source | Destination | Status |
|---|---|---|
| Supplied source code | Private GitHub repository | Complete |
| Supplied PDF | Sanitized Markdown setup guide | Complete; original PDF omitted due personal account details |
| Live Worker code/config | Repository baseline | Not verified |
| Production D1 rows | Any destination | Not accessed / not migrated |
| Existing Google Drive archive | Any destination | Not accessed / not migrated |
| Original standalone UI source | Repository | Not supplied; UI embedded in `worker.js` |

## 4. Safe migration procedure (future)

1. Freeze production schema/code changes during the migration window.
2. Capture and checksum a complete D1 backup and the current Worker/Apps Script version.
3. Restore backup into a non-production database and validate table counts, integrity, date ranges, and representative records using authorized reviewers.
4. If importing to another schema, build an explicit field/status mapping from [`DATA-DICTIONARY.md`](../data/DATA-DICTIONARY.md); do not infer missing rows from Drive spreadsheets.
5. Preserve source NIKs, timestamps, role/scope, status, measurement round history, validation metadata, decision history, media/Drive ids, and archive state where approved.
6. Reconcile checks, measurements, validation, media, decisions, users, and master values. Report orphan records; do not silently discard or fabricate.
7. Validate counts and checksums; test user scope and media retrieval.
8. Obtain owner sign-off before cutover. Retain the source backup according to approved policy and keep rollback available.

## 5. Rollback

Do not perform destructive data transformations in place. Rollback requires a tested backup restore, documented cutover point, and owner approval. Do not restore an older snapshot over newer production writes without reconciling data captured after the backup.

## 6. Completion criteria

Migration is complete only when source/destination counts and checksums are reconciled, privacy/access controls pass, all required media/relationships are accounted for, restore/rollback is demonstrated, and the data owner signs off. No such migration has occurred as of this plan.
