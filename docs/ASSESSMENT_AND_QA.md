# Assessment and Release Quality Assurance

**Status:** Mandatory pre-publication checklist  
**Applies to:** Lessons, curriculum data, shared renderer, styles, navigation and platform changes

## 1. Objective-to-assessment map

Before publication, map every learning objective to:
- at least one concept explanation or worked example;
- a practical implementation step where applicable;
- an exercise that requires the learner to use the objective;
- a quiz item or other suitable assessment;
- an observable competency statement.

An objective without teaching or practice is a gap. An assessment without taught content is invalid.

## 2. Instructional review

### Concept
- [ ] A complete beginner can follow the explanation without hidden prerequisite knowledge.
- [ ] The problem and purpose are clear before the solution is introduced.
- [ ] Essential vocabulary is defined at first use.
- [ ] The mechanism and causal reasoning are explained.
- [ ] Worked examples are correct and interpreted.
- [ ] Mathematics and notation are explained where relevant.
- [ ] Visual aids add understanding and are explained.
- [ ] Misconceptions, limitations, edge cases and trade-offs are addressed where relevant.
- [ ] Essential, Supporting and Advanced depth is proportionate.
- [ ] The lesson connects explicitly to prior and subsequent learning where useful.
- [ ] Takeaways summarise the lesson without replacing the teaching.

### Application
- [ ] The lab has a clear, realistic objective.
- [ ] Environment, dependencies, paths, filenames and commands agree.
- [ ] The project tree matches every file shown.
- [ ] Every required file has complete code.
- [ ] Code uses only concepts and dependencies introduced or explained.
- [ ] Code has been executed or otherwise checked in the stated environment.
- [ ] Expected output matches the exact code and sample input.
- [ ] Design decisions and important blocks are explained.
- [ ] Verification, experiments and troubleshooting are useful and accurate.
- [ ] The learner is asked to modify the implementation independently.

### Exercises
- [ ] Difficulty progresses from foundation to engineering challenge.
- [ ] Requirements are unambiguous and testable.
- [ ] Expected behaviour is specific.
- [ ] Hints progress from conceptual to concrete.
- [ ] Reference solutions satisfy all stated requirements.
- [ ] Solutions are not shown by default where disclosure controls exist.
- [ ] Evaluation criteria measure the stated objective.
- [ ] Edge cases and alternative approaches appear when valuable.

### Quiz
- [ ] Question count suits lesson scope (approximately 8–10 by default).
- [ ] Questions cover recall, understanding, application, debugging and judgement.
- [ ] There is one clearly best answer unless stated otherwise.
- [ ] Distractors are plausible and diagnose misconceptions.
- [ ] Correct and incorrect answer explanations are present and accurate.
- [ ] No question tests untaught content.
- [ ] Questions are not repetitive or trivia-driven.
- [ ] Quiz results are not presented as sole proof of mastery.

## 3. Technical validation

For code lessons:
- [ ] Run every complete code example, not just the main lab.
- [ ] Check imports, package layout, paths, file extensions and working directory.
- [ ] Check the documented interpreter and dependency assumptions.
- [ ] Verify empty, invalid and boundary inputs where relevant.
- [ ] Verify exact output, including rounding and ordering.
- [ ] Check copy-paste integrity and Markdown/backtick delimiters.
- [ ] Confirm examples do not rely on undeclared local files or hidden state.

For curriculum and renderer changes:
- [ ] Validate required lesson fields and data types.
- [ ] Confirm all teaching block types are supported by the renderer.
- [ ] Confirm optional lesson-specific fields have safe fallbacks for older lessons.
- [ ] Confirm lesson-specific project trees, filenames, commands and output render from data.
- [ ] Confirm text escaping preserves code, emphasis and punctuation.
- [ ] Check previous/next navigation and lesson route.
- [ ] Check hints, solutions, quiz feedback and copy controls.
- [ ] Preserve existing progress data keys unless migration is intentional and documented.

For code and product changes:
- [ ] Run available syntax, build, lint and automated tests.
- [ ] Check browser console for errors when browser tooling is available.
- [ ] Check 320px, 390px, 768px, 1024px and 1440px viewports.
- [ ] Check light and dark themes.
- [ ] Check keyboard navigation, visible focus and reduced motion.
- [ ] Check no dead controls, clipped content or page-level horizontal overflow.

## 4. Release evidence

Report each state precisely:

- **Authored:** content or code exists in the working change.
- **Committed:** the target branch contains the commit.
- **Checks passed:** name the exact checks that ran and passed.
- **Deployed:** deployment workflow or hosting status confirms release.
- **Browser verified:** the rendered page was inspected at stated viewport/theme conditions.

These states are not interchangeable. A successful GitHub commit does not prove GitHub Pages has deployed. A passing syntax check does not prove code correctness. Source inspection does not prove visual correctness.

## 5. Severity and stop-ship defects

Do not publish when any of these remain:
- broken or misleading technical instructions;
- code that cannot run as described;
- incorrect expected output;
- an import, path or dependency mismatch;
- lesson objective not taught or assessed;
- a quiz answer key or explanation that is wrong;
- missing required lesson section;
- unsupported renderer block that breaks display;
- content that exposes personal, business or private identifiers;
- navigation or interaction that prevents completion of a lesson.

Minor editorial polish may be logged for later only when it does not mislead, block learning or break accessibility.
