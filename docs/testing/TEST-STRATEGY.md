# Test Strategy — Kesiapan Kerja Harian

| Metadata | Value |
|---|---|
| Document ID | KKH-TEST-001 |
| Version | 0.1 |
| Status | Initial strategy; broad coverage not yet implemented |
| Test data | Synthetic only |

## 1. Existing automated checks

GitHub Actions currently runs:

- `node --check worker.js`
- `node --check < arsip-drive.gs`
- `python -m unittest discover -s tests -v`

Four Python tests execute `schema.sql` against in-memory SQLite and verify repeatable setup, default master rows, and one active check per employee/day. These checks do not execute Cloudflare Workers/D1 behavior, UI flows, Apps Script, auth, or production integrations.

## 2. Test levels to add

### Unit tests

- Sleep interval and time boundary calculations.
- Question validation, score weights, critical flags, and recommendation thresholds.
- Reaction-test type, seed, expiry, ranges, and replay rejection.
- Role rank and jobsite/department scope.
- Status transition guards, rest timing, and round limit.
- Archive retention-date calculation and data transformations.

### D1 integration tests

Run against a disposable D1/SQLite-compatible environment with the actual schema:

- Setup once, setup after admin deactivation, duplicate NIK, and role/scope updates.
- Duplicate daily check under concurrent requests.
- Check + first measurement batch atomicity.
- Family validation + photo/signature + status update atomicity.
- Decision/remeasurement history and status consistency.
- Referenced child rows and orphan detection.
- Archive `pending`/`done`, media cleanup boundary, and concurrent/retried calls.

### API authorization/contract tests

- Public actions are limited to setup/login/status.
- Missing, invalid, expired token and deactivated account are rejected.
- Employee cannot view or mutate another employee's records.
- Supervisor/Manager cannot access out-of-scope jobsite/department.
- Self-validation and self-review are rejected.
- Manager/Admin account management limits and Admin-only cancellation.
- Invalid/unknown action, method, JSON, and body size behavior.

### Browser workflow tests

- Mobile viewport and keyboard behavior.
- Login, first-time setup, daily check, family validation, camera and signature, review/decision, rest/remeasure, dashboard, user management, master maintenance, and archive-moved media message.
- Hostile markup in names/notes/server data does not execute.
- Token handling, logout, expiry and refresh behavior.

### Apps Script/archive integration tests

- Connection authorization with wrong/correct key.
- Missing/invalid/oversized media does not get acknowledged as safely archived.
- Duplicate retries do not create duplicate files/rows.
- Spreadsheet row update after manager decision change.
- Drive permissions and media retention.
- Script execution timeout, daily trigger, partial failures, and retry.

### Security and operational tests

- PIN hash strength, online throttling, account lockout and recovery.
- Setup one-time behavior and recovery.
- XSS, unauthorized data access, session theft/revocation, and personal-data leakage.
- Full D1 backup and restore; Drive archive completeness must be tested separately.
- Cloudflare CPU/quota/load tests without weakening authentication.

## 3. Required test cases before release

1. Employee submits valid check; duplicate active same-day submission fails.
2. Invalid sleep times, shift, answers, or test data fail without partial writes.
3. Self family-validation fails; valid family validation saves both media and moves to `VAL_SUPERVISOR`.
4. Wrong-scope supervisor cannot review image or decide.
5. Decision follows state and mandatory-note rules.
6. Remeasure before rest expiry fails; after expiry it increments round; round limit enforced.
7. Manager edit appends history and requires reason.
8. Admin cancellation requires reason and only affects eligible records.
9. Archive retry/failure preserves media until verified success.
10. Full D1 restore reproduces users, master, check, measurement, validation, decision, log and media records.

## 4. Release gates

- All automated checks pass on the proposed commit.
- Critical auth, setup, privacy, archive, and recovery findings are resolved or formally accepted by the owner.
- Browser/API tests run on staging with synthetic data.
- Backup restore is demonstrated before schema or production changes.
- Production deployment has a separate approval and rollback plan.

Do not use production employee records as test fixtures.
