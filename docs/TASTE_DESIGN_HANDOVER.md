# Applied AI Engineering Academy — Design Audit & Taste Handover

**Prepared by:** Impeccable design audit  
**Implementation owner:** Taste (engineering-suite-taste)  
**Target:** Existing static site in this repository  
**Mode:** Hybrid landing / learning product. Landing page uses Persuade; curriculum and lesson surfaces use Read / Operate.  
**Scope:** Design and UX handover only. Do not change curriculum facts or instructional content without approval.

## Design read

A serious, welcoming engineering academy for complete beginners and career-switchers. The visual language should feel like a crafted technical learning environment: editorial clarity, confident typography, purposeful bento composition, restrained technical detail, and a warm, distinctive accent. Preserve the existing mint/green identity as a starting point, but remove the patchwork appearance of accumulated CSS overrides.

Recommended Taste dials: DESIGN_VARIANCE 6/10, MOTION_INTENSITY 3/10, VISUAL_DENSITY 4/10.

Use lightweight native HTML/CSS/JavaScript. Do not introduce a framework or component library without a demonstrated need. Preserve the six-phase curriculum and four-section lesson contract.

## Audit verdict

The site has a useful product skeleton but does not yet read as a coherent academy. The last iteration added requested controls and landing-page copy, but did so through incremental substitutions and appended CSS overrides. It needs a deliberate visual-system pass, not another layer of patches.

### What's working
1. The six-phase, 90-day structure is a strong and legible product promise.
2. The four-part lesson model (Concept, Application, Exercises, Quiz) supports a repeatable learning rhythm.
3. Local progress persistence, resume, expandable solutions and quiz feedback are useful foundations for a static first release.

### Findings

| ID | Severity | Area | Finding | Required change |
|---|---|---|---|---|
| F1 | P1 | Global visual system | Base styles and appended overrides fragment tokens, states and theme rules. | Consolidate into one token system and component layer; remove obsolete declarations after route checks. |
| F2 | P1 | Typography | Selected font sizes increased, but there is no complete type hierarchy. | Body 16–18px; lesson body 17–18px with 1.65–1.8 line-height; 60–75ch reading width; clear heading scale. |
| F3 | P1 | Homepage | Course promise, outcomes, learning method and roadmap lack a deliberate narrative. | Editorial split hero, clear 90-day / six-phase facts, Start Day 1 and Explore roadmap actions; then outcomes, learning loop, roadmap and final CTA. |
| F4 | P1 | Navigation | Global destinations, phase links and lesson-local sections compete. | Keep Overview, Curriculum and Glossary in top nav; make phase rail contextual; provide distinct lesson section navigation. |
| F5 | P1 | Theme/settings | Dark/light and display controls need a unified token strategy. | Cover code, callouts, quiz states, focus, hover and disabled states; make settings keyboard accessible and persistent. |
| F6 | P1 | Responsive/accessibility | Mobile, keyboard and reduced-motion behaviour lack browser evidence. | Test 320, 390, 768, 1024 and 1440px; visible focus, semantic landmarks, contrast, 44px targets and no overflow. |
| F7 | P2 | Roadmap | Equal cards risk generic presentation; planned vs published content needs clarity. | Use varied but orderly roadmap composition; explicitly label Day 1 pilot and later lessons planned. |
| F8 | P2 | Lesson navigation | Orientation and reading continuity need improvement. | Active section, completion state, next/previous context and visible competency outcome. |
| F9 | P2 | Settings/progress | Reset appears in both top bar and settings. | Keep reset in settings only, require confirmation, explain browser-local progress. |
| F10 | P2 | Feedback | Copy, quiz and progress feedback need consistency and accessibility. | Use one feedback pattern; aria-live quiz feedback; clipboard fallback; clear planned/empty states. |
| F11 | P2 | CSS maintainability | Appended overrides create cascade conflicts and missed theme coverage. | Organise tokens, base, layout, components, states, responsive and themes. |
| F12 | P3 | Motion | Motion does not consistently reinforce learning context. | Restrained 150–250ms transitions; honour prefers-reduced-motion; avoid decorative choreography. |

## Provisional Nielsen heuristic scores

Source-informed review only; not live-browser verified.

