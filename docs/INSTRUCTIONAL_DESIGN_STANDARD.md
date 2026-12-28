# Instructional Design Standard 1.0

**Purpose:** Ensure every lesson builds practical, demonstrable competence rather than passive familiarity.

## 1. Instructional alignment
Every lesson follows **Learning objective → Concept → Application → Exercise → Quiz → Competency**. Learners should demonstrate the competency independently after the lesson and practice.

## 2. Four-section lesson contract

### 01 — Concept
A complete beginner-friendly teaching chapter. Include, where relevant:
- Learning objectives and prerequisites.
- The problem the concept solves and an intuitive introduction.
- First-principles reasoning and a step-by-step mechanism.
- Technical terminology, notation and mathematics explained in context.
- Visuals, worked examples and engineering use cases.
- Misconceptions, failure modes, limitations and trade-offs.
- Key takeaways and a revision summary.

Do not assume familiarity with terminology. Explain why a mechanism works, not only what it does.

### 02 — Application
A guided, technically valid implementation with a practical objective, realistic scenario, tools, dependencies, environment, project structure, complete code, exact run instructions, explanation of design choices, expected output, tests, experiments and debugging guidance. Use three stages: follow along, explain each part, then modify independently. Never claim untested code was tested.

### 03 — Exercises
Progress through four levels: foundation, application, problem-solving with unfamiliar cases, and realistic engineering challenge. Each exercise includes problem, objective, requirements, expected behaviour, starter code where useful, evaluation criteria, progressive hints, reference solution, explanation and alternatives where valuable. Hide hints and solutions by default.

### 04 — Quiz
Start with approximately 8–10 questions, adjusted for scope. Balance recall, conceptual understanding, application, analysis/debugging and engineering judgement. Wrong options must be plausible. Explain why answers are correct or incorrect. Never assess untaught material. Quiz scores alone do not establish mastery.

## 3. Content depth
- **Essential:** mandatory knowledge; explain thoroughly.
- **Supporting:** examples and comparisons that improve understanding.
- **Advanced:** edge cases, optimisation and specialist knowledge; label or make expandable.

Aim for conceptual completeness, not maximum length.

## 4. Reusable lesson metadata
Every lesson declares day, title, phase, purpose, duration, difficulty, objectives, prerequisites, Concept, Application, Exercises, Quiz, competency, and related lessons/references where useful.

## 5. Quality gate
**Instructional:** Beginner can follow; prerequisites and terms addressed; reasoning is complete; essential and advanced content distinguished.

**Practical:** Code complete, runnable and reviewed; dependencies, commands and outputs accurate; common errors addressed.

**Assessment:** Exercises progress and map to objectives; solutions correct; quiz unambiguous and aligned.

**Product:** Desktop/mobile rendering, navigation, progress, code copy, hidden hints/solutions, and available build/lint/test commands verified.

## 6. Release rule
Phase 1 is the pilot. Validate beginner accessibility, content depth, practical correctness, assessment quality and presentation before curriculum-wide rollout. Preserve existing content that already meets this standard.

## 7. Editorial principles
Use plain precise language, define terms at first use, prefer worked examples, state assumptions, explain code and mathematical reasoning, connect to prior learning, and avoid interaction for decoration.