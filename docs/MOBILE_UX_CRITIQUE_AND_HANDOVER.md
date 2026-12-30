# Mobile UX Critique and Handover Plan

**Project:** Applied AI Engineering Academy  
**Target:** Mobile web experience, all routes with priority on Learning Studio  
**Review date:** 2026-12-31  
**Review mode:** Operate (navigation/progress/settings) + Read (lesson experience)  
**Status:** Mobile UX implementation committed; real-device and rendered-browser verification remain open.

## 1. Executive assessment

The Academy has a coherent visual identity and a strong four-section lesson model. Its mobile experience, however, still carries too much desktop application structure into a narrow, touch-first environment.

The next iteration should be a refinement, not a redesign. Preserve the Academy's Manrope typography, blue-led palette, six-phase curriculum, lesson content, four-section order, routes and local progress model. Prioritise reliable navigation and reading focus over decorative changes.

**Design health score: 24/40 — needs focused refinement.**

This is a source-and-screenshot assessment, not a fresh browser/device audit. The supplied screenshots and recording show the reported mobile issues, but some were captured before the latest source changes.

## 2. Evidence and limitations

Reviewed:
- User-supplied mobile screenshots and screen recording.
- Current `main` branch source: `index.html`, `styles.css`, `app.js`.
- `AGENTS.md`, `docs/DESIGN_AND_READING_EXPERIENCE.md`, `docs/INSTRUCTIONAL_DESIGN_STANDARD.md`, `docs/LESSON_AUTHORING_PLAYBOOK.md`, and `docs/ASSESSMENT_AND_QA.md`.

Not performed:
- No live browser inspection or fresh screenshots.
- No real-device touch testing on Android or iOS.
- No keyboard/screen-reader test.
- No Impeccable detector CLI run; the local CLI/runtime is unavailable in this session.
- No claim that current Pages deployment reflects the latest source.

The mobile drawer scroll issue is therefore treated as a reported, unresolved defect even though current CSS contains dedicated scroll rules. It must be reproduced and fixed on device, not declared solved from CSS inspection.

## 3. Implementation update — 2026-12-31

The first implementation pass has been committed to `main`. It addresses the source-level defects and layout concerns from F1–F7 without changing lesson content, curriculum data, route structure or the progress storage key.

### Implemented

- **Drawer containment and scroll:** the mobile drawer is explicitly viewport-bounded below the Academy header. The phase list is the only vertical scroll region; its heading and footer remain outside it. Opening the drawer fixes the body in place while recording the previous scroll position; closing restores that position. The header remains fixed while the drawer is open.
- **Drawer layering and semantics:** the drawer surface is opaque and above a separate backdrop. On mobile/tablet it receives modal-dialog semantics; the main content and unrelated header controls become inert while open. The existing Escape handling and focus trap remain in place, and focus returns to the menu button when requested.
- **Progressive lesson entry:** the full Learning Studio map is now inside a native disclosure. It is expanded on desktop and collapsed on mobile, where a compact Day/progress summary remains visible. Learners can expand it to access the full four-section map.
- **Sticky lesson navigation:** the mobile title and four-section rail share explicit offsets below the global header. Section headings receive a matching scroll margin. Desktop continues to hide the compact mobile rail.
- **Global navigation:** mobile uses five equal destination slots with 44px minimum link height, wrapping labels instead of squeezing them into a horizontal strip. Brand, menu and utility controls remain in the first row.
- **Responsive preservation:** mobile lesson body copy remains 16px; existing theme tokens, curriculum, routes and progress key remain unchanged.

### Verification status

- GitHub Actions quality workflow: awaiting result for the latest source commit at the time of this update.
- GitHub Pages deployment: awaiting result for the latest source commit at the time of this update.
- JavaScript syntax and highlight validation: delegated to the repository quality workflow.
- Source-level review: completed for the changed drawer, lesson progress markup, responsive overrides and asset cache versions.
- Browser rendering, Android/iOS touch scrolling, orientation, keyboard/screen-reader and 200% zoom checks: **not yet performed**.

