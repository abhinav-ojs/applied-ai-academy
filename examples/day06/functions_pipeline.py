"""A small, deterministic annotation-record pipeline.

Run:
    python functions_pipeline.py

The core functions do not perform file or network I/O. They accept data and
return results, which makes them easy to test and reuse.
"""
from __future__ import annotations

from collections import Counter
from copy import deepcopy
from typing import Any

ALLOWED_LABELS = frozenset({"car", "person", "bicycle"})


def normalize_text(value: str) -> str:
    """Collapse whitespace and normalize case for a text value."""
    if not isinstance(value, str):
        raise TypeError("value must be a string")
    return " ".join(value.split()).casefold()


def validate_label(label: str, allowed_labels: frozenset[str] = ALLOWED_LABELS) -> None:
    """Raise ValueError unless label is present in the allowed-label set."""
    if not label:
        raise ValueError("label cannot be empty")
    if label not in allowed_labels:
        raise ValueError(f"unsupported label: {label}")


def validate_confidence(value: Any) -> None:
    """Require a real numeric confidence in the inclusive interval [0, 1]."""
    # bool is a subclass of int in Python, so reject it explicitly.
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise TypeError("confidence must be a number")
    if not 0 <= value <= 1:
        raise ValueError("confidence must be between 0 and 1")


def score_record(record: dict[str, Any]) -> float:
    """Return a simple, transparent score based on the confidence field."""
    validate_confidence(record.get("confidence"))
    return round(float(record["confidence"]) * 100, 2)


def process_record(
    record: dict[str, Any],
    allowed_labels: frozenset[str] = ALLOWED_LABELS,
) -> dict[str, Any]:
    """Return a normalized, validated copy of one annotation record."""
    if not isinstance(record, dict):
        raise TypeError("record must be a dictionary")

    required = {"image_id", "label", "annotator", "confidence"}
    missing = required - record.keys()
    if missing:
        raise ValueError(f"missing required fields: {', '.join(sorted(missing))}")

    cleaned = deepcopy(record)
    cleaned["image_id"] = normalize_text(cleaned["image_id"])
    cleaned["label"] = normalize_text(cleaned["label"])
    cleaned["annotator"] = normalize_text(cleaned["annotator"])

    if not cleaned["image_id"]:
        raise ValueError("image_id cannot be empty")
    if not cleaned["annotator"]:
        raise ValueError("annotator cannot be empty")

    validate_label(cleaned["label"], allowed_labels)
    cleaned["quality_score"] = score_record(cleaned)
    return cleaned


def build_report(
    records: list[dict[str, Any]],
    allowed_labels: frozenset[str] = ALLOWED_LABELS,
) -> dict[str, Any]:
    """Process a batch and keep rejected records with their failure reasons."""
    accepted: list[dict[str, Any]] = []
    rejected: list[dict[str, str]] = []

    for index, record in enumerate(records):
        try:
            accepted.append(process_record(record, allowed_labels))
        except (TypeError, ValueError) as error:
            rejected.append({
                "record_index": str(index),
                "reason": str(error),
            })

    return {
        "total": len(records),
        "accepted_count": len(accepted),
        "rejected_count": len(rejected),
        "label_counts": dict(sorted(Counter(item["label"] for item in accepted).items())),
        "accepted": accepted,
        "rejected": rejected,
    }


def main() -> None:
    sample_records = [
        {"image_id": " IMG-001 ", "label": " Car ", "annotator": "Asha", "confidence": 0.96},
        {"image_id": "img-002", "label": "PERSON", "annotator": "Ravi", "confidence": 0.91},
        {"image_id": "img-003", "label": "truck", "annotator": "Mina", "confidence": 0.88},
    ]
    report = build_report(sample_records)
    print(f"Total: {report['total']}")
    print(f"Accepted: {report['accepted_count']}")
    print(f"Rejected: {report['rejected_count']}")
    print(f"Label counts: {report['label_counts']}")
    for item in report["rejected"]:
        print(f"Rejected record {item['record_index']}: {item['reason']}")


if __name__ == "__main__":
    main()
