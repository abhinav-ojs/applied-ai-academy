from typing import Any

REQUIRED_FIELDS = ("id", "label", "status")


def build_report(records: list[dict[str, Any]]) -> dict[str, Any]:
    """Validate annotation records and return a deterministic summary."""
    if not isinstance(records, list):
        raise TypeError("records must be a list")

    seen_ids: set[str] = set()
    counts_by_label: dict[str, int] = {}
    counts_by_status: dict[str, int] = {}
    labels: set[str] = set()

    for index, record in enumerate(records):
        if not isinstance(record, dict):
            raise ValueError(f"record at index {index} must be a dictionary")

        missing = [field for field in REQUIRED_FIELDS if field not in record]
        if missing:
            raise ValueError(
                f"record at index {index} is missing: {', '.join(missing)}"
            )

        values: dict[str, str] = {}
        for field in REQUIRED_FIELDS:
            value = record[field]
            if not isinstance(value, str) or not value.strip():
                raise ValueError(
                    f"record at index {index} has an invalid {field!r}"
                )
            values[field] = value.strip()

        record_id = values["id"]
        if record_id in seen_ids:
            raise ValueError(f"duplicate record id: {record_id}")

        seen_ids.add(record_id)
        label = values["label"]
        status = values["status"]
        labels.add(label)
        counts_by_label[label] = counts_by_label.get(label, 0) + 1
        counts_by_status[status] = counts_by_status.get(status, 0) + 1

    return {
        "total_records": len(records),
        "unique_label_count": len(labels),
        "labels": sorted(labels),
        "counts_by_label": dict(sorted(counts_by_label.items())),
        "counts_by_status": dict(sorted(counts_by_status.items())),
    }


def print_report(report: dict[str, Any]) -> None:
    """Print the report in a stable, human-readable format."""
    print(f"Total records: {report['total_records']}")
    print(f"Unique labels: {report['unique_label_count']}")
    print("Counts by label:")
    for label, count in report["counts_by_label"].items():
        print(f"  {label}: {count}")
    print("Counts by status:")
    for status, count in report["counts_by_status"].items():
        print(f"  {status}: {count}")


def main() -> None:
    records = [
        {"id": "A01", "label": "cat", "status": "approved"},
        {"id": "A02", "label": "dog", "status": "pending"},
        {"id": "A03", "label": "cat", "status": "approved"},
        {"id": "A04", "label": "bird", "status": "rejected"},
    ]
    print_report(build_report(records))


if __name__ == "__main__":
    main()