The drawer's scroll containment is implemented in source but must not be described as physically verified until touch testing confirms it on target devices. The same distinction applies to sticky overlap, actual contrast and layout at the acceptance widths.

## 4. Design health score

| Nielsen heuristic | Score | Main reason |
|---|---:|---|
| Visibility of system status | 2/4 | Progress exists, but drawer and active-navigation feedback need reliable behaviour. |
| Match with the real world | 4/4 | Labels and the Concept → Application → Exercises → Quiz sequence are understandable. |
| User control and freedom | 2/4 | Drawer scrolling and background-scroll isolation remain unresolved in the reported experience. |
| Consistency and standards | 2/4 | Responsive navigation has had desktop/mobile visibility conflicts; mobile still inherits desktop structures. |
| Error prevention | 2/4 | Interaction states need stronger safeguards and clearer behaviour. |
| Recognition rather than recall | 3/4 | Lesson labels and progress are visible, but navigation context is cumbersome on a phone. |
| Flexibility and efficiency | 2/4 | Too much vertical space is spent reaching lesson content and navigating between sections. |
| Aesthetic and minimalist design | 3/4 | Identity is coherent, but mobile chrome and progress panels compete with reading. |
| Error recovery | 2/4 | Drawer and navigation edge cases need better handling and verification. |
| Help and documentation | 2/4 | Lesson content provides guidance, but controls have little contextual interface help. |
| **Total** | **24/40** | **Good visual foundation; mobile interaction and hierarchy need work.** |

## 5. Strengths to preserve

1. **Reading typography:** Manrope, clear heading levels and readable paragraph sizing make lessons feel like proper teaching chapters.
2. **Four-section lesson model:** Concept, Application, Exercises and Quiz are a manageable and memorable structure.
3. **Visual identity:** The blue-led palette, technical labels and restrained styling are appropriate for an engineering academy.

Do not rebrand the site or reduce lesson body text to make the layout fit.

## 6. Findings and fixes

### F1 — P1: Learning-path drawer does not reliably scroll independently

**Heuristic:** User control and freedom  
**Location:** Mobile drawer, `#sidebar` and `#side-phases`.

**Problem:** The reported phone behaviour is that a swipe over the expanded lesson list scrolls the lesson behind the drawer instead of scrolling the list. Current CSS gives `#side-phases` dedicated scroll rules, but that has not resolved the user's observed behaviour.

**Why it matters:** The drawer is the primary route to the curriculum. If users cannot browse it, navigation is broken.

**Fix:**
- Keep the drawer fixed to the viewport below the mobile Academy header.
- Make the phase list the one intentional vertical scroll container.
- Keep the drawer heading and bottom progress/profile area outside that scroll container.
- Reproduce touch gesture routing on real Android Chrome and iOS Safari.
- Inspect flex sizing, expanded `details` groups, parent overflow/position rules and scroll chaining. Do not assume another `overflow-y:auto` declaration is sufficient.

**Acceptance:**
- A swipe beginning over the lesson list scrolls the list.
- The page behind does not move while the drawer is open.
- The list remains scrollable with several phases expanded.
- The drawer footer remains visible and does not cover the last lesson item.

**Suggested Impeccable commands:** `adapt`, `harden`.

### F2 — P1: Drawer content loses contrast when opened

**Heuristic:** Aesthetic and minimalist design; visibility of system status  
**Location:** Drawer/backdrop stacking and surface styles.

**Problem:** In the supplied drawer screenshot, phase names and lesson titles are heavily dimmed. The drawer does not read as a clear foreground surface above the backdrop.

**Why it matters:** Users need to read lesson titles to navigate. Dimming the drawer itself makes the key content difficult to scan.

**Fix:**
- Keep the drawer surface opaque and at full opacity.
- Put the backdrop behind the drawer in a separate stacking layer.
- Give the drawer a clear surface boundary and restrained edge shadow.
- Preserve strong contrast for inactive lesson links, phase labels and the current lesson.
- Check both themes.

