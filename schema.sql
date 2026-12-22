-- KESIAPAN KERJA HARIAN — skema database D1
-- Tempel SELURUH isi file ini ke tab "Console" database D1, lalu klik Execute (cukup SEKALI).

CREATE TABLE IF NOT EXISTS users (
  nik TEXT PRIMARY KEY, nama TEXT NOT NULL, role TEXT NOT NULL,
  pin_hash TEXT NOT NULL, salt TEXT NOT NULL, aktif INTEGER NOT NULL DEFAULT 1,
  jobsite TEXT NOT NULL DEFAULT '', departemen TEXT NOT NULL DEFAULT '', dibuat TEXT
);
CREATE TABLE IF NOT EXISTS master (
  jenis TEXT NOT NULL, nama TEXT NOT NULL, PRIMARY KEY (jenis, nama)
);
CREATE TABLE IF NOT EXISTS pemeriksaan (
  id TEXT PRIMARY KEY, tanggal TEXT NOT NULL, nik TEXT NOT NULL, nama TEXT, shift TEXT,
  jam_tidur TEXT, jam_bangun TEXT, durasi REAL, status TEXT NOT NULL, ronde INTEGER NOT NULL DEFAULT 1,
  keputusan_akhir TEXT NOT NULL DEFAULT '', dibuat TEXT, jobsite TEXT, departemen TEXT, tes TEXT,
  s_tidur INTEGER, s_fisik INTEGER, s_mental INTEGER, s_reaksi INTEGER, s_total INTEGER, saran TEXT,
  arsip INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS ix_pem_tanggal ON pemeriksaan (tanggal);
CREATE INDEX IF NOT EXISTS ix_pem_nik ON pemeriksaan (nik, tanggal);
CREATE INDEX IF NOT EXISTS ix_pem_arsip ON pemeriksaan (arsip, status);
-- satu isian aktif per karyawan per hari (isian yang dibatalkan tidak dihitung)
CREATE UNIQUE INDEX IF NOT EXISTS ux_pem_hari ON pemeriksaan (nik, tanggal) WHERE status != 'BATAL';
CREATE TABLE IF NOT EXISTS pengukuran (
  id TEXT PRIMARY KEY, id_pem TEXT NOT NULL, ronde INTEGER, jawaban TEXT, esai TEXT, skor INTEGER,
  kritis INTEGER, saran TEXT, diisi_oleh TEXT, waktu TEXT, tes_json TEXT, skor_json TEXT
);
CREATE INDEX IF NOT EXISTS ix_ukur_pem ON pengukuran (id_pem);
CREATE TABLE IF NOT EXISTS validasi (
  id_pem TEXT PRIMARY KEY, validator TEXT, hubungan TEXT, kesesuaian TEXT, catatan TEXT,
  waktu_foto TEXT, waktu_server TEXT, foto_hash TEXT, perangkat TEXT,
  foto_drive TEXT NOT NULL DEFAULT '', ttd_drive TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS ix_val_hash ON validasi (foto_hash);
CREATE TABLE IF NOT EXISTS media (
  id_pem TEXT NOT NULL, jenis TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (id_pem, jenis)
);
CREATE TABLE IF NOT EXISTS keputusan (
  id INTEGER PRIMARY KEY AUTOINCREMENT, id_pem TEXT NOT NULL, ronde INTEGER, keputusan TEXT, catatan TEXT,
  oleh_nik TEXT, oleh_nama TEXT, waktu TEXT, istirahat_sampai TEXT, jenis TEXT
);
CREATE INDEX IF NOT EXISTS ix_kp_pem ON keputusan (id_pem);
CREATE TABLE IF NOT EXISTS log (
  id INTEGER PRIMARY KEY AUTOINCREMENT, waktu TEXT, nik TEXT, aksi TEXT, detail TEXT
);
CREATE TABLE IF NOT EXISTS gagal (nik TEXT PRIMARY KEY, n INTEGER, sampai INTEGER);
CREATE TABLE IF NOT EXISTS tp (nik TEXT PRIMARY KEY, t TEXT, seed INTEGER, exp INTEGER);

INSERT OR IGNORE INTO master (jenis, nama) VALUES ('JOBSITE', 'Jobsite 1');
INSERT OR IGNORE INTO master (jenis, nama) VALUES ('DEPARTEMEN', 'Umum');
