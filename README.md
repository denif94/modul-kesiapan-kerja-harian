# Kesiapan Kerja Harian (KKH)

Repository privat untuk baseline dokumentasi dan source snapshot aplikasi Kesiapan Kerja Harian PT TPB. Struktur dokumentasi mengikuti kategori di [`app-development-roadmap`](https://github.com/denif94/app-development-roadmap), tetapi spesifikasi di sini mendeskripsikan aplikasi KKH yang sudah ada—bukan roadmap aplikasi operasional Phase 1.

## Status dan sumber baseline

- Source `worker.js`, `schema.sql`, dan `arsip-drive.gs` berasal dari file yang diberikan pemilik pada 22 Desember 2026. Ketiganya cocok byte-for-byte dengan source di arsip awal.
- Panduan PDF pemasangan digunakan sebagai sumber perilaku/setup; hanya panduan Markdown yang sudah disanitasi disimpan di repo. PDF asli berisi data akun pribadi dan tidak dipublikasikan di sini.
- URL live yang dilaporkan: `https://tpb.deotoh.workers.dev/`. URL tidak dapat diakses dari lingkungan saat penyiapan repository; kesesuaian source dengan deployment masih **belum diverifikasi**.
- Source berupa satu Worker dengan UI HTML embedded, D1, dan Google Apps Script untuk arsip Drive. Tidak ada source HTML terpisah, Wrangler config, atau pipeline deploy reproducible.
- **Jangan ubah kode aplikasi** saat hanya melengkapi dokumentasi. Perubahan deployment/fitur/security perlu review tersendiri, staging, backup, dan persetujuan pemilik.

## Peta dokumentasi

### Product baseline
- [Product Requirements](docs/product-baseline/PRODUCT-REQUIREMENTS.md)
- [Baseline and Gap Review](docs/reviews/BASELINE-AND-GAP-REVIEW.md)

### Architecture and data
- [Architecture Specification](docs/architecture/ARCHITECTURE-SPECIFICATION.md)
- [Data Dictionary](docs/data/DATA-DICTIONARY.md)

### Workflow and API
- [State, Workflow and Role Specification](docs/workflow/STATE-AND-ROLE-SPECIFICATION.md)
- [API Specification](docs/api/API-SPECIFICATION.md)

### Migration, testing and operation
- [Data Migration Plan](docs/migration/DATA-MIGRATION-PLAN.md)
- [Test Strategy](docs/testing/TEST-STRATEGY.md)
- [Deployment and Recovery](docs/operations/DEPLOYMENT-AND-RECOVERY.md)
- [Detailed Installation Guide](docs/INSTALLATION.md)

### Implementation
- [Implementation Plan](docs/implementation/IMPLEMENTATION-PLAN.md)

## Source files

| File | Purpose |
|---|---|
| `worker.js` | Cloudflare Worker API dan UI aplikasi |
| `schema.sql` | Initial schema D1 dan master default |
| `arsip-drive.gs` | Google Apps Script untuk menyalin rekaman/media ke Google Drive |

## Local checks

```sh
node --check worker.js
node --check < arsip-drive.gs
PYTHONDONTWRITEBYTECODE=1 python -m unittest discover -s tests -v
```

GitHub Actions menjalankan syntax checks dan tes skema. Tes ini **bukan** end-to-end/acceptance/security test.

## Data dan keamanan

Aplikasi memproses NIK, jawaban kesiapan/tidur/kesehatan, skor, nama validator keluarga, foto, tanda tangan, dan keputusan kerja. Jaga repository tetap **private**, gunakan synthetic data untuk pengembangan, dan jangan commit kredensial, data produksi, foto, tanda tangan, atau export D1.

Temuan dan gerbang sebelum deployment ada di [Baseline and Gap Review](docs/reviews/BASELINE-AND-GAP-REVIEW.md). Arsip Drive bukan backup penuh D1; jalankan backup database dan uji pemulihan secara terpisah.
