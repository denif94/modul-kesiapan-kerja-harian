# State, Workflow and Role Specification

| Metadata | Value |
|---|---|
| Document ID | KKH-WF-001 |
| Version | 0.1 |
| Status | Current source behavior; production equivalence unverified |

## 1. Check lifecycle

Statuses used by the supplied code:

| Status | Meaning |
|---|---|
| `VAL_KELUARGA` | Initial check submitted; awaiting employee's family-validation submission |
| `VAL_SUPERVISOR` | Family validation submitted or a remeasurement completed; awaiting supervisor decision |
| `ISTIRAHAT` | Supervisor decision imposes a time-bound rest period |
| `SELESAI` | Final decision recorded (`SIAP` or `TIDAK`) |
| `BATAL` | Unfinished check cancelled by Admin |

### Normal path

```text
Daily check + first measurement
        -> VAL_KELUARGA
        -> family/relative validation + photo/signature
        -> VAL_SUPERVISOR
        -> supervisor decision
             -> SELESAI (SIAP or TIDAK)
             -> ISTIRAHAT (ISTIRAHAT_1 or ISTIRAHAT_2)
                    -> rest expiry + remeasurement
                    -> VAL_SUPERVISOR
```

There are at most three rounds. Remeasurement omits the original sleep-quality and alcohol/sedating-medication questions according to the scoring call. A new measurement changes the round and current status to `VAL_SUPERVISOR`.

## 2. Decision rules

Decision codes are `SIAP`, `ISTIRAHAT_1`, `ISTIRAHAT_2`, and `TIDAK`. The source maps the two rest choices to one and two hours. At round three, rest choices are disallowed.

The source computes sleep, physical, mental, and reaction scores; applies weighted total/threshold rules and critical flags; and returns an automatic recommendation. A reason is required in specific cases when a Supervisor chooses a more permissive outcome than the recommendation or when family validation is `Tidak sesuai` and the decision is `SIAP`. This is implementation behavior, not an approved clinical assessment protocol.

Managers may edit a decision only when the check is `SELESAI` or `ISTIRAHAT`, with a reason. The new decision is appended to `keputusan`; old entries are retained. The check's `arsip` flag is reset on edit.

## 3. Role and scope enforcement

- `KARYAWAN`: self-service check, family-validation request, history, remeasurement when allowed, and own PIN change.
- `SUPERVISOR`: employee rights plus dashboard/review/decision within both assigned jobsite and department. May manage only Karyawan/Supervisor accounts in scope.
- `MANAGER`: Supervisor-level access and decision editing; can manage Karyawan/Supervisor accounts in scope. User can have `*` scope where allowed by account rules.
- `ADMIN`: global scope, full user/master administration, cancellation, and setup.
- A validator cannot be the employee themself. Supervisor/Manager review is also blocked for a check where `c.nik == me.nik`.
- Admin cancellation requires an explanation and is limited to records not already `SELESAI` or `BATAL`.

Role assignment and scope derive from `users.role`, `users.jobsite`, and `users.departemen`. In-scope logic requires equality in each dimension unless the viewer has `*`.

## 4. Daily check and test constraints

- One active (not cancelled) check per NIK and application-local date.
- Shift must be `Pagi`, `Siang`, or `Malam`.
- Sleep/wake times must be valid `HH:MM`; calculated duration must be from 0.5 to 16 hours.
- Server selects one of five reaction-test types, with a two-hour state expiry.
- The client sends answers and test outcomes; server validates expected ranges and seed/test match.
- Required notes apply when the score rules indicate essay explanation is necessary.

## 5. Family validation and media

- Relationships: `Istri/Suami`, `Keluarga`, `Kerabat`.
- Agreement: `Sesuai`, `Sebagian sesuai`, `Tidak sesuai`.
- Photo must be JPEG data URL; signature must be PNG data URL.
- Photo and signature each have source-level maximum encoded lengths; photo capture timestamp must be within 15 minutes.
- Photo digest is checked against prior validation hashes.
- Source UI uses camera capture, but server cannot prove the image was physically taken by a camera or verify the validator's identity.
- Media is available via authorized `img` action while present in D1. After archival cleanup, the action reports that it has moved to Drive.

## 6. Archive states

There is no dedicated archive state machine. `pemeriksaan.arsip` starts at 0; `/arsip` lists older `SELESAI`/`BATAL` rows with `arsip=0`; Apps Script writes Drive/Sheets output and calls `done`; Worker then marks rows archived and deletes media older than the retention threshold. Partial failures and retries need explicit tests.

## 7. Not implemented

The code is online-first; no offline local queue or synchronization/conflict protocol is present. There are no explicit draft states, event history for all transitions, soft-delete, or separate formal audit service.
