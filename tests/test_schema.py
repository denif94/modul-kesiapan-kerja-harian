import sqlite3
import unittest
from pathlib import Path


SCHEMA = Path(__file__).resolve().parents[1] / "schema.sql"


class InitialSchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.sql = SCHEMA.read_text(encoding="utf-8")
        self.db.executescript(self.sql)

    def tearDown(self):
        self.db.close()

    def test_initial_schema_is_idempotent(self):
        self.db.executescript(self.sql)
        tables = {
            row[0]
            for row in self.db.execute(
                "SELECT name FROM sqlite_master WHERE type='table'"
            )
        }
        self.assertTrue(
            {
                "users",
                "master",
                "pemeriksaan",
                "pengukuran",
                "validasi",
                "media",
                "keputusan",
                "log",
                "gagal",
                "tp",
            }.issubset(tables)
        )

    def test_default_master_values_exist(self):
        rows = set(self.db.execute("SELECT jenis, nama FROM master"))
        self.assertIn(("JOBSITE", "Jobsite 1"), rows)
        self.assertIn(("DEPARTEMEN", "Umum"), rows)

    def test_only_one_non_cancelled_check_per_employee_and_day(self):
        values = ("check-1", "2026-12-22", "worker-1", "IN_PROGRESS")
        self.db.execute(
            "INSERT INTO pemeriksaan(id,tanggal,nik,status) VALUES(?,?,?,?)",
            values,
        )
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(
                "INSERT INTO pemeriksaan(id,tanggal,nik,status) VALUES(?,?,?,?)",
                ("check-2", "2026-12-22", "worker-1", "VAL_KELUARGA"),
            )

    def test_cancelled_check_does_not_block_new_daily_check(self):
        self.db.executemany(
            "INSERT INTO pemeriksaan(id,tanggal,nik,status) VALUES(?,?,?,?)",
            [
                ("cancelled-1", "2026-12-22", "worker-1", "BATAL"),
                ("check-2", "2026-12-22", "worker-1", "VAL_KELUARGA"),
            ],
        )


if __name__ == "__main__":
    unittest.main()
