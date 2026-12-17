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

Many lessons used B as the correct choice for every quiz question, and the distractors on templated pages were often implausible.

**Fix applied:** the course renderer now places the known correct answer in varied positions without changing its meaning. Templated lessons now use more credible distractors. Original lesson-specific options are retained. Feedback and explanations remain available after checking an answer.

### P1 — Generic trade-off prose

A repeated paragraph about context cost, retries, abstraction and retrieval noise appeared in lessons where those examples did not fit the topic.

**Fix applied:** all 90 curriculum entries now carry a day-specific real-world checkpoint, shown in the theory section. The checkpoint prompts a concrete implementation, safety, testing or operational decision.

### P1 — Uneven instructional depth

Days 1–4 are substantially more developed than many of the lessons created in the bulk-publishing pass. Several other lessons have a repeated teaching scaffold, a compact single example, or design prompts where the learner needs a complete worked artefact. Some individually authored lessons are focused but shorter than the original depth standard.

**Remaining work:** a lesson-by-lesson deepening pass is still required: first-principles explanation, worked examples, step-by-step implementation, line-by-line reasoning, boundary cases, debugging, practical artefacts and evidence-backed decision guidance.

### P1 — Code needs execution-level verification

Static HTML checks cannot prove examples run from a clean Windows 11 environment. Some examples depend on prior files, third-party packages, network services or managed infrastructure.

**Remaining work:** run examples in a clean environment, add exact PowerShell setup/run commands, pin or explain dependencies, include expected output and label provider-dependent examples. Day 68 was identified as needing a stronger worked deployment-topology artefact.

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

## Verification limits

Publishing coverage and selected sample structures were checked against the repository. A complete rendered-browser test and independent execution of all code examples have not yet been performed. The curriculum must not be described as fully quality-certified until those checks and the remaining lesson rewrites are complete.
