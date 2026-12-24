"""Path-safe UTF-8 text I/O with atomic replacement."""
from pathlib import Path
import tempfile

def resolve_inside(root: Path, relative: str) -> Path:
    """Resolve a user-supplied relative path and prevent escaping root."""
    base = root.resolve()
    candidate = (base / relative).resolve()
    if candidate != base and base not in candidate.parents:
        raise ValueError("path must remain inside the workspace")
    return candidate

def read_text(path: Path) -> str:
    """Read text with an explicit UTF-8 contract."""
    return path.read_text(encoding="utf-8")

def write_text_atomically(path: Path, content: str) -> None:
    """Write a sibling temporary file, then replace the destination."""
    path.parent.mkdir(parents=True, exist_ok=True)
    temp_name = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="", dir=path.parent,
            prefix=f".{path.name}.", suffix=".tmp", delete=False
        ) as handle:
            temp_name = handle.name
            handle.write(content)
            handle.flush()
        Path(temp_name).replace(path)
    finally:
        if temp_name and Path(temp_name).exists():
            Path(temp_name).unlink()
