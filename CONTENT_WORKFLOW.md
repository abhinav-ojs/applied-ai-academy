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

## Append procedure

1. Confirm the requested day number and its phase.
2. Research current official documentation and dependable primary sources.
3. Draft and review the complete lesson against the depth standard.
4. Add a new lesson file; never overwrite an existing day as part of an append.
5. Change only the matching day metadata from `planned` to `published`.
6. Test all four tabs, interactive controls, quiz feedback and mobile presentation.
7. Commit the lesson and curriculum metadata together.

When revising an existing lesson, treat that as a separate explicit revision request and retain its prior Git history.
