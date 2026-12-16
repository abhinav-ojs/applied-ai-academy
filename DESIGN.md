# Academy design system

## Product reading

A calm, friendly learning workspace for a beginner moving towards applied AI engineering. The visual language should support long reading sessions and help a learner move between explanation, code, practice and retrieval without feeling overwhelmed.

## Visual decisions

- **Surface:** muted cool-white / pale sage, with white content surfaces.
- **Primary accent:** deep botanical green (`#397354`, dark anchor `#244b38`).
- **Supporting tints:** pale sage for theory and structure, cool blue for practical work, soft amber for exercises, and muted lilac for quizzes. Use these as restrained section cues, not as competing brand accents.
- **Typography:** native system sans-serif for comfortable reading and reliable rendering across Windows 11 and mobile; system monospace for code.
- **Icons:** one Phosphor icon family loaded from its published web icon stylesheet.
- **Corners:** one soft-radius family for cards and controls; pill buttons are reserved for primary actions and small status elements.
- **Motion:** short, restrained hover/active transitions; reduced-motion preferences are respected.
- **Content measure:** long-form lesson text is contained in a central column, with tables and code blocks allowed to scroll on narrow screens.

## Interaction contract

- The homepage has clearly visible Take Course actions in the top navigation and closing section.
- Phase rows expand independently; Expand all and Collapse all operate on the complete phase list.
- Only published days are selectable. Planned days remain visible but disabled.
- Selecting a day loads its separate lesson file and exposes the four consistent lesson tabs.
- Completion and exercise state persist in the current browser only. The site does not transmit learner data.
- Quiz answers produce immediate feedback and reveal an explanation.

## Accessibility and critique notes

- Native buttons and anchors are used for actions and navigation.
- Keyboard focus has a visible outline; form controls inherit readable system sizing.
- Body text uses dark, high-contrast neutrals. Low-contrast secondary labels were darkened during review.
- The layout has responsive breakpoints and a reduced-motion mode.
- The environment blocked browser-based local preview navigation, so the final visual QA was source-based and supplemented with a print-rendered layout inspection. Browser QA should be repeated after the site is published.
