# Applied AI Academy — Quality Assurance Register

**Scope:** 90-day curriculum, six phases, curriculum metadata, static lesson renderer and assessment interactions.

**Current state:** all 90 days are published and connected. This register tracks teaching-quality work separately from publishing status.

## Audit method

- Checked repository coverage and curriculum metadata.
- Inspected lesson structure and sampled lesson content across all six phases.
- Reviewed word counts, code-block presence, reference links, exercise tracking, quiz counts and correct-answer patterns across the day sequence.
- Inspected the static course renderer, quiz feedback logic, local progress behaviour and responsive CSS.
- Applied the Teach skill's learning principles: retrieval practice, spaced reinforcement, interleaving for skill practice, trusted sources and clear feedback.
- Applied a Read-surface review: preserve a calm reading column, clear section hierarchy and familiar document wayfinding.

## Findings and fixes

### P1 — Guessable quiz answer patterns

Many source quizzes used B as the correct choice repeatedly. A predictable source order can encourage answer-position guessing.

**Fix applied:** the renderer now deterministically moves the correct option to varied positions while preserving the correct label and its explanation. Templated lessons use more credible distractors. The static audit checks the answer-key contract and reports substantial correct-option length imbalance as a warning. Remaining work is to revise any flagged distractors so answer length is not a clue.

### P1 — Generic trade-off prose

A repeated paragraph about context cost, retries, abstraction and retrieval noise appeared in lessons where those examples did not fit the topic.

**Fix applied:** generic filler was removed from the reviewed lessons and the course uses day-specific checkpoints to connect concepts to real engineering decisions. The audit now rejects the known generic filler pattern.

### P1 — Advanced lessons needed tangible implementation artefacts

Many lessons in Days 50–90 had theory, exercises and quizzes but practical work was sometimes a checklist or a short demonstration without a clearly named lab.

**Fix applied:** added named implementation/capstone labs with runnable examples, expected outcomes and extension tasks across Days 50–90. These cover evaluation plans, dataset validation, deterministic tests, judge calibration, retrieval metrics, regression analysis, red-team testing, privacy, observability, SLOs, resilience, release gates, environment configuration, Docker, Compose, CI, deployment, data recovery, jobs, scheduling, MLOps, project architecture, contracts, backend integration, evaluation, deployment, documentation, portfolio evidence and interviews. Day 49 now has an integrated tenant-filtered retrieval capstone.

### P1 — Specific correctness issues found during review

**Fix applied:** corrected the Day 63 release-gate boolean check so a failed boolean cannot pass as numeric zero. Corrected Day 66's expected result so it does not claim API/worker health checks that the example does not configure.

### P1 — Uneven instructional depth

The course now has broader practical artefacts, but adding a lab does not by itself prove that every concept is taught from first principles or that every code sample is production-ready.

**Remaining work:** complete a content-level deepening review across all 90 lessons: prerequisite clarity, first-principles explanation, line-by-line walkthroughs, realistic boundary cases, debugging and explicit when/not-when guidance. Review the 378 flagged quiz options and rewrite distractors so the correct answer is not identifiable by length or specificity. Prioritize lessons with repeated scaffolding.

### P1 — Code needs execution-level verification

Static HTML checks cannot prove examples run from a clean Windows 11 environment. Some examples depend on prior files, third-party packages, network services or managed infrastructure.

**Remaining work:** execute all local examples in a clean Windows 11 environment, verify commands and expected output, pin or explain dependencies and clearly mark provider-dependent exercises. Managed-host, Docker and database drills require an appropriately configured environment.


### P2 — References need per-lesson validation

Official-documentation links exist throughout the course, but their precision and depth vary.

**Remaining work:** check each URL, link to the exact relevant section and add a primary “read this first” reference per topic.

### P2 — Rendered browser testing remains incomplete

Source inspection confirms navigation, tabs, quiz handlers, localStorage progress and responsive CSS exist. It does not prove the rendered experience works across browser sizes, keyboard-only use or assistive technology.

**Remaining work:** test desktop and narrow mobile layouts, keyboard focus and tab order, radio groups, checkboxes, previous/next boundaries, reload persistence and error recovery in a real browser. No visual screenshot or synthesized-touch result is claimed here.

## Strengths to preserve

- Coherent progression: foundations → backend → LLM/RAG → evaluation → deployment → portfolio.
- Consistent Theory / Practical / Exercises / Quiz structure.
- Local-browser progress tracking without transmitting learning activity to a server.
- Clear navigation, breadcrumbs, previous/next controls and a restrained reading-focused interface.
- Practical engineering relevance and primary-source references in most lessons.

