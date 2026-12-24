import tempfile
import unittest
from pathlib import Path
from examples.day09.safe_files import read_text, resolve_inside, write_text_atomically

class SafeFileTests(unittest.TestCase):
    def test_resolves_path_inside_root(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            self.assertEqual(resolve_inside(root, "data/input.txt"), root / "data" / "input.txt")
    def test_rejects_parent_traversal(self):
        with tempfile.TemporaryDirectory() as folder:
            with self.assertRaisesRegex(ValueError, "inside"):
                resolve_inside(Path(folder), "../outside.txt")
    def test_utf8_round_trip(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "nested" / "report.txt"
            write_text_atomically(path, "café\n東京\n")
            self.assertEqual(read_text(path), "café\n東京\n")
    def test_replaces_existing_file(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "report.txt"
            path.write_text("old", encoding="utf-8")
            write_text_atomically(path, "new")
            self.assertEqual(path.read_text(encoding="utf-8"), "new")

if __name__ == "__main__":
    unittest.main()
