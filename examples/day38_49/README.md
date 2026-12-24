# RAG retrieval and grounding lab (Days 38–49)

This lab is a standard-library-only companion to the Phase 3 lessons. It makes
chunking, permission-aware retrieval, lexical/vector ranking, rank fusion,
retrieval metrics and citation provenance checks executable and testable.

## Run on Windows 11

From the repository root in PowerShell:

```powershell
py -m unittest discover -s examples/day38_49 -p "test_*.py" -v
```

Or run the test file directly:

```powershell
py examples/day38_49/test_rag_core.py
```

## Important boundaries

- The vector-search function accepts embeddings from an external embedding
  adapter. The included fixtures use tiny synthetic vectors; they are not
  production embeddings and do not demonstrate a real embedding model.
- Lexical search uses simple token overlap. It is a baseline, not a production
  search engine or a substitute for a labelled evaluation set.
- Tenant identity must come from verified server-side authentication. Never
  trust a tenant ID supplied in a query body to authorize document access.
- Citation validation confirms that IDs exist in the retrieved evidence. It
  does not prove that a passage semantically supports a claim.
- A real system still needs provider-specific adapters, persistence, document
  lifecycle handling, monitoring, privacy controls and end-to-end evaluation.
