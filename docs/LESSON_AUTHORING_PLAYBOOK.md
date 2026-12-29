# Lesson Authoring Playbook

**Status:** Normative companion to Instructional Design Standard 1.0  
**Audience:** Lesson authors, curriculum reviewers and AI coding agents

## 1. The learning promise

A lesson is successful when the learner can explain the core idea, apply it in a guided context, solve a new problem without copying the example, and demonstrate the stated competency.

The lesson must not merely expose learners to terminology or produce a completed code file.

## 2. Instructional alignment

Every lesson uses this chain:

`Learning objective → Concept → Application → Exercise → Quiz → Competency`

Maintain a traceable relationship:

| Element | Required question |
|---|---|
| Objective | What will the learner be able to do? |
| Concept | What must they understand to do it, and why does it work? |
| Application | Where and how is the idea used in an engineering workflow? |
| Exercise | Can the learner transfer the idea to a new task? |
| Quiz | Can the learner reason about concepts, decisions and failures? |
| Competency | What can the learner now perform independently? |

Do not add objectives that are never taught or assessed. Do not assess content that is never taught. A competency must be observable, not a vague claim such as “understands Python”.

## 3. Concept: first-principles teaching

### 3.1 Recommended teaching sequence

Use this sequence where it fits the topic. It is a thinking scaffold, not a rigid requirement to add empty headings.

1. **Orientation:** connect to prior learning and state the problem this topic solves.
2. **Intuition:** provide a concrete example or analogy, and state where the analogy stops being accurate.
3. **Core model:** explain the concept and its key vocabulary.
4. **Mechanism:** walk through what happens step by step, including inputs, transformations, state and outputs.
5. **Worked example:** show a small example and reason through it line by line or stage by stage.
6. **Variants:** compare related constructs or approaches and explain when to choose each.
7. **Failure modes:** show misconceptions, edge cases, errors and debugging techniques.
8. **Engineering judgement:** explain practical uses, limitations, trade-offs and maintainability implications.
9. **Synthesis:** connect the idea to the lesson objective and summarise durable takeaways.

### 3.2 Explain the causal chain

For each essential concept, answer as relevant:

- What problem existed before this concept?
- What does the concept represent?
- What happens internally or logically when it is used?
- What input does it accept, what output or state change does it produce?
- Why does the observed result follow?
- What assumptions does it make?
- What can go wrong?
- When is it a good or poor choice?

Avoid definition-only paragraphs. If a paragraph says “X is used to do Y”, add the mechanism and a meaningful example.

### 3.3 Vocabulary and notation

- Define a technical term at first meaningful use.
- Use one canonical term consistently; introduce synonyms only when useful.
- Explain symbols, units, dimensions, operators and assumptions before using equations.
- Distinguish similar terms explicitly (for example parameter vs argument, return vs print, module vs package).
- Use bold, subtly underlined terminology selectively; avoid bolding every occurrence.
- Use inline code for literal code, commands, filenames, APIs and exact identifiers.
- Never let formatting substitute for a definition.

### 3.4 Content depth

Label or visually separate:

- **Essential:** required for the lesson's competency. Explain fully in the main flow.
- **Supporting:** context, comparisons and extra examples that improve understanding.
- **Advanced:** deeper implementation details, specialist cases or optimisation. Keep optional or clearly marked.

Do not inflate a lesson with repeated definitions or tangential details. A shorter complete explanation is better than a long repetitive one.

### 3.5 Visual teaching aids

Use a diagram when spatial, sequential, causal or architectural relationships are easier to see than read. Use a table when comparing stable dimensions. Use a code example when the learner needs to inspect executable syntax. Every visual must be explained in nearby prose and must add information; decorative diagrams are not teaching.

## 4. Application: guided engineering implementation

### 4.1 Three-stage method

- **Follow:** learner builds the working result with exact steps.
- **Explain:** learner understands the purpose of files, functions, decisions and data flow.
- **Modify:** learner changes requirements or test data independently and observes the result.

### 4.2 Required implementation contract

Include the relevant items below; omit only those genuinely inapplicable and explain unusual omissions:

- Practical objective and scenario.
- Tools, language version, libraries and dependencies.
- Environment and setup.
- Project tree with exact filenames.
- Complete contents for every file needed to run the project.
- Exact working directory and command.
- Expected output, including formatting where it matters.
- Explanation of design choices and important code blocks.
- Verification or tests.
- Troubleshooting mapped to actual likely errors.
- Experiments that invite controlled changes.

Do not show a single-file project tree when the lab uses a package. Do not show the same tree for every lesson. Do not invent a file or command that is absent from the code.

### 4.3 Code quality

