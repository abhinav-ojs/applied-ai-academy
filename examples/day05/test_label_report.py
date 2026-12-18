import unittest

from label_report import build_report


class BuildReportTests(unittest.TestCase):
    def setUp(self):
        self.records = [
            {"id": "A01", "label": "cat", "status": "approved"},
            {"id": "A02", "label": "dog", "status": "pending"},
            {"id": "A03", "label": "cat", "status": "approved"},
        ]

    def test_counts_repeated_labels(self):
        report = build_report(self.records)
        self.assertEqual(report["counts_by_label"], {"cat": 2, "dog": 1})

    def test_preserves_total_record_count(self):
        report = build_report(self.records)
        self.assertEqual(report["total_records"], 3)

    def test_returns_sorted_unique_labels(self):
        report = build_report(self.records)
        self.assertEqual(report["labels"], ["cat", "dog"])
        self.assertEqual(report["unique_label_count"], 2)

    def test_empty_input_is_valid(self):
        report = build_report([])
        self.assertEqual(report["total_records"], 0)
        self.assertEqual(report["labels"], [])
        self.assertEqual(report["counts_by_status"], {})

    def test_duplicate_ids_are_rejected(self):
        duplicate = self.records + [dict(self.records[0])]
        with self.assertRaisesRegex(ValueError, "duplicate record id"):
            build_report(duplicate)

    def test_missing_field_is_rejected(self):
        invalid = [{"id": "A04", "label": "bird"}]
        with self.assertRaisesRegex(ValueError, "missing"):
            build_report(invalid)

    def test_blank_label_is_rejected(self):
        invalid = [{"id": "A04", "label": "  ", "status": "approved"}]
        with self.assertRaisesRegex(ValueError, "invalid 'label'"):
            build_report(invalid)

    def test_non_list_input_is_rejected(self):
        with self.assertRaises(TypeError):
            build_report("not a list")


if __name__ == "__main__":
    unittest.main()