**Acceptance:** Opening the drawer darkens the page behind it, not the drawer. Drawer text remains readable in light and dark themes.

**Suggested Impeccable commands:** `colorize`, `audit`.

### F3 — P1: Lesson introduction and progress map consume too much mobile space

**Heuristic:** Aesthetic and minimalist design; flexibility and efficiency  
**Location:** Mobile `.lesson-sidebar` and `.lesson-header`.

**Problem:** The mobile layout places the Learning Studio progress/map panel before the lesson content. It contains the day label, progress, section map and other navigation information. Combined with the global header, it pushes the teaching content down.

**Why it matters:** On a phone, the learner is usually trying to read or complete the current section. They should not have to pass a large progress dashboard every time they enter a lesson.

**Fix:**
- Keep lesson identity and a compact progress summary near the top.
- Convert the full progress/map panel into a compact expandable “Lesson progress” area, or a smaller summary card with a clear way to open the full map.
- Avoid showing the same four section links in multiple places at once.
- Keep full progress detail available without making it the first large block in the reading flow.

**Acceptance:** At 390px width, a learner can see the lesson title and begin the first section without scrolling through a large navigation card.

**Suggested Impeccable commands:** `distill`, `layout`.

### F4 — P1: Sticky lesson title and section navigation need one coordinated hierarchy

**Heuristic:** Consistency and standards; visibility of system status  
**Location:** `.lesson-title-pin` and `.lesson-mobile-tabs`.

**Problem:** The compact four-section navigation is a useful mobile pattern, but the title and section controls can become two stacked sticky layers. Their combined height reduces the visible reading area. The active state must stay synchronised with the section the learner is reading.

**Fix:**
- Treat the sticky title and section controls as one coordinated mobile navigation system.
- Keep the lesson title compact and visually distinct.
- Use a clearly selected section state, not only a subtle background change.
- Ensure section jumps land below the complete sticky stack.
- Hide the compact navigation on desktop; the desktop Learning Studio map should remain the only desktop lesson map.
- Confirm active state updates for section buttons, section links and scroll-based navigation.

**Acceptance:** No overlap with the global header; no section heading hidden behind sticky controls; active section always matches the learner's current section.

**Suggested Impeccable commands:** `adapt`, `polish`.

### F5 — P2: Global mobile navigation is cramped and consumes vertical space

**Heuristic:** Flexibility and efficiency  
**Location:** `.topbar`, `.top-nav`, `.top-nav-link`.

**Problem:** The header uses two rows: brand and utility controls, then five destination labels. All destinations are visible, but labels are small and the header occupies a substantial amount of vertical space.

**Fix:**
- Keep brand, menu and utility controls in the first row.
- Give the five destinations a more intentional mobile treatment: a horizontally scrollable destination strip with comfortable tap targets, or another carefully designed mobile navigation pattern.
- Do not reduce text size to force all items into a narrow row.
- Keep the active destination obvious and preserve access to all five routes.

**Acceptance:** At 320px, 360px and 390px widths, labels do not collide or clip, and each destination has a touch target of at least 44px.

**Suggested Impeccable commands:** `adapt`, `layout`.

### F6 — P2: Navigation layers compete with lesson reading

**Heuristic:** Aesthetic and minimalist design  
**Location:** Lesson entry, progress card, lesson title and section controls.

**Problem:** Multiple navigation layers surround the lesson: global navigation, learning-path access, progress information and section navigation. Each is understandable alone, but together they compete with the teaching content.

**Fix:**
- Establish priority: global destination → lesson identity → current section → lesson content.
- Keep progress secondary to the current teaching task.
- Use progressive disclosure for secondary information.
- Keep section controls visually distinct but restrained.

**Acceptance:** A learner can identify the lesson, current section and primary content without interpreting several competing panels.

**Suggested Impeccable command:** `distill`.

### F7 — P2: Drawer needs a complete interaction and accessibility contract

