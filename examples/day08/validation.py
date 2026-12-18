"""Expected data-validation errors and batch recovery boundaries."""
from dataclasses import dataclass

class DataValidationError(ValueError):
    """An input value violates the application's data contract."""

@dataclass(frozen=True)
class ParsedConfidence:
    record_id: str
    value: float

def parse_confidence(record_id: str, raw: object) -> ParsedConfidence:
    """Convert a raw confidence value or raise a domain-specific error."""
    if raw is None or raw == "":
        raise DataValidationError(f"{record_id}: confidence is missing")
    try:
        value = float(raw)
    except (TypeError, ValueError) as error:
        raise DataValidationError(f"{record_id}: confidence must be numeric") from error
    if not 0.0 <= value <= 1.0:
        raise DataValidationError(f"{record_id}: confidence must be between 0 and 1")
    return ParsedConfidence(record_id=record_id, value=value)

def validate_batch(rows: list[dict[str, object]]) -> dict[str, list]:
    """Recover from invalid rows while allowing unexpected bugs to surface."""
    accepted, rejected = [], []
    for index, row in enumerate(rows):
        record_id = str(row.get("record_id", f"row-{index}"))
        try:
            accepted.append(parse_confidence(record_id, row.get("confidence")))
        except DataValidationError as error:
            rejected.append({"record_id": record_id, "reason": str(error)})
    return {"accepted": accepted, "rejected": rejected}
