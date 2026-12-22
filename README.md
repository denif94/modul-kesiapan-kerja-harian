# Kesiapan Kerja Harian (KKH)

Private source snapshot for PT TPB's Kesiapan Kerja Harian (KKH) application, intended to run on Cloudflare Workers and D1.

## Repository status

- Source files were supplied separately and are byte-for-byte identical to the files in `KKH_claude.zip`.
- The live URL is `https://tpb.deotoh.workers.dev/`, but it could not be resolved from the current environment. This source has **not** been verified against the deployed version.
- This is a recovered source snapshot, not a complete reproducible deployment: there is no Wrangler configuration, dependency manifest, production D1 export, or original standalone `Index.src.html`.
- A sanitized Markdown installation guide and baseline checks are included. The supplied PDF is intentionally not committed because it contains personal account information.
- This repository is intended to be private. The application handles NIK and work-readiness/health-related records.

## Files

| File | Purpose |
|---|---|
| `worker.js` | Cloudflare Worker API and embedded application UI |
| `schema.sql` | D1 database schema and initial master values |
| `arsip-drive.gs` | Google Apps Script integration for archiving records and files to Drive |
| `docs/INSTALLATION.md` | Sanitized Cloudflare and Drive setup guide |
| `docs/REVIEW.md` | Initial source review and prioritized risks |
| `tests/test_schema.py` | Repeatability and core uniqueness checks for the initial D1 schema |

## Cloudflare configuration

The Worker expects:

- A D1 database binding named `DB`.
- Secrets named `TOKEN_SECRET`, `ARSIP_KEY`, and `SETUP_KEY`. Configure these in Cloudflare as secrets; do not commit real values.
- Apply `schema.sql` to the intended D1 database once before using the application. Avoid re-running schema changes in production without a reviewed migration.

Deploy the Worker using the Cloudflare Dashboard. This repository does not contain account-specific Worker, database, or environment configuration. See [`docs/INSTALLATION.md`](docs/INSTALLATION.md).

## Google Drive archive setup

`arsip-drive.gs` is a separate Google Apps Script project. Before running it:

1. Set `WORKER_URL` to the deployed Worker URL and configure `ARSIP_KEY` to match the Cloudflare secret.
2. Keep the real key out of this repository and out of shared logs or screenshots.
3. Run `cekKoneksi`, then `arsipkan`, and finally `pasangJadwal` after confirming the target Drive and spreadsheet permissions.

The checked-in values are placeholders. Review the archival behavior and retention policy before enabling its scheduled trigger.

## Validation

Run the available local checks:

```sh
node --check worker.js
node --check < arsip-drive.gs
python -m unittest discover -s tests -v
```

GitHub Actions runs these checks on pushes and pull requests.

## Privacy and change safety

- Keep this repository private and restrict access to authorized maintainers.
- Never commit real secrets, production database exports, NIKs, photos, signatures, or real employee records.
- The Google Drive archive is **not a complete D1 backup**: it does not export accounts, master data, or audit logs. Establish and test a separate database backup and restore process.
- Review [`docs/REVIEW.md`](docs/REVIEW.md) before deployment or production changes. The review identifies issues that should be addressed before relying on this application for workforce fitness decisions.
- Use a non-production D1 database for tests. Treat schema changes as migrations; do not assume re-running `schema.sql` updates an existing deployment.
