"""Unit tests for the Day 6 annotation function pipeline."""
import unittest
from functions_pipeline import (
    ALLOWED_LABELS, build_report, normalize_text, process_record,
    score_record, validate_confidence, validate_label,
)

class NormalizeTests(unittest.TestCase):
    def test_collapses_whitespace_and_casefolds(self):
        self.assertEqual(normalize_text("  BIG   Car  "), "big car")
    def test_rejects_non_string(self):
        with self.assertRaises(TypeError):
            normalize_text(None)

class ValidationTests(unittest.TestCase):
    def test_allowed_label(self):
        self.assertIsNone(validate_label("car", ALLOWED_LABELS))
    def test_empty_and_unknown_labels(self):
        for label in ("", "truck"):
            with self.subTest(label=label), self.assertRaises(ValueError):
                validate_label(label)
    def test_confidence_boundaries(self):
        validate_confidence(0)
        validate_confidence(1.0)
    def test_confidence_rejects_out_of_range(self):
        for value in (-0.01, 1.01):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate_confidence(value)
    def test_confidence_rejects_bool_and_string(self):
        for value in (True, "0.9"):
            with self.subTest(value=value), self.assertRaises(TypeError):
                validate_confidence(value)

class PipelineTests(unittest.TestCase):
    def setUp(self):
        self.record = {"image_id": " IMG-001 ", "label": " Car ", "annotator": " Asha ", "confidence": 0.96}
    def test_processes_and_scores_record(self):
        result = process_record(self.record)
        self.assertEqual(result["image_id"], "img-001")
        self.assertEqual(result["label"], "car")
        self.assertEqual(result["annotator"], "asha")
        self.assertEqual(result["quality_score"], 96.0)
    def test_does_not_mutate_original(self):
        original = self.record.copy()
        process_record(self.record)
        self.assertEqual(self.record, original)
    def test_missing_fields(self):
        with self.assertRaisesRegex(ValueError, "missing required fields"):
            process_record({"image_id": "img-1"})
    def test_score_checks_confidence(self):
        with self.assertRaises(ValueError):
            score_record({"confidence": 2})
    def test_batch_separates_accepted_and_rejected(self):
        records = [
            self.record,
            {"image_id": "img-2", "label": "person", "annotator": "Ravi", "confidence": 0.9},
            {"image_id": "img-3", "label": "truck", "annotator": "Mina", "confidence": 0.8},
        ]
        report = build_report(records)
        self.assertEqual((report["total"], report["accepted_count"], report["rejected_count"]), (3, 2, 1))
        self.assertEqual(report["label_counts"], {"car": 1, "person": 1})
        self.assertIn("unsupported label", report["rejected"][0]["reason"])

if __name__ == "__main__":
    unittest.main()
