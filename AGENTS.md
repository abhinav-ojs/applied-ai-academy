# Applied AI Engineering Academy — Agent Rules

These instructions apply to every change in this repository. They are mandatory for lesson authors, design agents, code agents and reviewers.

## Read before working

1. [Academy Author Skill](skills/academy-author/SKILL.md) — role, workflow and non-negotiable rules.
2. [Instructional Design Standard 1.0](docs/INSTRUCTIONAL_DESIGN_STANDARD.md) — canonical four-section learning contract.
3. [Lesson Authoring Playbook](docs/LESSON_AUTHORING_PLAYBOOK.md) — pedagogy, curriculum alignment and data-model rules.
4. [Design and Reading Experience Standard](docs/DESIGN_AND_READING_EXPERIENCE.md) — visual language, emphasis, readability and interaction.
5. [Assessment and Release QA](docs/ASSESSMENT_AND_QA.md) — exercise, quiz, technical and release gates.

## Non-negotiable invariants

- Preserve the approved six-phase, approximately 90-day roadmap and its day boundaries.
- Preserve the four lesson sections and their order: Concept → Application → Exercises → Quiz.
- Never turn a complete lesson into a summary to save time or tokens.
- Never invent technical behaviour, APIs, outputs, test results, citations, credentials, outcomes or deployment status.
- Never publish code as complete unless it is complete for the stated environment and has been checked.
- Never use the user's personal name, business name, private data or identifying details in lesson examples, datasets, code, exercises or fictional scenarios. Use neutral fictional names.
- Do not add dependencies, frameworks, backends, accounts or elaborate interactions without a demonstrated learning or product need.
- Preserve existing working functionality and content that already meets the standard.
- Keep content separate from presentation logic wherever the current architecture allows.
- If a requested change conflicts with these rules, explain the conflict and ask only when a real product decision is required.

## Required working method

1. Inspect the current source and relevant lesson data before editing.
2. Identify whether the task affects pedagogy, curriculum data, renderer, styles, navigation or deployment.
3. Make the smallest coherent change that fully solves the problem.
4. Validate lesson schema, code examples, output, links, renderer compatibility and responsive/accessibility implications.
5. Run available syntax, build, lint and test checks. If a check cannot be run, state that limitation.
6. Review the rendered result when browser tooling is available. Do not claim visual verification from source inspection alone.
7. Update the implementation log when a meaningful milestone or architectural rule changes.
8. Report exactly what changed, what was checked, and what remains unverified.

## Source of truth

When instructions overlap, use this precedence:
1. Explicit user decisions and approved curriculum facts.
2. This file and the Academy Author Skill.
3. The canonical Instructional Design Standard.
4. The specialist playbooks linked above.
5. Existing implementation, where it does not conflict with the higher-level rules.

Do not silently weaken or replace a higher-level standard.