## Acceptance standard for every lesson

A lesson is fully QA-approved only when it satisfies all of these:

1. **Prerequisites and outcomes:** prerequisite knowledge is explicit; outcomes are measurable; jargon is defined before use.
2. **Conceptual teaching:** first-principles explanation, mental model, worked distinctions, trade-offs and when/not-when-to-use guidance.
3. **Worked application:** complete example or design artefact, exact setup, expected output, explanation of each important step and edge cases.
4. **Real-world transfer:** realistic scenario, decision criteria, operational concerns, security and reliability failure modes.
5. **Practice:** guided task, independent task, debugging exercise and a demonstrable artefact.
6. **Assessment:** five credible questions, varied answer positions, plausible distractors, useful feedback and explanations.
7. **Sources:** trustworthy primary references that support the specific material and API version.
8. **Verification:** examples run or are clearly marked illustrative; navigation, progress and quiz interactions are smoke-tested.

### P1 — Unexplained constructs in worked code

**Standard added:** every syntax feature, framework convention, API, shell command and configuration pattern must be explained before or immediately alongside its first use. Explanations must state what it means, what happens at runtime, why it is needed, what changes without it, and relevant alternatives/limitations. Advanced techniques are encouraged, but they cannot be used as unexplained shorthand.

**Initial targeted corrections:** added/strengthened main-guard explanations in Days 4–7 and 14, and concept notes for decorators/route registration, Pydantic models and validators, dependency injection, generator-based FastAPI dependencies, lambda callbacks, dataclasses, contextmanager/yield, UUID generation and UTC timestamps in selected lessons. This is a targeted pass, not yet a complete certification of every construct in all 90 lessons.

**Remaining work:** audit each code block and command across all phases, including imports, package assumptions, framework versions, environment variables, incomplete snippets, and APIs. Automated keyword checks can flag likely gaps but cannot prove an explanation is pedagogically sufficient; human content review remains required.

## Current verification status

- Repository contains all 90 lesson files and the course metadata connects all 90 days.
- The advanced practical-lab pass is committed for Days 50–90; Day 49's RAG capstone was also strengthened.
- The automated curriculum workflow passed on commit `b66a628afb851a71e45802630c20c36533fc7d5e`: 90 entries, 90 published, 0 structural errors. It emitted 378 answer-length warnings across quiz questions; these are real review flags, not failed structural checks.
- GitHub Pages deployment for that revision was queued at the last status check. The previous revision's Pages deployment passed.

## Verification limits

Publishing coverage and selected sample structures were checked against the repository. A complete rendered-browser test and independent execution of all code examples have not yet been performed. The curriculum must not be described as fully quality-certified until those checks and the remaining lesson rewrites are complete.

## Progress update — 2026-12-24

The following targeted corrections have since been committed on the active implementation branch:

- Replaced generic quiz-explanation boilerplate with lesson-specific feedback for Days 6–28, 29, 31–33, 39–40, 44, 46–48, 54, 56 and 61. These explanations now refer to the exact concept, a practical verification method and its engineering relevance.
- Added explicit shared document-assistant capstone milestones to Days 78–90, including the project charter, acceptance criteria, architecture, contracts, backend vertical slice, ingestion/retrieval, evaluation, deployment, operations, handover, portfolio, interview walkthrough and release assessment.
- Reworked the applied exercises in Days 78–90 so they produce named, reviewable capstone artefacts and include realistic test, security, evaluation and defence tasks rather than generic “build a program” instructions.
- The latest CI run before this update passed on commit `ce17890f1371a33ca6e9e13dc3e9c0a3ac09dd09`; a new run is required for the latest commit.

### Still not certified

This targeted pass does not equal full instructional certification. Remaining acceptance work is:
1. Review all 378 quiz answer-length warnings; remove cases where option length or specificity reveals the key.
2. Audit all 90 lessons' code blocks, commands, imports, dependency versions and setup assumptions against the explain-every-construct standard.
3. Execute local examples and tests from a clean Windows 11 setup; label provider/managed-service exercises that cannot run offline.
4. Validate primary references and test the rendered site in a real browser, including responsive layout, keyboard navigation, progress persistence and quiz interaction.
5. Re-run the complete curriculum audit and example test suite on the final head commit.

The pull request must remain unmerged until the release gate is satisfied. A green structural CI run alone is not evidence that all 90 lessons are pedagogically or operationally certified.
