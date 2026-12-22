# Data Dictionary — Kesiapan Kerja Harian

| Metadata | Value |
|---|---|
| Document ID | KKH-DATA-001 |
| Version | 0.1 |
| Status | Describes supplied `schema.sql`; physical production schema unverified |
| Primary source | `schema.sql` |

## 1. Conventions and integrity

The initial schema uses SQLite-compatible D1 tables and text date/time values. It includes primary keys and indexes, but does **not** declare foreign keys between checks and their child records. Application code currently enforces most relationships and state rules.

The initial setup script can be re-run without creating duplicate tables/indexes or default master values. `CREATE IF NOT EXISTS` does not evolve an existing table; schema evolution requires a separately reviewed migration.

## 2. Tables

### `users`

| Column | Meaning / constraints |
|---|---|
| `nik` | Primary key; user identifier (code validates 2–20 alphanumeric/period/underscore/hyphen characters for managed accounts) |
| `nama` | Display name, required |
| `role` | `KARYAWAN`, `SUPERVISOR`, `MANAGER`, or `ADMIN` in current code |
| `pin_hash`, `salt` | PIN verifier and per-user salt |
| `aktif` | Integer active flag, default 1 |
| `jobsite`, `departemen` | Scope values; `*` denotes broad scope for privileged roles |
| `dibuat` | Creation timestamp text |

### `master`

Composite primary key `(jenis, nama)`. `jenis` is `JOBSITE` or `DEPARTEMEN`; initial rows are `Jobsite 1` and `Umum`. Application code checks case-insensitive duplicates for new values.

### `pemeriksaan`

One daily check. Columns include `id` primary key; `tanggal`; employee `nik`, `nama`; `shift`; `jam_tidur`, `jam_bangun`, `durasi`; `status`; current `ronde`; `keputusan_akhir`; `dibuat`; scope snapshot `jobsite`, `departemen`; reaction `tes`; category and total scores `s_tidur`, `s_fisik`, `s_mental`, `s_reaksi`, `s_total`; `saran`; and archive flag `arsip`.

Partial unique index `ux_pem_hari` enforces one record per employee/date while `status != 'BATAL'`.

### `pengukuran`

Measurement rounds, keyed by `id`; includes `id_pem`, `ronde`, JSON text `jawaban`, `esai`, `skor`, `kritis`, `saran`, `diisi_oleh`, `waktu`, `tes_json`, and `skor_json`. Index on `id_pem`.

### `validasi`

Family-validation metadata keyed by `id_pem`: `validator`, `hubungan`, `kesesuaian`, `catatan`, `waktu_foto`, server time, photo hash, device/user-agent label, and Drive photo/signature IDs/links.

### `media`

Base64 media keyed by `(id_pem, jenis)`, usually `foto` and `ttd`. JPEG photo and PNG signature payloads are currently stored in D1 until archival cleanup.

### `keputusan`

Decision history with auto-increment `id`, check id, measurement `ronde`, decision, note, decision-maker NIK/name, time, `istirahat_sampai`, and `jenis` (`KEPUTUSAN` or `EDIT`). Index on check id.

### `log`

Auto-increment operational log rows: time, actor NIK, action, detail. Current code writes selected admin actions, lockout events, and cancellation details; it is not a complete immutable audit log of every read/write.

### `gagal`

Login failure tracking keyed by NIK with count `n` and lock expiry `sampai`.

### `tp`

Reaction-test state keyed by NIK with selected test `t`, random `seed`, and expiry `exp`.

## 3. Relationships and derived behavior

Logical relationships by application convention:

```text
users.nik 1 --- * pemeriksaan.nik
pemeriksaan.id 1 --- * pengukuran.id_pem
pemeriksaan.id 1 --- 0..1 validasi.id_pem
pemeriksaan.id 1 --- * keputusan.id_pem
pemeriksaan.id 1 --- * media.id_pem
```

These are not all database-enforced foreign keys. `pemeriksaan.status`, `ronde`, and `arsip` determine workflow and archive behavior; `validasi.foto_drive` and `ttd_drive` point to archive objects/links. The supervisor dashboard is computed from checks, active Karyawan, date, and scope.

## 4. Sensitive data classification

Treat NIK, name, jobsite/department, sleep time/duration, questionnaire answers, reaction test results, scores, notes, family validator details, photo, signature, device/user-agent, decisions, and Drive links as confidential personal data. Do not use production values in tests or public artifacts.

## 5. Current integrity gaps

- No FK constraints, state `CHECK`s, or explicit timestamp type/format constraints in initial SQL.
- `nik` relationships are not declared; users may be changed/deactivated while historical rows remain.
- JSON fields have no schema-level validation.
- `media.data` can hold large base64 strings in the database.
- Review before introducing FK cascades or cleanup: records and audit history may need retention.
