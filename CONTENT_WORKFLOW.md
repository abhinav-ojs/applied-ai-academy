# Content workflow — append-only

## Command gate

Do not add a lesson merely because a day is next. Add a new daily lesson only in response to the explicit command **`Dump Day X`**.

## Files

- Curriculum metadata: `data/curriculum.js`
- Lessons: `content/phase-1/day-01.html` and onward
- Shared layout and interactions: `course.html`, `assets/css/site.css`, `assets/js/course.js`

## Required lesson anatomy

Every lesson must define exactly one each of:

- `<div class="lesson-section" data-section="theory">`
- `<div class="lesson-section" data-section="practical">`
- `<div class="lesson-section" data-section="exercises">`
- `<div class="lesson-section" data-section="quiz">`

The course page fetches the lesson HTML and displays the matching section when the learner selects a tab.

## Depth requirements

Write for a beginner, but do not make the treatment superficial. Explain prerequisite concepts before relying on them. Include:

- learning outcomes and prerequisite knowledge;
- definitions, intuition, mechanisms, mental models and distinctions;
- multiple worked examples, including edge cases;
- complete practical steps and runnable examples, with expected outputs;
- a debugging and common-mistakes guide;
- how the concept appears in real AI application engineering;
- exercises from guided to independent, plus a meaningful build;
- quizzes with explanations for each answer;
- reliable documentation and further-reading links.

## Explain-every-construct rule

A code example is not teachable merely because it runs. Before a learner is asked to use a construct, explain it in the lesson's Theory or immediately before its first appearance in Practical application. The explanation must answer:
- What is this syntax or API, in plain language?
- What does Python/the framework do when it runs?
- Why is it used here, and what would happen without it?
- What is the simplest equivalent or alternative?
- What are the relevant limitations, failure modes or version assumptions?

Apply this to language features, standard-library tools, framework syntax, decorators, type annotations, command-line conventions, shell commands and configuration. Examples include (not limited to) main guards, decorators, lambdas, comprehensions, generators and `yield`, context managers, dataclasses, protocols, dependency injection, Pydantic models/validators, `SystemExit`, async/await, type aliases, exception chaining and SQLAlchemy session patterns.

Do not hide a new construct in a code block and explain it several sections later. If a concept is advanced, teach its mental model first, show a minimal example, then use it in the realistic implementation. Define unfamiliar abbreviations and framework-specific terms before relying on them. If a snippet is intentionally incomplete or illustrative, label it and identify omitted imports, dependencies, services and execution assumptions.

## Append procedure

1. Confirm the requested day number and its phase.
2. Research current official documentation and dependable primary sources.
3. Draft and review the complete lesson against the depth standard.
4. Add a new lesson file; never overwrite an existing day as part of an append.
5. Change only the matching day metadata from `planned` to `published`.
6. Test all four tabs, interactive controls, quiz feedback and mobile presentation.
7. Commit the lesson and curriculum metadata together.

When revising an existing lesson, treat that as a separate explicit revision request and retain its prior Git history.
