"""Small, deterministic RAG building blocks used by Days 38–49.

This module uses only the Python standard library. Embeddings are supplied by
an adapter so retrieval and authorization logic can be tested offline.
"""

from math import sqrt
import re


def chunk_text(text, max_chars=240, overlap=40):
    """Split text into overlapping character windows without empty chunks."""
    if not isinstance(text, str):
        raise TypeError("text must be a string")
    if max_chars <= 0:
        raise ValueError("max_chars must be positive")
    if overlap < 0 or overlap >= max_chars:
        raise ValueError("overlap must be between 0 and max_chars - 1")

    cleaned = " ".join(text.split())
    if not cleaned:
        return []

    chunks = []
    start = 0
    while start < len(cleaned):
        end = min(start + max_chars, len(cleaned))
        if end < len(cleaned):
            boundary = cleaned.rfind(" ", start, end)
            if boundary > start:
                end = boundary
        chunk = cleaned[start:end].strip()
        if chunk:
            chunks.append(chunk)
        if end >= len(cleaned):
            break
        next_start = max(start + 1, end - overlap)
        space = cleaned.find(" ", next_start)
        start = space + 1 if space != -1 else next_start
    return chunks


def _tokens(text):
    return set(re.findall(r"[a-z0-9]+", text.casefold()))


def authorized_documents(documents, tenant_id, active_only=True):
    """Apply server-supplied tenant/status filters before ranking or context."""
    if not tenant_id:
        raise ValueError("tenant_id must come from authenticated server-side identity")
    allowed = []
    for document in documents:
        metadata = document.get("metadata", {})
        if metadata.get("tenant_id") != tenant_id:
            continue
        if active_only and metadata.get("status", "active") != "active":
            continue
        allowed.append(document)
    return allowed


def cosine_similarity(left, right):
    """Return cosine similarity; reject incompatible or zero-length vectors."""
    if len(left) != len(right) or not left:
        raise ValueError("embedding vectors must have the same non-zero dimension")
    left_norm = sqrt(sum(value * value for value in left))
    right_norm = sqrt(sum(value * value for value in right))
    if left_norm == 0 or right_norm == 0:
        raise ValueError("zero vectors cannot be compared")
    return sum(a * b for a, b in zip(left, right)) / (left_norm * right_norm)


def lexical_search(query, documents, tenant_id, limit=5):
    """Rank authorized documents by query-token coverage (a teaching baseline)."""
    if limit < 0:
        raise ValueError("limit cannot be negative")
    query_tokens = _tokens(query)
    if not query_tokens or limit == 0:
        return []
    ranked = []
    for document in authorized_documents(documents, tenant_id):
        overlap = len(query_tokens & _tokens(document["text"]))
        if overlap:
            ranked.append((overlap / len(query_tokens), document))
    ranked.sort(key=lambda item: (-item[0], item[1]["id"]))
    return [{"id": document["id"], "score": score, "text": document["text"]}
            for score, document in ranked[:limit]]


def vector_search(query_embedding, documents, tenant_id, limit=5):
    """Rank authorized documents by cosine similarity to a supplied embedding."""
    if limit < 0:
        raise ValueError("limit cannot be negative")
    ranked = []
    for document in authorized_documents(documents, tenant_id):
        embedding = document.get("embedding")
        if embedding is None:
            continue
        score = cosine_similarity(query_embedding, embedding)
        ranked.append((score, document))
    ranked.sort(key=lambda item: (-item[0], item[1]["id"]))
    return [{"id": document["id"], "score": score, "text": document["text"]}
            for score, document in ranked[:limit]]


def reciprocal_rank_fusion(*ranked_lists, k=60, limit=5):
    """Merge ranked result lists without mixing incomparable raw score scales."""
    if k <= 0 or limit < 0:
        raise ValueError("k must be positive and limit cannot be negative")
    scores = {}
    records = {}
    for ranked in ranked_lists:
        seen_in_list = set()
        for rank, result in enumerate(ranked, start=1):
            result_id = result["id"]
            if result_id in seen_in_list:
                continue
            seen_in_list.add(result_id)
            scores[result_id] = scores.get(result_id, 0.0) + 1 / (k + rank)
            records[result_id] = result
    ordered = sorted(scores, key=lambda result_id: (-scores[result_id], result_id))
    return [{"id": result_id, "score": scores[result_id],
             "text": records[result_id]["text"]} for result_id in ordered[:limit]]


def recall_at_k(ranked_ids, relevant_ids, k):
    """Fraction of known relevant IDs found in the first k results."""
    relevant = set(relevant_ids)
    if not relevant:
        raise ValueError("relevant_ids cannot be empty")
    if k < 0:
        raise ValueError("k cannot be negative")
    return len(set(ranked_ids[:k]) & relevant) / len(relevant)


def reciprocal_rank(ranked_ids, relevant_ids):
    """Return reciprocal rank of the first relevant result, or zero if absent."""
    relevant = set(relevant_ids)
    if not relevant:
        raise ValueError("relevant_ids cannot be empty")
    for rank, result_id in enumerate(ranked_ids, start=1):
        if result_id in relevant:
            return 1 / rank
    return 0.0


def grounded_response(answer, cited_ids, evidence):
    """Validate citation IDs against evidence; abstain when no evidence exists.

    This validates provenance, not semantic entailment. A human or separate
    claim-support evaluator must still check whether passages support statements.
    """
    evidence_by_id = {item["id"]: item for item in evidence}
    if not evidence_by_id:
        return {"status": "abstained",
                "answer": "Insufficient approved evidence.", "citations": []}
    citations = list(dict.fromkeys(cited_ids))
    if not citations:
        return {"status": "rejected", "reason": "answer has no citations"}
    unknown = [citation for citation in citations if citation not in evidence_by_id]
    if unknown:
        return {"status": "rejected", "reason": "unknown citation IDs",
                "unknown": unknown}
    return {"status": "answered", "answer": answer,
            "citations": [{"id": citation, "text": evidence_by_id[citation]["text"]}
                          for citation in citations]}
