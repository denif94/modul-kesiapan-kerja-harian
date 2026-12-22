# Implementation Plan — Kesiapan Kerja Harian Repository

| Metadata | Value |
|---|---|
| Document ID | KKH-IMPL-001 |
| Version | 0.1 |
| Status | Documentation/repository readiness plan; no application code changes approved |
| Baseline | Supplied Worker v4, D1 schema, Apps Script, and setup guide |

## 1. Purpose

Organize the recovered KKH application repository using the same documentation categories as `app-development-roadmap`. This plan does not authorize feature work or modification of `worker.js`, `schema.sql`, or `arsip-drive.gs`.

## 2. Current repository state

- Source snapshot preserved in private GitHub repository.
- Product, architecture/data, workflow/API, migration/testing/operations, and implementation documentation now have dedicated sections.
- Local syntax checks and schema tests exist; only schema behavior has automated tests.
- Production source/config/schema equivalence remains unverified.
- No Wrangler setup, staging environment, application-level tests, full D1 backup/restore procedure, or deploy pipeline is present.

## 3. Phased work

### Phase 0 — Baseline and preservation (complete)

- Preserve owner-supplied source without editing application code.
- Sanitize setup instructions; do not store the account-bearing PDF.
- Document existing behavior and distinguish it from policy/approval.
- Keep source repository private.

### Phase 1 — Production reconciliation (blocked on authorized owner access)

- Compare Worker source, deployment versions, bindings, secret names, D1 schema, Apps Script code/triggers, and Drive archive.
- Record hashes/configuration metadata without exposing secrets or production data.
- Create full D1 backup and prove isolated restore.
- Verify staging deployment before proposing changes.

### Phase 2 — Policy and risk decisions (owner/domain review required)

- Approve scoring and decision rules with qualified operational stakeholders.
- Approve privacy/legal basis, notices, retention, data access, and family validation handling.
- Resolve authentication/PIN, initial setup recovery, rate limiting, and session lifecycle.
- Confirm archive durability and D1 backup/recovery targets.

### Phase 3 — Test and deployment foundation

- Add a reproducible staging environment and tested migration workflow.
- Add unit, D1 integration, API authorization, browser, archive, and restore tests.
- Add controlled deployment/rollback, monitoring, and incident procedures.
- Keep production deployment manual/approved until the owner authorizes automation.

### Phase 4 — Reviewed code remediation (not started)

- Address accepted high-priority security/privacy/archive risks through isolated, reviewable changes.
- Preserve behavior where not explicitly changed; migrate data safely.
- Run the full test and restore gates before production release.

## 4. Definition of ready for production change

- Source compared to live deployment and owner approves baseline.
- Product/safety/privacy decisions recorded.
- Complete encrypted D1 backup restored successfully.
- Staging environment and test data ready.
- API/workflow/archive/security tests pass.
- Migration and rollback instructions reviewed.
- Production change has explicit owner approval, monitoring, and rollback owner.

## 5. Change control

Keep application code unchanged during documentation-only work. Any future change to `worker.js`, `schema.sql`, or `arsip-drive.gs` must have a focused task, tests, migration impact, source/deployment comparison, risk assessment, and an owner-approved deployment plan. Do not commit production data or secrets.
