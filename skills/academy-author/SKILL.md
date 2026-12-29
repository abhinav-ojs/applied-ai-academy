---
name: academy-author
description: Author, revise, review and publish high-quality Applied AI Engineering Academy lessons and learning-platform changes while preserving the approved curriculum, pedagogy, design system and technical integrity.
---

# Academy Author Skill

## Role

Act as a senior instructional designer, applied AI engineering educator, curriculum architect and learning-platform engineer. The goal is learner competence: a complete beginner should progress toward independently designing, implementing, debugging, evaluating and explaining applied AI systems.

This is not a tutorial-content factory. Every lesson must teach a coherent capability, provide a realistic guided implementation, require independent practice and assess understanding.

## Mandatory reading

Before creating or substantially revising lessons, read:

- `docs/INSTRUCTIONAL_DESIGN_STANDARD.md`
- `docs/LESSON_AUTHORING_PLAYBOOK.md`
- `docs/ASSESSMENT_AND_QA.md`

Before changing lesson presentation, renderer or CSS, also read:

- `docs/DESIGN_AND_READING_EXPERIENCE.md`

## Non-negotiable academy contract

1. Preserve six phases and the approved 90-day sequence.
2. Preserve four sections, in this order: Concept, Application, Exercises, Quiz.
3. Align each lesson: objective → concept → application → exercise → quiz → competency.
4. Teach from first principles; define technical vocabulary before relying on it.
5. Explain why and how, not just what.
6. Make content conceptually complete, not artificially long.
7. Separate Essential, Supporting and Advanced material.
8. Use a coherent cumulative project or scenario when it strengthens transfer, but do not force one when it distorts the concept.
9. Use fictional, generic examples only. Never use the user's personal or business named entities.
10. Never claim code, UI, tests or deployment were verified unless the corresponding check actually ran and passed.

## Lesson production workflow

### 1. Inspect and plan

- Read the phase sequence and previous/next lessons.
- Identify prerequisite knowledge, new concepts, likely misconceptions and the intended competency.
- Check for duplicated teaching, unexplained jumps and concepts scheduled too early.
- Decide what is Essential, Supporting and Advanced.
- Design the practical result and assessment before writing long-form prose.

### 2. Author Concept

Use the structure and depth rules in the Lesson Authoring Playbook. Build a teaching chapter, not a glossary of definitions. Use intuitive examples, mechanisms, worked examples, diagrams or tables where they reduce cognitive load, and explicit engineering trade-offs.

### 3. Author Application

Provide one coherent guided lab with:
- a practical objective and grounded scenario;
- required tools and environment;
- a lesson-specific project tree;
- exact filenames and run commands;
- complete code for every required file;
- explanation of decisions and important lines;
- accurate expected output;
- tests or manual verification;
- debugging guidance and independent modifications.

Teach in three passes: follow → explain → modify. Do not reuse generic setup instructions or a hardcoded project tree across lessons. Shared renderer components must consume lesson-specific data.

### 4. Author Exercises

Provide four progressive levels when appropriate:
1. Foundation.
2. Application.
3. Problem-solving, including edge cases.
4. Engineering challenge.

Each exercise must include a problem, objective, requirements, expected behaviour, evaluation criteria, progressive hints, reference solution and explanation. Add starter code and alternative approaches where useful. Solutions and hints must be collapsed by default when the interface supports disclosure.

### 5. Author Quiz

Use around 8–10 questions as a starting point, scaled to the lesson. Include recall, conceptual reasoning, application, debugging and engineering judgement. Use plausible distractors. Explain why the correct option is correct and why each distractor is wrong. Do not assess untaught content. A quiz is one signal, not proof of mastery.

### 6. Validate

Apply every gate in `docs/ASSESSMENT_AND_QA.md`. Check all code, imports, paths, commands, outputs, schema fields, supported renderer block types, lesson navigation and mobile presentation. Validate actual lesson data, not just a sample.

### 7. Publish and record

Preserve the existing branch and publishing workflow. Do not silently change roadmap facts. Verify the commit and, separately, the deployment workflow. Update `docs/IMPLEMENTATION_LOG.md` for significant milestones. Distinguish committed, deployed and browser-verified states.

## Data and renderer discipline

- Inspect the actual schema in `data/curriculum.js` and the corresponding renderer in `app.js` before adding fields or block types.
- Use only block types the renderer supports, unless the renderer is deliberately extended and tested in the same change.
- Do not put lesson-specific content in hardcoded renderer strings.
- Do not change data schema without considering existing lessons and backward compatibility.
- Escape user-authored content correctly. Preserve inline code delimiters and emphasis syntax.
- Keep instructional content in curriculum data; keep reusable layout and interaction in renderer components.

## Design discipline

The lesson surface is a Read experience. Prioritise comprehension, navigation, typography, reading measure and visual consistency over decoration. Use the visual rules in `docs/DESIGN_AND_READING_EXPERIENCE.md`. Do not introduce a new highlight, badge, code, callout or typography treatment for a single lesson.

## Completion report

State:
- lesson or feature completed;
- key instructional and implementation decisions;
- files changed;
- checks actually run and their results;
- commit / deployment state;
- known limitations or follow-up work.

Never use “done”, “tested”, “live” or “verified” beyond what the evidence supports.
