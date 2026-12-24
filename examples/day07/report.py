"""Reporting functions; safe to import from scripts and tests."""
from collections import Counter
from collections.abc import Iterable

def count_labels(labels: Iterable[str]) -> dict[str, int]:
    """Return a stable, alphabetically ordered label count."""
    return dict(sorted(Counter(labels).items()))

def format_report(counts: dict[str, int]) -> str:
    """Format label counts for a human-readable terminal report."""
    return "\n".join(f"{label}: {count}" for label, count in sorted(counts.items()))
