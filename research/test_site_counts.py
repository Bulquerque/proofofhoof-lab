"""Run with python research/test_site_counts.py. Synthetic records only."""
from pathlib import Path
import sqlite3
import unittest


class SiteCounts(unittest.TestCase):
    def test_snapshot(self):
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("""CREATE TABLE observations (
            as_of TEXT NOT NULL, site_id TEXT, active INTEGER CHECK(active IN (0,1))
        )""")
        sql = Path(__file__).with_name("site-counts.sql").read_text()
        day = "2026-01-01"
        self.assertEqual(db.execute(sql, {"as_of": day}).fetchone(), (0,) * 6)
        db.executemany("INSERT INTO observations VALUES (?, ?, ?)", [
            (day, "A", 1), (day, " A ", 1), (day, "A", None),
            (day, "B", 0), (day, "C", 1), (day, "C", 0),
            (day, "D", None), (day, None, 1), (day, " ", 1),
            ("2025-01-01", "A", 0),
        ])
        self.assertEqual(db.execute(sql, {"as_of": day}).fetchone(),
                         (4, 1, 1, 1, 1, 2))


if __name__ == "__main__":
    unittest.main()