| # | Heuristic | Score / 4 | Next-point work |
|---|---|---:|---|
| 1 | Visibility of system status | 3 | F8, F10 |
| 2 | Match system / real world | 3 | F3, F7 |
| 3 | User control and freedom | 2 | F5, F9 |
| 4 | Consistency and standards | 2 | F1, F5, F11 |
| 5 | Error prevention | 2 | F9, F10 |
| 6 | Recognition rather than recall | 3 | F4, F8 |
| 7 | Flexibility and efficiency | 3 | F4, F8 |
| 8 | Aesthetic and minimalist design | 2 | F1, F2, F3 |
| 9 | Error recovery | 2 | F9, F10 |
| 10 | Help and documentation | 3 | F2, F8 |

**Provisional score: 25/40.** This is not a detector-backed or browser-verified score.

## User journeys

**New learner:** understands course promise and duration, scans six phases, starts Day 1, sees objectives/time/prerequisites, completes Concept → Application → Exercises → Quiz, and understands competency.

**Returning learner:** sees saved progress and resume action, knows current phase/lesson, resumes without losing section progress, and adjusts display preferences independently of learning progress.

**Accessibility-sensitive learner:** enlarges text, reduces motion, navigates by keyboard, identifies active states without color alone, and reads comfortable line lengths in both themes.

## Taste implementation direction

### Visual language
- Deep ink / graphite dark theme and warm near-white light theme.
- Retain mint/sage accent for primary actions, active navigation and positive progress.
- Use a distinctive display face and highly legible sans-serif body face, with licensed web fonts and system fallbacks.
- Consistent 4/8px spacing scale and three-tier radius system.
- Use whitespace and surface contrast; avoid generic AI-purple gradients and excessive glassmorphism.

### Homepage structure
1. Header: wordmark, Overview, Curriculum, Glossary, theme and settings.
2. Editorial split hero: “Build the engineering behind useful AI.” Explain the 90-day path. Primary CTA Start Day 1; secondary CTA Explore roadmap.
3. Course facts: 90 days, six phases, beginner-first, project-oriented.
4. Outcomes: backend APIs, LLM applications/RAG, evaluation, deployment and portfolio.
5. Learning method: Concept, Application, Exercises, Quiz.
6. Roadmap: six phases with exact day ranges and concise focus.
7. Pilot callout: Day 1 available; later Phase 1 lessons in progress. Never imply all lessons are published.
8. Closing CTA and concise footer.

### Curriculum view
Preserve phase names, day ranges and focus text exactly. Show grounded statuses only. Use phase detail layout with objective and day list. Make the first available lesson obvious.

### Lesson view
Keep the four sections and current data model. Use a 60–75ch article column and optional compact contents rail. Keep objectives, prerequisites, duration and competency easy to find. Code blocks scroll horizontally; copy is keyboard accessible. Hints/solutions use accessible disclosure controls. Quiz feedback is announced accessibly. Section completion is distinct from quiz correctness and lesson completion.

### Settings
Theme: Dark / Light (system can be added if clean). Reading size: Comfortable / Large. Motion: Standard / Reduced. Density: Comfortable / Compact. Reset progress remains in settings only, with confirmation and a warning that browser-local data will be cleared. Persist preferences separately from progress.

## Acceptance criteria
- Homepage communicates course, audience, duration, outcomes and pilot status within the first two scrolls.
- Overview, Curriculum and Glossary remain in top navigation.
- Both themes cover all components without unreadable states.
- Text is comfortably readable on laptop and mobile.
- Settings are labelled, keyboard accessible and persistent.
- Reset is only in settings and requires confirmation.
- Six-phase roadmap and exact day boundaries are preserved.
- Planned lessons are not presented as available.
- Four-section lesson model and progress functionality remain intact.
- Check 320px, 390px, 768px, 1024px and 1440px layouts.
- Check keyboard navigation, focus, contrast and reduced motion.
- No console errors, horizontal overflow or dead actions.
- Run JavaScript syntax and repository quality workflows.
- Capture homepage, curriculum, Day 1, light mode and mobile screenshots.

## Guardrails
Do not rewrite course content or alter the six-phase / 90-day roadmap. Do not invent testimonials, student numbers, placement outcomes or certification claims. Do not add login, cloud sync, payments or backend services. Do not convert to React or add dependencies without clear reason. Do not replace Day 1 with placeholder copy.

## Handover checklist
1. Inspect current index.html, styles.css, app.js and data/curriculum.js.
2. Audit before implementation; preserve working behaviour and data.
3. Establish one token system and refactor CSS rather than stacking overrides.
4. Implement homepage, navigation, typography, themes, settings and lesson readability in that order.
5. Verify all primary journeys and breakpoints.
6. Report changed files, screenshots reviewed, checks run, limitations and unresolved defects.

**Implementation owner:** Taste  
**Review owner:** Impeccable  
**Content truth owner:** Academy instructional design standard
