import unittest
from examples.day07.labels import normalize_label, validate_label
from examples.day07.report import count_labels, format_report

class ModuleTests(unittest.TestCase):
    def test_normalization(self):
        self.assertEqual(normalize_label("  Big   CAR "), "big car")
    def test_invalid_type(self):
        with self.assertRaises(TypeError):
            normalize_label(None)
    def test_validation(self):
        validate_label("car")
        with self.assertRaisesRegex(ValueError, "unsupported"):
            validate_label("truck")
    def test_count_is_deterministic(self):
        self.assertEqual(count_labels(["car", "person", "car"]), {"car": 2, "person": 1})
    def test_formatting(self):
        self.assertEqual(format_report({"person": 1, "car": 2}), "car: 2\nperson: 1")

if __name__ == "__main__":
    unittest.main()
