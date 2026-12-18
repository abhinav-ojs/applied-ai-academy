"""Explicit command-line entry point for the Day 7 package exercise."""
from labels import normalize_label, validate_label
from report import count_labels, format_report

def main() -> None:
    raw_labels = [" Car ", "PERSON", "car", "bicycle"]
    cleaned = [normalize_label(item) for item in raw_labels]
    for item in cleaned:
        validate_label(item)
    print(format_report(count_labels(cleaned)))

if __name__ == "__main__":
    main()
