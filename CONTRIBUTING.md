# Contributing

This repository is a recovered snapshot of an application that is already deployed. Do not assume the checked-in source matches production until it has been compared with the Cloudflare deployment.

## Before a change

- Keep the repository private. Do not add production records, NIKs, photos, signatures, or credentials.
- Make a separate D1 database and test data available before testing changes.
- Read `docs/REVIEW.md`; do not lower the PIN hashing work factor to work around CPU limits without a reviewed security decision.
- Preserve existing data and take a verified backup before any production schema or archival change.
- Keep changes small and document any behavior or schema change.

## Local checks

```sh
node --check worker.js
node --check < arsip-drive.gs
python -m unittest discover -s tests -v
```

All checks should pass before opening a pull request. Production deployment remains a separate, manually approved operation.
