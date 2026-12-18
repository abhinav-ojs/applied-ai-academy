"""Validate and exchange annotation data using JSON and CSV."""
import csv
import json
from pathlib import Path

REQUIRED_FIELDS = {"image_id", "label", "confidence"}

def validate_record(record: dict) -> dict:
    """Validate required fields and return a normalized copy."""
    if not isinstance(record, dict):
        raise TypeError("each record must be a JSON object")
    missing = REQUIRED_FIELDS - record.keys()
    if missing:
        raise ValueError(f"missing fields: {', '.join(sorted(missing))}")
    image_id, label = record["image_id"], record["label"]
    if not isinstance(image_id, str) or not image_id.strip():
        raise ValueError("image_id must be a non-empty string")
    if not isinstance(label, str) or not label.strip():
        raise ValueError("label must be a non-empty string")
    try:
        confidence = float(record["confidence"])
    except (TypeError, ValueError) as error:
        raise ValueError("confidence must be numeric") from error
    if not 0 <= confidence <= 1:
        raise ValueError("confidence must be between 0 and 1")
    return {"image_id": image_id.strip(), "label": label.strip().casefold(), "confidence": confidence}

def load_json(path: Path) -> list[dict]:
    """Load a JSON array and validate every record."""
    with path.open("r", encoding="utf-8") as handle:
        raw = json.load(handle)
    if not isinstance(raw, list):
        raise ValueError("JSON document must contain an array of records")
    return [validate_record(item) for item in raw]

def load_csv(path: Path) -> list[dict]:
    """Load CSV rows; DictReader values begin as strings."""
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if not reader.fieldnames or not REQUIRED_FIELDS.issubset(reader.fieldnames):
            raise ValueError("CSV header is missing required columns")
        return [validate_record(row) for row in reader]

def save_json(records: list[dict], path: Path) -> None:
    with path.open("w", encoding="utf-8", newline="") as handle:
        json.dump(records, handle, ensure_ascii=False, indent=2)
        handle.write("\n")

def save_csv(records: list[dict], path: Path) -> None:
    fields = ["image_id", "label", "confidence"]
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields)
        writer.writeheader()
        writer.writerows(records)
