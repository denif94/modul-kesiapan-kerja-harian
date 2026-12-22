/**
 * ARSIP KE GOOGLE DRIVE — Google Apps Script
 * Memindahkan foto, tanda tangan, dan rekap isian dari database Cloudflare (D1) ke 1 folder Google Drive Anda.
 * Dijalankan otomatis tiap malam (lihat pasangJadwal). Hanya isian yang SUDAH SELESAI/BATAL dan berasal dari hari sebelumnya.
 *
 * ISI DUA BARIS DI BAWAH, lalu jalankan: 1) cekKoneksi  2) arsipkan  3) pasangJadwal
 */
const WORKER_URL = 'https://GANTI-DENGAN-ALAMAT-WORKER.workers.dev';  // alamat Worker Anda, tanpa "/" di akhir
const ARSIP_KEY = 'GANTI-DENGAN-NILAI-ARSIP_KEY';                    // sama persis dengan secret ARSIP_KEY di Cloudflare

const NAMA_FOLDER = 'Kesiapan Kerja Harian';   // folder utama di Drive (semua file ada di dalamnya)
const NAMA_REKAP = 'Rekap Kesiapan Kerja';     // spreadsheet rekap (di dalam folder utama)
const KOLOM = ['Tanggal', 'NIK', 'Nama', 'Jobsite', 'Departemen', 'Shift', 'Mulai tidur', 'Bangun', 'Durasi tidur (jam)', 'Skor tidur', 'Skor fisik', 'Skor mental', 'Skor reaksi', 'Skor total', 'Saran otomatis', 'Keputusan akhir', 'Riwayat keputusan', 'Validator', 'Hubungan', 'Kesesuaian', 'Catatan validator', 'Foto (Drive)', 'Tanda tangan (Drive)', 'ID'];
const KOL_FOTO = 22, KOL_TTD = 23, KOL_ID = 24;   // nomor kolom (mulai dari 1)

function panggil_(body) {
  const r = UrlFetchApp.fetch(WORKER_URL + '/arsip', {
    method: 'post', contentType: 'application/json', headers: { 'X-Arsip-Key': ARSIP_KEY },
    payload: JSON.stringify(body), muteHttpExceptions: true
  });
  const kode = r.getResponseCode(), teks = r.getContentText();
  if (kode != 200) throw new Error('Worker menjawab ' + kode + ': ' + teks.slice(0, 200));
  return JSON.parse(teks).r;
}

function folderUtama_() {
  const it = DriveApp.getFoldersByName(NAMA_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(NAMA_FOLDER);
}

function subFolder_(root, nama, cache) {
  if (cache[nama]) return cache[nama];
  const it = root.getFoldersByName(nama);
  return cache[nama] = it.hasNext() ? it.next() : root.createFolder(nama);
}

function lembarRekap_(root) {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('REKAP_ID'), ss;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create(NAMA_REKAP);
    DriveApp.getFileById(ss.getId()).moveTo(root);
    props.setProperty('REKAP_ID', ss.getId());
  }
  let sh = ss.getSheetByName('Rekap');
  if (!sh) {
    sh = ss.getSheets()[0].setName('Rekap');
    [1, 2, KOL_ID].forEach(function (k) { sh.getRange(1, k, sh.getMaxRows(), 1).setNumberFormat('@'); });   // tanggal, NIK, ID tetap teks
    sh.getRange(1, 1, 1, KOLOM.length).setValues([KOLOM]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function simpanFile_(dir, dataUrl, nama) {
  if (!dataUrl) return null;
  const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!m) return null;
  return dir.createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], nama));
}

function baris_(c, fl, tl) {
  const v = c.validasi || {};
  const kp = (c.keputusan || []).map(function (k) { return (k.jenis == 'EDIT' ? '[diubah] ' : '') + 'ke-' + k.ronde + ': ' + k.keputusan + ' oleh ' + k.oleh_nama + (k.catatan ? ' — ' + k.catatan : ''); }).join(' | ');
  return [c.tanggal, c.nik, c.nama, c.jobsite, c.departemen, c.shift, c.jam_tidur, c.jam_bangun, c.durasi, c.s_tidur, c.s_fisik, c.s_mental, c.s_reaksi, c.s_total, c.saran,
    c.status == 'BATAL' ? 'BATAL' : c.keputusan_akhir, kp, v.validator || '', v.hubungan || '', v.kesesuaian || '', v.catatan || '', fl, tl, c.id];
}

// Menulis (atau memperbarui, bila isian diubah manager setelah diarsipkan) satu baris rekap
function tulisBaris_(sh, c, fl, tl) {
  const last = sh.getLastRow();
  let r = 0;
  if (last > 1) {
    const f = sh.getRange(2, KOL_ID, last - 1, 1).createTextFinder(c.id).matchEntireCell(true).findNext();
    if (f) r = f.getRow();
  }
  if (r) {   // pertahankan tautan lama bila foto sudah tidak ada di database
    const lama = sh.getRange(r, KOL_FOTO, 1, 2).getValues()[0];
    fl = fl || lama[0]; tl = tl || lama[1];
  } else { r = last + 1; }
  sh.getRange(r, 1, 1, KOLOM.length).setValues([baris_(c, fl, tl)]);
}

function arsipkan() {
  const mulai = Date.now(), root = folderUtama_(), sh = lembarRekap_(root), cache = {};
  let total = 0;
  while (Date.now() - mulai < 240000) {   // maksimum 4 menit per jalan
    const daftar = panggil_({ act: 'pending' });
    if (!daftar.length) break;
    const selesai = [];
    daftar.forEach(function (c) {
      try {
        const dir = subFolder_(root, c.tanggal.slice(0, 7), cache), dasar = c.tanggal + '_' + c.nik + '_' + c.id;
        const f = simpanFile_(dir, c.foto, dasar + '_foto.jpg'), t = simpanFile_(dir, c.ttd, dasar + '_ttd.png');
        tulisBaris_(sh, c, f ? f.getUrl() : '', t ? t.getUrl() : '');
        selesai.push({ id: c.id, foto_drive: f ? f.getId() : '', ttd_drive: t ? t.getId() : '' });
      } catch (e) { Logger.log('Gagal mengarsipkan ' + c.id + ': ' + e.message); }
    });
    if (!selesai.length) break;   // hindari pengulangan tanpa akhir bila semua gagal
    panggil_({ act: 'done', items: selesai });
    total += selesai.length;
  }
  Logger.log('Selesai. Diarsipkan: ' + total + ' isian. Folder: ' + root.getUrl());
}

// Uji sambungan ke Worker (tidak menulis apa pun)
function cekKoneksi() {
  const daftar = panggil_({ act: 'pending' });
  Logger.log('Sambungan OK. Isian menunggu diarsipkan: ' + daftar.length + (daftar.length >= 12 ? ' atau lebih' : ''));
}

// Jalankan SEKALI: arsip otomatis setiap malam sekitar pukul 01.00 (zona waktu proyek ini)
function pasangJadwal() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() == 'arsipkan') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('arsipkan').timeBased().everyDays(1).atHour(1).create();
  Logger.log('Jadwal harian terpasang (sekitar 01.00).');
}
