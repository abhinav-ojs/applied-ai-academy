import csv
import json
import tempfile
import unittest
from pathlib import Path
from examples.day10.data_exchange import load_csv, load_json, save_csv, save_json, validate_record

class ExchangeTests(unittest.TestCase):
    def setUp(self):
        self.record = {"image_id":" img-1 ", "label":" CAR ", "confidence":0.9}
    def test_normalizes_record(self):
        self.assertEqual(validate_record(self.record), {"image_id":"img-1","label":"car","confidence":0.9})
    def test_rejects_missing_field(self):
        with self.assertRaisesRegex(ValueError, "missing fields"):
            validate_record({"image_id":"x"})
    def test_rejects_invalid_confidence(self):
        for value in (-0.1, 1.1, "high"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_record({**self.record, "confidence":value})
    def test_json_round_trip(self):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/"records.json"
            save_json([validate_record(self.record)], path)
            self.assertEqual(load_json(path)[0]["label"], "car")
    def test_csv_round_trip(self):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/"records.csv"
            save_csv([validate_record(self.record)], path)
            loaded=load_csv(path)
            self.assertEqual(loaded[0]["image_id"], "img-1")
            self.assertEqual(loaded[0]["confidence"], 0.9)
    def test_json_root_must_be_array(self):
        with tempfile.TemporaryDirectory() as folder:
            path=Path(folder)/"bad.json"
            path.write_text(json.dumps({"image_id":"x"}), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "array"):
                load_json(path)

if __name__ == "__main__":
    unittest.main()
