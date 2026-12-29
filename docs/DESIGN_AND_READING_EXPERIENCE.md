# Design and Reading Experience Standard

**Status:** Normative visual and interaction guidance for the existing Academy  
**Surface mode:** Read for lesson content; Operate for navigation, progress and settings; Persuade only for the public course landing surface.

## 1. Design intent

The Academy is a serious, welcoming technical learning environment for complete beginners and career-switchers. Its design should communicate clarity, confidence, focus and practical craft. The interface should feel like a carefully made learning instrument, not a generic AI dashboard.

Preserve the established visual identity and product truth. Refine the existing system rather than introducing a new visual world without an approved redesign decision.

## 2. Current visual baseline

The following values are observed in the current stylesheet. Treat them as the baseline, not permission to create one-off values. If the implementation changes, update this document after inspecting the new source.

### Core colors and surfaces

- Dark background: `#111827`.
- Main surface: `#1b2638`.
- Raised surface: `#26364c`.
- Soft surface: `#202f45`.
- Border: `#3a4b63`.
- Primary text: `#f3f6fc`.
- Muted text: `#b5c1d2`.
- Subtle text: `#91a1b8`.
- Accent token: `#8ab4f8` (the current token is named `--mint`, but its rendered value is blue; do not assume the name describes the hue).
- Additional supporting tokens: violet `#a9bff0`, orange `#f2c879`, cyan `#8bc9a5`, danger `#f09a9a`.
- Lesson highlight: warm yellow `#ffe39a` with dark text `#263244`.

Light-theme tokens are defined separately in `styles.css`. Do not infer their values from dark-theme tokens; inspect the actual light-theme rules when changing theme behaviour.

### Typography

- Primary family: Manrope with system sans-serif fallback.
- Code family: DM Mono with monospace fallback.
- Lesson body baseline: 15.5px in the latest appended lesson rule, with 1.95 line-height. Responsive overrides also exist; inspect cascade order before changing.
- Reading measure token: `76ch`.
- Lesson headings and prose must remain clearly differentiated. Avoid introducing display fonts into code, labels or dense learning UI.

### Shape and spacing

- Radius tokens: 10px small, 16px medium, 24px large.
- Spacing tokens: 4px, 8px, 12px, 16px, 24px, 32px, 48px.
- Main content token: 1480px.
- Reading width token: 76ch.
- Use spacing and surface contrast for hierarchy; avoid gratuitous borders, shadows and decoration.

## 3. Lesson reading hierarchy

The lesson surface is a long-form Read experience. The content column should remain comfortable and distinct from wider navigation or application shell areas.

- Aim for approximately 60–75 characters per line for primary prose. The existing 76ch token is an upper bound; do not widen the reading column casually.
- Body text should be comfortably readable at laptop and mobile widths. Avoid shrinking lesson prose to fit more content.
- Use a clear heading hierarchy: lesson title, section heading, subsection heading, then body.
- Use paragraphs for reasoning, lists for sequences or criteria, tables for real comparisons, diagrams for flows and code panels for executable examples.
- Keep line length, paragraph spacing and section rhythm consistent across all lessons.
- Do not let code blocks or tables force the prose column wider. Use local horizontal scrolling for wide technical content.
- Maintain sufficient separation between concept explanations, callouts, checkpoints, code and assessment.

## 4. Emphasis grammar — one Academy-wide rule

Emphasis must encode meaning. It must not be decorative or vary by lesson.

### Bold technical terminology

Use bold with the existing subtle underline treatment for:
- a technical term at its first meaningful introduction;
- a critical named construct when the learner must distinguish it;
- a short term in a comparison where the distinction is pedagogically important.

Do not bold entire sentences, repeated instances of the same term, generic adjectives or ordinary instructions. A term should usually be bolded once per concept passage, not every time it appears.

### Yellow focus highlight

Use the `==...==` source syntax only for a complete, concise and durable rule, warning, distinction or engineering principle that the learner should retain.

Good candidates:
- A consequential misconception (e.g. assignment is not comparison).
- A rule that prevents a common bug.
- A key design principle that changes how the learner structures a solution.
- A safety or reliability constraint that must not be missed.

Do not highlight:
- A paragraph or multiple sentences.
- A vague phrase such as “this is important”.
- A definition that is already clear through bold terminology.
- Ordinary code, commands or filenames.
- A sentence that is merely an example or a transitional remark.