**Heuristic:** User control and freedom; error prevention  
**Location:** `openSidebar()`, `closeSidebar()` and drawer/backdrop controls.

**Problem:** Source supports opening, closing, Escape handling and focus return. A complete mobile drawer should also prevent keyboard focus from escaping behind it, restore focus predictably, and handle viewport/orientation changes.

**Fix:**
- Add a focus trap or use an appropriate accessible dialog/drawer pattern.
- Make the backdrop close the drawer and make the close action discoverable.
- Restore focus to the menu button after closing.
- Test Escape, browser Back, route selection and orientation changes.
- Ensure background content is not interactable while the drawer is open.

**Acceptance:** Keyboard and screen-reader users can open, navigate, close and return from the drawer without losing context.

**Suggested Impeccable commands:** `harden`, `audit`.

### F8 — P2: Responsive behaviour needs full mobile and tablet verification

**Heuristic:** Consistency and standards  
**Location:** All views, especially Curriculum, Glossary, Portfolio and Learning Studio.

**Problem:** The stylesheet contains historical and appended media-query rules. The final CSS layer takes precedence in several places, so source inspection alone cannot guarantee consistent rendering across widths and themes.

**Fix:**
- Review each main route at 320px, 360px, 390px, 430px and 768px.
- Check portrait and landscape.
- Check light and dark themes.
- Test wide code blocks, tables, forms, long lesson titles and expanded curriculum groups.
- Remove contradictory responsive rules only when their effects are understood. Do not rewrite the stylesheet wholesale as a shortcut.

**Acceptance:** No unintended horizontal page overflow, clipped controls, overlapping sticky elements or unreadable labels at target widths.

**Suggested Impeccable commands:** `audit`, `polish`.

## 7. Cognitive-load assessment

**Result: 4 of 8 checks need attention — moderate to high.**

| Check | Result | Reason |
|---|---|---|
| Single focus | Needs work | Progress/map UI and global navigation compete with lesson reading. |
| Chunking | Pass | Four lesson sections are a good-sized group. |
| Grouping | Pass | Lesson content and progress elements are recognisable groups. |
| Visual hierarchy | Needs work | Mobile navigation and progress panels can dominate the first screen. |
| One thing at a time | Needs work | Several navigation layers appear before the learner settles into the lesson. |
| Minimal choices | Pass | Four section choices are manageable; five global destinations are at the upper edge but reasonable. |
| Working memory | Pass | Lesson and section labels are visible. |
| Progressive disclosure | Needs work | The full progress/map panel is exposed too early instead of being compacted for mobile. |

The instructional content creates necessary learning effort. The interface should not add avoidable effort on top of it.

## 8. Persona red flags

### Jordan — confused first-timer
Jordan opens Day 1 and sees a large progress panel, lesson metadata, title and multiple section controls. The four-section structure is understandable, but the distinction between global navigation, learning-path navigation and lesson-local navigation is not immediately obvious.

**Risk:** Jordan spends time interpreting the interface instead of starting the lesson.

### Casey — distracted mobile user
Casey opens the learning-path drawer, expands Foundations and tries to scroll through the lesson list. The reported behaviour scrolls the underlying lesson instead. The supplied screenshot also shows drawer text with insufficient contrast.

**Risk:** Casey cannot reliably browse the curriculum and may abandon the navigation task.

### Sam — accessibility-dependent user
Sam needs predictable focus movement, visible focus, adequate contrast and reliable drawer behaviour. Source has useful accessibility foundations, but focus containment and real mobile screen-reader behaviour have not been verified.

**Risk:** A visually usable drawer may still be difficult to operate with a keyboard or screen reader.

## 9. Implementation sequence

Do not bundle the following into one large CSS rewrite. Each stage should have its own acceptance checks.

### Stage 1 — Drawer reliability (P1)
1. Reproduce the scroll issue on a real Android phone.
2. Inspect actual scroll container dimensions and computed overflow.
3. Confirm flex sizing and scroll range with one phase expanded and several phases expanded.
4. Ensure only the phase list scrolls.
5. Fix drawer/backdrop stacking and contrast.
6. Verify body scroll lock and focus behaviour.

