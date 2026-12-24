import unittest
from examples.day08.validation import DataValidationError, parse_confidence, validate_batch

class ConfidenceTests(unittest.TestCase):
    def test_parses_numeric_string(self):
        self.assertEqual(parse_confidence("r1", "0.75").value, 0.75)
    def test_accepts_boundaries(self):
        self.assertEqual(parse_confidence("r1", 0).value, 0.0)
        self.assertEqual(parse_confidence("r2", 1).value, 1.0)
    def test_rejects_missing_and_non_numeric(self):
        for value in (None, "", "high"):
            with self.subTest(value=value), self.assertRaises(DataValidationError):
                parse_confidence("r1", value)
    def test_rejects_out_of_range(self):
        for value in (-0.1, 1.1):
            with self.subTest(value=value), self.assertRaises(DataValidationError):
                parse_confidence("r1", value)
    def test_preserves_cause_for_malformed_input(self):
        with self.assertRaises(DataValidationError) as caught:
            parse_confidence("r1", "not-a-number")
        self.assertIsInstance(caught.exception.__cause__, ValueError)
    def test_batch_recovers_per_row(self):
        result = validate_batch([{"record_id":"a","confidence":0.9},{"record_id":"b","confidence":"bad"}])
        self.assertEqual(len(result["accepted"]), 1)
        self.assertEqual(len(result["rejected"]), 1)

if __name__ == "__main__":
    unittest.main()