- Code must match the stated language and version.
- Keep examples runnable and proportionate to the lesson.
- Use meaningful names and consistent formatting.
- Explain non-obvious syntax, dependencies and assumptions.
- Include validation and error handling when the lesson's objective requires them.
- Avoid teaching insecure, deprecated or misleading patterns as recommended practice.
- For multi-file projects, ensure imports, paths, entry points and execution context agree.
- Check that expected output follows from the exact code and input shown.
- Clearly label fragments as fragments; never present incomplete snippets as complete programs.

### 4.4 Engineering context

A realistic scenario should teach a transferable engineering pattern, not just disguise a toy exercise. Explain where this pattern appears in data pipelines, APIs, LLM applications, evaluation, automation or deployment when relevant to the topic.

## 5. Exercises: transfer and independence

Use four levels with increasing cognitive demand:

| Level | Purpose | Expected learner action |
|---|---|---|
| 1 — Foundation | Establish correct basic use | Reproduce a small pattern with a variation |
| 2 — Application | Apply in a practical context | Combine concepts to satisfy a specification |
| 3 — Problem-solving | Handle unfamiliar inputs and edge cases | Diagnose, adapt and justify a solution |
| 4 — Engineering challenge | Exercise design judgement | Build a realistic solution under constraints |

Each exercise should include:
- Problem statement and context.
- Learning objective.
- Requirements and constraints.
- Expected behaviour or output.
- Starter code where it helps rather than gives away the task.
- Test cases or evaluation criteria.
- Progressive hints.
- Reference solution.
- Explanation of why the solution works.
- Alternatives or trade-offs when they teach useful judgement.

### 5.1 Do not collapse the challenge

The exercise statement must not contain the solution disguised as a checklist. Hints should reveal progressively more, from a conceptual nudge to a concrete next step. Solutions must be hidden by default if the interface supports it. A reference solution should satisfy the stated requirements, not merely produce one expected string.

## 6. Quiz: assessment for understanding

Target 8–10 questions as a default, not a quota. Adjust for scope and cognitive load.

A balanced quiz normally includes:
- Recall of essential vocabulary or syntax.
- Conceptual understanding and explanation.
- Application to a new example.
- Debugging or interpretation of output.
- Engineering judgement or trade-off.

Question quality rules:
- One clearly best answer unless explicitly labelled otherwise.
- Distractors represent realistic misconceptions.
- Avoid grammatical or length clues that reveal the answer.
- Avoid “all/none of the above” unless there is a compelling reason.
- Avoid trivia and facts outside the lesson.
- Do not repeat the same concept in multiple superficial forms.
- Explain why the correct answer is correct and why each distractor is wrong.
- Link the explanation to the relevant concept, example or decision.

## 7. Cumulative curriculum design

- Introduce concepts in prerequisite order.
- Reuse earlier ideas intentionally, not accidentally.
- Make the connection explicit: “You used X in Day N; now it enables Y.”
- Increase independence over time: guided example → modified example → unfamiliar task → integrated project.
- Revisit foundational concepts in later applied contexts.
- Avoid unexplained jumps in tools, syntax, architecture or mathematical complexity.
- Maintain one coherent progression through the six approved phases and 90 days.
- Do not force a shared fictional company or dataset into every lesson; scenario continuity is useful only when it reduces cognitive load or strengthens integration.

## 8. Lesson data and renderer compatibility

The current content source is `data/curriculum.js`; presentation and interactions are rendered in `app.js` and styled in `styles.css`.

Before adding or changing content:
1. Inspect the actual lesson object shape.
2. Inspect the renderer branch for every teaching block type used.
3. Use only supported fields and block types.
4. Keep lesson-specific labels, paths, filenames, commands, output and project trees in lesson data, not hardcoded in shared renderer code.
5. Preserve existing lesson data unless the requested change explicitly revises it.
6. If the schema needs a new field, define its purpose, default/fallback, validation and backward-compatible behaviour.
7. Do not use unsupported Markdown extensions or assume raw HTML is permitted.

## 9. Example and scenario policy

Use invented, generic names, identifiers and datasets. Do not use the learner's personal name, business name, client names, private project names, email addresses, account details or other identifying data. Examples should be plausible but fictional.

## 10. Editorial quality

- Write directly to the learner in a calm, precise teaching voice.
- Prefer short paragraphs with one main idea each.
- Explain unfamiliar terms before using them repeatedly.
- Use active voice where it improves clarity.
- Avoid marketing language, empty motivational claims and exaggerated outcomes.
- Keep headings descriptive and hierarchical.
- Remove repetition that does not reinforce a new learning objective.
- Include assumptions and limitations where they affect correctness.
