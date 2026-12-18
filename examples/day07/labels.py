"""Reusable label operations for the Day 7 module exercise."""
from collections.abc import Iterable

ALLOWED_LABELS = frozenset({"car", "person", "bicycle"})

def normalize_label(raw: str) -> str:
    """Return a canonical label without performing I/O."""
    if not isinstance(raw, str):
        raise TypeError("label must be a string")
    return " ".join(raw.split()).casefold()

def validate_label(label: str, allowed: Iterable[str] = ALLOWED_LABELS) -> None:
    """Raise ValueError when a normalized label is not allowed."""
    if not label:
        raise ValueError("label cannot be empty")
    if label not in allowed:
        raise ValueError(f"unsupported label: {label}")
