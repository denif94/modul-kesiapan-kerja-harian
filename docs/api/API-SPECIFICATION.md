# API Specification — Kesiapan Kerja Harian

| Metadata | Value |
|---|---|
| Document ID | KKH-API-001 |
| Version | 0.1 |
| Status | Reverse-documented from supplied Worker; not a versioned external contract |
| Transport | HTTPS JSON |

## 1. General contract

The Worker exposes one JSON action endpoint:

```http
POST /api
Content-Type: application/json
Authorization: Bearer <token>   # required except public actions
```

Request shape:

```json
{"act":"actionName","p":{}}
```

`p` is optional and defaults to an empty object. Success is returned as JSON with `r`; write actions may return refreshed `list`/`tp`. Login returns token and bootstrap data. Errors use `{"err":"..."}` and current code generally returns status 400 for application errors, 401 for invalid `/arsip` key, 404 for unknown action, and 405 for unsupported method on `/api`. This is the current implementation, not a guarantee of stable versioning.

Unknown routes return the HTML application. API is POST-only; there is no explicit CORS handling or version prefix.

## 2. Actions

### Public actions (no bearer token)

| Action | Purpose | Important payload / result |
|---|---|---|
| `status` | Check whether setup is shown | Returns `setup` boolean based on existence of active `ADMIN` |
| `setup` | Create/reactivate initial Admin | `p.kunci`, six-digit `p.pin`; returns result |
| `login` | Authenticate and load initial app data | `p.nik`, `p.pin`; returns token and `boot` payload |

### Authenticated reads / utilities

| Action | Access / purpose |
|---|---|
| `boot` | App state, current user's list, master values, test and dashboard data as applicable |
| `me` | Current user identity/scope |
| `time` | Current app-local timestamp |
| `master` | Jobsite and department values |
| `tp` | Current reaction test type/seed/expiry state for user |
| `list` | Checks, measurements, validation summaries and decisions within role/date rules |
| `dash` | Supervisor-or-higher dashboard, date and optional jobsite/department filters |
| `img` | Owner media or in-scope supervisor media for a check |
| `users` | Manager-or-higher user list, scoped for Manager |

### Authenticated writes / administration

| Action | Access / purpose | Key payload |
|---|---|---|
| `submit` | Employee creates today's check and first measurement | `t1`, `t2`, `shift`, `tes`, `seed`, `ans`, optional `essay` |
| `validateFamily` | Owner sends family validation and media | `id`, `validator`, `hubungan`, `kesesuaian`, `catatan`, `foto`, `ttd`, `fotoWaktu`, optional `ua` |
| `decide` | Supervisor records decision | `id`, `keputusan`, optional/conditionally required `catatan` |
| `editDecision` | Manager-or-higher changes an existing decision | `id`, `keputusan`, required `catatan` |
| `remeasure` | Owner or permitted supervisor submits a new round after rest | `id`, `tes`, `seed`, `ans`, optional `essay` |
| `pin` | Authenticated user changes own PIN | `old`, new six-digit `pin` |
| `batal` | Admin cancels unfinished check | `id`, required `alasan` |
| `userSave` | Manager/Admin creates or updates accounts | `nik`, `nama`, `role`, scope `jobsite`/`departemen`, optional `pin`, active value |
| `masterSave` | Manager/Admin adds jobsite or department | `jenis`, `nama` |

Exact payload validation and returned fields are defined by the supplied Worker code; this document summarizes them to make the current contract discoverable. Keep server-side validation authoritative.

## 3. Authentication and authorization

- Token is HMAC-signed from user NIK and expiry; current lifetime is 12 hours.
- Authenticated requests send token in `Authorization: Bearer`.
- User must still be active in D1.
- Role rank and jobsite/department scope are checked inside the action handlers.
- Public actions are `status`, `setup`, and `login`.
- `/arsip` is not part of `/api`; it requires a POST and matching `X-Arsip-Key`.

## 4. Archive protocol

### `POST /arsip` with `X-Arsip-Key`

| `act` | Behavior |
|---|---|
| `pending` | Returns up to 12 prior-date checks with status `SELESAI`/`BATAL`, `arsip=0`, measurements, validation, decisions, photo and signature data |
| `done` | Accepts up to 50 `items`; stores Drive photo/signature identifiers/links, marks checks archived, deletes old archived media after retention, and removes expired login/test state |

Apps Script calls `pending`, stores files and spreadsheet rows, then calls `done`. This protocol has no per-file verification proof or distributed transaction. Do not treat successful HTTP response as a complete backup.

## 5. Error and input considerations

- Application validation errors are currently represented as HTTP 400 with a localized message.
- Invalid/expired tokens, missing/inactive user, and failed permission checks are raised through the same general application error handling in many cases.
- JSON parse failure is reported as invalid request for `/api`; `/arsip` parse failure defaults body to `{}`.
- No explicit API schema, request ID, idempotency key, pagination contract, rate-limit contract, or compatibility version is supplied.
- The Worker returns generic 500 response to unexpected errors and logs details to Worker console.

## 6. Compatibility boundary

This is a private internal API between the bundled UI, Worker, and Apps Script. Treat changes to action names, request properties, state values, or response structure as breaking changes. Before modifying, add contract tests for the UI and Apps Script callers.
