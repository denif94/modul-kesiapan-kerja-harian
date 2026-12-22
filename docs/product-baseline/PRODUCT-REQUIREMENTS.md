# Product Requirements — Kesiapan Kerja Harian

| Metadata | Value |
|---|---|
| Document ID | KKH-PRD-001 |
| Version | 0.1 |
| Status | Recovered baseline from supplied Worker v4 and setup guide; owner review required |
| Product | Kesiapan Kerja Harian (KKH), PT TPB |
| Source date | 22 Dec 2026 |
| Scope | Existing deployed/provided application behavior; not a new product approval |

## 1. Purpose and source precedence

This document records behavior visible in the supplied `worker.js`, `schema.sql`, and installation guide. It is not evidence that the checked-in source is identical to production. If a guide statement conflicts with code behavior, record both and verify against the deployed application before changing either.

The code is the implementation reference for current server-side rules. The setup guide is an operational description, not a substitute for authorization, privacy, safety, or clinical policy approval. No code change is authorized by this document.

## 2. Problem and product intent

KKH collects a daily self-reported readiness check before work, obtains a family/relative validation, and lets a supervisor record a follow-up decision. Managers may revise supervisor decisions. Supervisors and managers can view scoped operational dashboards. The app is designed for mobile use and supports capturing a camera photo and a drawn signature for family validation.

The application provides a screening/workflow aid. The source does not establish that its automated scoring is medically validated or that a result is a substitute for qualified fitness-for-duty assessment.

## 3. Users and roles

The implementation defines four role codes:

| Role | Scope and capabilities in supplied code |
|---|---|
| `KARYAWAN` | Own daily submission, own history, request family validation, change own PIN, and remeasure after an eligible rest interval. |
| `SUPERVISOR` | Employee functions plus dashboard, scoped check review, family-validation review, decision recording, and user administration limited to in-scope Karyawan/Supervisor accounts. |
| `MANAGER` | Supervisor-level functions with broad/selected jobsite and department scope; may manage Karyawan/Supervisor accounts in scope and edit recorded decisions. |
| `ADMIN` | Global scope; full user/master administration, cancellation, and setup/recovery behavior. |

The guide describes similar intended responsibilities. In code, actual access is enforced by role rank and jobsite/department scope. A user cannot validate their own check. Do not interpret that rule as an independently verified family-validator identity.

## 4. In-scope workflows

### 4.1 Daily check

1. Employee starts a check for the current application date and chooses `Pagi`, `Siang`, or `Malam`.
2. Employee records sleep and wake times, a selected server-provided reaction test, and answers about sleep quality/drowsiness, physical symptoms/fatigue, alcohol/sedating medication, focus, thought burden, and emotion.
3. If prompted by the scoring rules, employee must provide a short note.
4. The check and first measurement are stored; one non-cancelled check per employee per date is enforced by a partial unique index.

The server chooses one of five test types (`math`, `stroop`, `pick`, `dot`, `rt`), issues a seed/expiry, and validates submitted results. The scoring implementation produces category scores, total score, critical indicators, and one of `SIAP`, `ISTIRAHAT_1`, `ISTIRAHAT_2`, or `TIDAK`. Thresholds and safety suitability require owner/domain review; this PRD does not certify them.

### 4.2 Family validation

The employee records validator name, relationship (`Istri/Suami`, `Keluarga`, or `Kerabat`), agreement (`Sesuai`, `Sebagian sesuai`, or `Tidak sesuai`), optional note, camera-captured JPEG, drawn PNG signature, and capture time. The server rejects self-validation, enforces format/size limits and a 15-minute timestamp window, hashes the photo to reject reuse, and moves the check to supervisor review.

### 4.3 Supervisor decision and remeasurement

- A Supervisor with matching effective jobsite/department may inspect the record and family validation, then choose a decision.
- A decision that is more permissive than the automatic recommendation, or `SIAP` despite family disagreement, requires a reason.
- Rest decisions are time-bounded; remeasurement is blocked until the rest time expires.
- At most three measurement rounds are allowed. After the maximum round, only `SIAP` or `TIDAK` is accepted.
- A Manager may edit an existing decision with a mandatory reason. The previous decision remains in history.
- An Admin may cancel an unfinished check with a reason; completed/cancelled checks cannot be cancelled again.

### 4.4 Administration and dashboard

Manager/Admin can manage jobsite and department lookup values. Manager can manage scoped employee/supervisor accounts. Admin has global scope and can manage higher-level accounts. Supervisor dashboards summarize daily counts, outstanding checks, groups, seven-day trends, averages, repeated patterns, and checks awaiting supervisor action.

## 5. Business rules currently implemented

- Application timezone is a fixed `UTC_OFFSET` in source, default `8` (WITA); the guide says use `7` for WIB and `9` for WIT. It is not a named timezone with automatic daylight-saving behavior.
- Sleep interval must be 30 minutes to 16 hours.
- Daily check is limited to one non-cancelled record per employee/date.
- Jobsite and department scope are both considered by supervisor/manager record guards.
- Employees must have specific jobsite and department values; supervisors must have a specific jobsite; Manager/Admin scope may be `*` according to rules in `userSave`.
- Current source stores the login token in browser `localStorage`; this is not offline workflow support.
- Family media is held in D1, then expected to be copied to Drive; app retrieval depends on the D1 media still existing.

## 6. Out of scope / not evidenced

The supplied project does not define or verify: HRIS integration, payroll, medical diagnosis, offline use, formal safety/medical approval, consent/legal basis, record access requests, production-grade disaster recovery, or a tested multi-environment deployment pipeline.

## 7. Non-functional constraints

- Existing installation guide targets Cloudflare Worker + D1 and Google Apps Script/Drive, with no paid services assumed by the guide.
- Worker currently bundles UI and API into one file.
- Primary app data includes sensitive employee and family-validator data; privacy, access, retention, and breach-handling policy must be approved.
- UI strings are Indonesian. Application date and time use a fixed offset setting.

## 8. Open decisions before relying on the product

1. Confirm production source and role/scope behavior against the live deployment.
2. Approve scoring, thresholds, interpretation, decision language, and escalation with qualified operational/health stakeholders.
3. Define lawful purpose, employee notice, family-validator handling, access, retention, deletion, and data-subject request procedures.
4. Confirm what constitutes sufficient family validation and whether the app can establish identity or consent (the source does not).
5. Decide whether fixed UTC offset is acceptable and confirm the authoritative time zone.
6. Approve account lifecycle, PIN policy, setup recovery, and session revocation.
7. Define service availability, backup RPO/RTO, archive completeness, and business continuity.

## 9. Acceptance baseline

Before any code change is considered production-ready, verify with synthetic data:

- Employee can submit a valid daily check and cannot submit a second active check for the same day.
- Invalid time, shift, test token/seed, or questionnaire input is rejected.
- Self-validation and invalid/stale/oversized photo/signature inputs are rejected.
- Out-of-scope supervisor/manager access and self-review are blocked.
- Rest interval and maximum remeasurement rounds are enforced.
- Decision changes retain history and require a reason.
- Archive transfer and independent D1 backup/restore are verified separately.