**Exit gate:** All F1, F2 and F7 acceptance criteria pass.

### Stage 2 — Lesson entry and reading focus (P1)
1. Reduce the initial mobile progress panel to a compact summary.
2. Keep the full progress map accessible through progressive disclosure.
3. Keep the lesson title and section controls visually distinct.
4. Coordinate sticky offsets and section scroll margins.
5. Confirm the active section state follows actual learner position and navigation.

**Exit gate:** F3, F4 and F6 acceptance criteria pass.

### Stage 3 — Global mobile navigation (P2)
1. Refine the header's two-row layout.
2. Improve the five destination labels and tap targets.
3. Check the menu and utility controls at narrow widths.
4. Preserve all routes and visible active state.

**Exit gate:** F5 acceptance criteria pass.

### Stage 4 — Responsive and accessibility QA (P2)
1. Test all six primary views: Home, Overview, Curriculum, Learning Studio, Glossary and Portfolio.
2. Test widths 320, 360, 390, 430 and 768px.
3. Test portrait and landscape.
4. Test dark and light themes.
5. Test 200% browser zoom, keyboard navigation and a mobile screen reader.
6. Test local progress persistence after navigation and refresh.
7. Check code blocks, tables, forms, long titles and expanded phase groups for overflow.

**Exit gate:** F8 acceptance criteria pass.

## 10. Mobile QA matrix

| Environment | Required checks |
|---|---|
| Android Chrome, real device | Drawer scroll isolation, backdrop, touch targets, browser chrome, page scroll |
| iOS Safari, real device | Drawer scroll isolation, overscroll, sticky elements, safe areas, touch targets |
| 320px viewport | Header labels, content width, long titles, controls, no page-level horizontal overflow |
| 360–430px viewport | Typical phone layout, lesson reading, sticky section navigation |
| 768px viewport | Tablet transition, sidebar/navigation layout, no desktop/mobile duplication |
| Landscape phone | Header height, usable reading area, drawer height and scroll |
| Light and dark themes | Text contrast, borders, active/disabled states, drawer backdrop |
| 200% zoom + keyboard | Focus visibility, navigation reachability, no clipped controls |
| Screen reader | Landmarks, menu expanded state, drawer close, active section and progress announcements |

Screenshots verify layout, not touch gestures. Drawer scrolling must be tested with real touch input. Record the device, browser and viewport used.

## 11. Release acceptance checklist

- [ ] Learning-path list scrolls independently on real Android and iOS devices.
- [ ] Background page remains stationary while the drawer is open.
- [ ] Drawer content remains fully readable above the backdrop.
- [ ] Drawer header and footer remain available while its lesson list scrolls.
- [ ] Escape/backdrop/close actions work and focus returns correctly.
- [ ] Mobile progress/map panel no longer dominates lesson entry.
- [ ] Sticky lesson title and section controls do not obscure content.
- [ ] Active section state is synchronised with the learner's current section.
- [ ] Compact mobile section navigation is hidden on desktop.
- [ ] Global mobile navigation remains legible and all routes remain reachable.
- [ ] All six views pass the responsive width and theme matrix.
- [ ] No unintended horizontal page overflow.
- [ ] Existing lesson content, six-phase roadmap, four-section sequence and `aaea-progress-v1` storage key are preserved.
- [ ] Automated quality checks and Pages deployment succeed for the exact release commit.
- [ ] Real-browser visual verification is recorded separately from source-level checks.

## 12. Non-negotiable preservation rules

- Do not modify lesson content as part of this mobile UX pass unless separately requested.
- Preserve the approved six-phase, approximately 90-day curriculum.
- Preserve Concept → Application → Exercises → Quiz.
- Preserve the Academy's established visual identity and reading standards.
- Preserve routes, local progress storage and working functionality.
- Do not claim browser/device testing or deployment without evidence.