A highlight should normally be one sentence, ideally under 25 words. Use sparingly: usually zero to three per lesson, depending on conceptual density. Zero is acceptable when no sentence meets the test.

### Inline code

Use backticks for literal code, filenames, commands, APIs, variables, operators and exact identifiers. Inline code must remain visually distinct from bold terminology and yellow focus highlights. Never merge or strip backtick boundaries during text normalisation.

### Callouts and notes

Use a callout for a major lesson-level outcome, important warning or high-value synthesis. Use a note for supporting context or a practical reminder. Do not make every paragraph a callout. Avoid repeating the same sentence in both prose and a callout unless the repetition has a deliberate recap purpose.

### The emphasis decision test

Before adding emphasis, ask:
1. Is this a term the learner must recognise? Use bold terminology.
2. Is this a concise rule or distinction worth remembering? Use yellow focus.
3. Is it literal syntax or an exact name? Use inline code.
4. Is it a larger warning or synthesis? Use a callout.
5. If none applies, leave it as normal prose.

## 5. Code and technical examples

- Use a consistent code-panel treatment and syntax language labels.
- Keep filenames and captions accurate.
- Copy controls must work and be keyboard accessible.
- Long lines should scroll within the code panel, not expand the page.
- Distinguish source code, terminal commands and terminal output.
- Show expected output generated by the exact code and data shown.
- Do not put untrusted content into HTML without escaping.
- Do not use highlight color to style ordinary code fragments.

## 6. Tables, diagrams and callouts

- Use tables for direct comparisons, decision criteria or compact reference information.
- Avoid tables for long prose that is hard to scan on mobile.
- Diagrams should clarify architecture, sequence, data flow or state transitions.
- Give each diagram an explanatory caption or nearby interpretation.
- Use consistent callout anatomy and restrained semantic colors.
- Ensure information is not communicated by color alone.

## 7. Navigation and learning interaction

- Keep global destinations distinct from lesson-local section navigation.
- Preserve the four-section learning rhythm and clear previous/next lesson context.
- Make the current lesson and active section identifiable.
- Show progress state clearly without conflating “visited”, “section completed”, “lesson completed” and “quiz passed”.
- Hints and solutions should be progressively disclosed, not dumped into the default reading flow.
- Quiz feedback must be immediate, understandable and accessible to assistive technology.
- Controls need visible focus, meaningful accessible names and usable touch targets.
- Persist display preferences separately from learning progress where the architecture supports it.

## 8. Responsive and accessible behaviour

- Design mobile layouts intentionally; do not merely scale desktop down.
- Prevent page-level horizontal overflow. Wide code and comparison tables may scroll locally.
- Preserve readable text, visible focus, semantic headings and landmarks.
- Support keyboard operation for all interactive controls.
- Provide state cues beyond color alone.
- Respect reduced-motion preferences.
- Check both light and dark themes for every new component or state.
- Test 320px, 390px, 768px, 1024px and 1440px widths when browser tooling is available.

## 9. Visual consistency gate

Before shipping a design change:
- Check the same component on at least two lessons, not only the lesson used during implementation.
- Check both themes.
- Check a long lesson, a short lesson and a lesson with code/table/diagram content.
- Confirm inline code, bold terminology, yellow highlights and callouts remain visually distinct.
- Inspect mobile wrapping and horizontal overflow.
- Check keyboard focus and reduced-motion behaviour where relevant.
- Consolidate or remove obsolete CSS overrides rather than adding endless cascade patches.

Do not claim a rendered visual review unless screenshots or browser rendering were actually inspected.


## 10. Learning-path and curriculum refinements (2026-12-30)
- The Learning Path rail uses a muted surface distinct from the main canvas, lighter phase headers, compact lesson links and a low-emphasis footer. The current lesson is identified by an accent edge and a soft tint rather than a full high-contrast outline.
- Non-lesson destinations use the full available page canvas. The left rail width is reserved only while a lesson is open.
- Curriculum phases retain the accordion model, but the phase header and availability summary avoid duplicate status text. Lesson availability sits beside the lesson title so learners can scan each day without tracking a distant status column.
- Existing colors, typography, progress semantics and curriculum data remain the source of truth.
