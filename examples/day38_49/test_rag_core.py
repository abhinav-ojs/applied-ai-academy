import unittest

from examples.day38_49.rag_core import (
    authorized_documents, chunk_text, cosine_similarity, grounded_response,
    lexical_search, recall_at_k, reciprocal_rank, reciprocal_rank_fusion,
    vector_search,
)


class RagCoreTests(unittest.TestCase):
    def setUp(self):
        self.documents = [
            {"id": "A-1", "text": "Unused items may be returned within 30 days.",
             "metadata": {"tenant_id": "org-a", "status": "active"},
             "embedding": [1.0, 0.0]},
            {"id": "A-2", "text": "Refunds require proof of purchase.",
             "metadata": {"tenant_id": "org-a", "status": "active"},
             "embedding": [0.8, 0.2]},
            {"id": "A-3", "text": "Archived return policy.",
             "metadata": {"tenant_id": "org-a", "status": "archived"},
             "embedding": [0.9, 0.1]},
            {"id": "B-1", "text": "Org B returns are accepted within 90 days.",
             "metadata": {"tenant_id": "org-b", "status": "active"},
             "embedding": [0.99, 0.01]},
        ]

    def test_chunking_covers_text_and_validates_overlap(self):
        chunks = chunk_text("one two three four five six", max_chars=12, overlap=3)
        self.assertGreaterEqual(len(chunks), 2)
        self.assertTrue(all(chunks))
        self.assertEqual(chunk_text("  \n "), [])
        with self.assertRaises(ValueError):
            chunk_text("text", max_chars=4, overlap=4)

    def test_authorization_precedes_retrieval(self):
        allowed = authorized_documents(self.documents, "org-a")
        self.assertEqual({item["id"] for item in allowed}, {"A-1", "A-2"})
        self.assertNotIn("B-1", {item["id"] for item in allowed})
        with self.assertRaises(ValueError):
            authorized_documents(self.documents, "")

    def test_cosine_similarity_checks_dimensions_and_zero_vectors(self):
        self.assertAlmostEqual(cosine_similarity([1, 0], [1, 0]), 1.0)
        with self.assertRaises(ValueError):
            cosine_similarity([1, 0], [1])
        with self.assertRaises(ValueError):
            cosine_similarity([0, 0], [1, 0])

    def test_lexical_search_excludes_other_tenants_and_archived_docs(self):
        results = lexical_search("returns 30 days", self.documents, "org-a")
        self.assertEqual(results[0]["id"], "A-1")
        self.assertNotIn("B-1", [item["id"] for item in results])
        self.assertNotIn("A-3", [item["id"] for item in results])

    def test_vector_search_filters_before_scoring(self):
        results = vector_search([1, 0], self.documents, "org-a")
        self.assertEqual(results[0]["id"], "A-1")
        self.assertEqual({item["id"] for item in results}, {"A-1", "A-2"})

    def test_reciprocal_rank_fusion_deduplicates_and_merges(self):
        fused = reciprocal_rank_fusion(
            [{"id": "A", "score": 0.9, "text": "a"},
             {"id": "B", "score": 0.8, "text": "b"}],
            [{"id": "B", "score": 0.99, "text": "b"},
             {"id": "C", "score": 0.7, "text": "c"}],
        )
        self.assertEqual(fused[0]["id"], "B")
        self.assertEqual(len({item["id"] for item in fused}), 3)

    def test_retrieval_metrics(self):
        ranked = ["A-2", "A-1", "A-3"]
        self.assertAlmostEqual(recall_at_k(ranked, {"A-1", "A-3"}, 2), 0.5)
        self.assertAlmostEqual(reciprocal_rank(ranked, {"A-1", "A-3"}), 0.5)
        self.assertEqual(reciprocal_rank(ranked, {"missing"}), 0.0)

    def test_grounded_response_abstains_without_evidence(self):
        result = grounded_response("The policy allows 30 days.", ["A-1"], [])
        self.assertEqual(result["status"], "abstained")

    def test_grounded_response_rejects_missing_or_unknown_citations(self):
        evidence = [{"id": "A-1", "text": "Returns within 30 days."}]
        self.assertEqual(grounded_response("Answer", [], evidence)["status"], "rejected")
        self.assertEqual(grounded_response("Answer", ["X-9"], evidence)["status"], "rejected")

    def test_grounded_response_returns_only_known_citations(self):
        evidence = [{"id": "A-1", "text": "Returns within 30 days."}]
        result = grounded_response("Answer", ["A-1", "A-1"], evidence)
        self.assertEqual(result["status"], "answered")
        self.assertEqual([item["id"] for item in result["citations"]], ["A-1"])


if __name__ == "__main__":
    unittest.main()
