# Academy Implementation Log

## Current baseline
- Repository: `abhinav-ojs/applied-ai-academy`
- Default branch: `main`
- Delivery model: static site first, GitHub Pages, then dedicated hosting when needed.
- Curriculum: six phases over 90 days, matching the approved roadmap.

## Completed in the first implementation pass
- Created a responsive, dark bento-style academy dashboard with overview, roadmap, curriculum, lesson and glossary views.
- Added the six phase boundaries and focus areas to structured curriculum data.
- Created `Instructional Design Standard 1.0` for Concept, Application, Exercises and Quiz sections, depth levels and release quality gates.
- Added the Day 1 pilot lesson with beginner-oriented concepts, a guided Python/Git setup, four progressive exercises with hidden hints and reference solutions, and an eight-question quiz with answer explanations.
- Added section-level completion controls, whole-lesson completion, last-visited lesson resume, progress reset, and local browser persistence.
- Added copy-code controls and responsive navigation.
- Added a GitHub Actions quality workflow. The final quality run passed JavaScript syntax checks and required-file checks.
- Added a GitHub Pages deployment workflow.

## Deployment handoff
The earlier Pages permission failure recorded in the initial implementation log is stale. A later GitHub Pages workflow completed successfully for the Phase 5 portfolio release. Each subsequent change must still be checked against its own Actions run before it is described as deployed. The live site is published at https://abhinav-ojs.github.io/applied-ai-academy/.

## Pilot boundary and remaining work
- Day 1 is the only fully authored pilot lesson at this point.
- Days 2–14 have a planned sequence and metadata only; they are not presented as completed lessons.
- Validate the Day 1 learning experience in a real desktop and mobile browser, including tabs, completion persistence, copy-code, quiz feedback and responsive navigation.
- Refine the pilot based on that review before authoring the remaining Phase 1 lessons to the same standard.
- Then roll the validated pattern into Phases 2–6, preserving the agreed 90-day schedule.
- Progress is browser-local (`localStorage`); accounts and cross-device sync are not implemented in this static first release.


## Final quality review — Phase 6
- Reviewed the current navigation, lesson workflow, portfolio workflow, progress persistence, settings and responsive CSS.
- Corrected collection event binding in the Learning Studio and portfolio: multi-element controls now use the all-matching-elements selector before attaching listeners. This affects lesson tabs, lesson section panels, lesson map links, hint/solution toggles, code-copy buttons and project deletion controls.
- Confirmed the current GitHub Actions quality workflow checks JavaScript syntax and required site files.
- Confirmed the Phase 5 portfolio commit's quality checks and GitHub Pages deployment succeeded.
- Browser-based desktop/mobile and assistive-technology testing remain a manual verification item; automated checks are not represented as a substitute.


## Interface refinement and responsive/accessibility pass
- Added a labelled, keyboard-operable learning-path drawer with an explicit backdrop, expanded state, Escape handling and focus return to the main content after route changes.
- Improved theme-toggle accessible name/title so it announces the action available in the newly selected theme.
- Separated destructive learning-data reset from display preferences and clarified exactly which local data is erased; display preferences remain separate.
- Added consistent visible keyboard focus styling, increased the legibility floor for small technical labels, and added reduced-motion-aware route scrolling.
- Stabilised desktop/tablet/mobile shell widths and navigation wrapping in the final responsive CSS layer.
- Corrected route rendering to use collection selectors for all multi-view, navigation and phase-group updates.
- Curriculum authoring was intentionally not changed in this pass. Day 1 remains the only fully authored lesson; the remaining roadmap is still planned/unpublished.
- Automated syntax/required-file checks and Pages deployment for the latest commit must pass before release confirmation. Browser viewport and assistive-technology checks remain outstanding and must be performed in a real browser.


## Taste design refinement — 2026-12-29
- Reworked the homepage information hierarchy: removed duplicated promotional sections and repeated calls to action; retained the programme explanation, learning method, six-phase roadmap and intended outcomes.
- Added explicit availability messaging: Day 1 is the published pilot and the remaining roadmap lessons are in development/planned. This is a presentation clarification; curriculum data and lesson content were not changed.
- Refined the shared visual system with consistent spacing, typography, surfaces, controls and a restrained blue-led accent hierarchy.
- Added a coherent final breakpoint layer for desktop, tablet and mobile layouts, including navigation, homepage grids, lesson reading and portfolio forms. Historical media rules remain earlier in the stylesheet; final rules take precedence where they overlap.
- Preserved existing routes, local progress model (aaea-progress-v1), theme controls, settings and all lesson data.
- This is a source-level implementation. Real-browser viewport, zoom, keyboard and screen-reader validation remains outstanding.


## Shared layout and navigation overhaul — 2026-12-29
- Source audit identified a primary width defect: the main content was assigned a permanent `calc(100% - 272px)` width even while the learning sidebar was hidden. This left an unused right-side strip on the public/home views.
- The main application shell now uses the full available viewport when the sidebar is hidden, and reserves the sidebar width only while the course workspace is active.
- Removed the unconditional legacy width subtraction and unified the page-view container around a shared responsive maximum width of 1760px.
- Removed the narrower page-specific content caps as the final shared container now governs Home, Overview, Curriculum, Glossary, Portfolio and Learning Studio.
- Rebuilt the global header layout with a consistent grid, larger brand mark, 15–16px desktop navigation, larger utility controls and a dedicated tablet/mobile navigation row.
- Expanded Glossary and Portfolio grids to use available desktop width, and standardized the full-width Curriculum and Overview content regions.
- Kept lesson reading measure constrained independently from the wide application shell.
- Preserved `app.js`, `data/curriculum.js`, lesson content, route behavior and local progress key `aaea-progress-v1`; no lesson or application logic files were modified.
- Automated browser viewport, 200% zoom, keyboard, screen-reader and visual rendering checks have not been run in this environment. These remain required before describing the redesign as visually verified.

## Phase 1 lesson publication — Day 7
- Authored and published Day 7, “Working with files and paths”, with first-principles coverage of paths, pathlib, relative and script-anchored paths, UTF-8 text, read/write/append modes, context managers, file-size considerations and filesystem errors.
- Added a guided file-based batch report lab, sample input, 4 progressive exercises, 8 quiz questions, checkpoints, troubleshooting and independent experiments.
- Kept the lesson aligned with the Day 5 function decomposition and Day 6 module organisation progression. The guided lab is a single-file application so the file-handling concepts remain the instructional focus; the data and generated report are separate files.
- Executed the guided application in a temporary local directory using the sample input. It completed successfully and produced the documented four-record summary (2 review items; average 0.84).
- Source was committed to `main`. GitHub Actions quality and Pages deployment for the final Day 7 curriculum commit must be checked separately; browser-rendered visual verification remains outstanding.


## 2026-12-29 — Day 7 emphasis correction and Day 8 publication

- Added three selective yellow focus highlights to Day 7 for destructive write mode, context-manager cleanup, and the time gap between checking a path and opening it. Existing explanatory content was preserved.
- Clarified the shared Python code-token styling so string literals cannot inherit a background highlight; string tokens retain the established warm text colour. This addresses the confusing visual treatment of `"__main__"` in Day 6.
- Authored and published Day 8, **Exceptions and defensive programming**, with a full Concept → Application → Exercises → Quiz progression, nine objectives, ten concept sections, guided file-processing lab, four progressive exercises and nine quiz questions.
- The Day 8 lab uses a custom `RecordFormatError`, specific exception handlers, exception chaining, an explicit success path and visible unexpected defects. Its project tree and single-file implementation are aligned.
- Updated the asset cache token to `day8-exceptions-20261229-1`.
- Commit sequence: curriculum `55d8aac983c81e326723ae45a6d85fa120ad4804`; code-token CSS and cache-bust commits recorded separately in Git history.
- Validation status: source/schema review and content alignment completed. Automated execution of all Day 8 examples, browser-rendered visual review, and Pages deployment status still require confirmation; no claim of those checks is made here.


## 2026-12-30 — Focus-highlight parsing and validation

- Fixed `richText()` so inline code is protected before focus-highlight parsing. Comparison operators such as `==` inside backticks can no longer be interpreted as yellow-highlight delimiters.
- Corrected Day 2 comparison-operator prose to mark operators as inline code, and corrected a Day 3 code walkthrough so the snippet is explicitly formatted as code.
- Added `scripts/check-highlights.js` to reject unmatched and empty focus-highlight markers in curriculum prose while excluding code/solution fields and inline-code spans.
- Added the validator to the Academy quality workflow and refreshed the asset cache token to `highlight-validation-20261230-1`.
- The existing Day 1–8 focus highlights were otherwise preserved, including the three Day 7 principles. No new decorative highlights were added.
- Validation status: repository source changes are committed. The automated quality workflow and GitHub Pages deployment triggered by these commits must complete before their results can be reported. Browser-rendered verification remains outstanding.


## 2026-12-30 — Learning Studio navigation refinement
- Removed duplicate four-section navigation treatments from the lesson header and horizontal tab row. The right-hand Learning Studio lesson map is now the single canonical section navigator; the section completion count and progress bar remain in that rail.
- Moved the Learning Studio rail to the right on desktop and tablet, with a sticky, independently scrollable rail. On narrow screens it moves below the lesson content to preserve reading flow.
- Section-map selection now activates the requested section and scrolls its heading to the top of the reading area, accounting for the global header and compact sticky lesson title.
- Added a compact sticky lesson-title strip that appears after the full lesson header scrolls out of view.
- Preserved all four lesson sections, lesson content, completion controls, active-section persistence and the existing progress storage key.
- Updated asset cache tokens for the renderer and stylesheet. Source-level implementation only; browser rendering, viewport, keyboard and assistive-technology checks remain outstanding.


## 2026-12-30 — Academy identity and learning-path navigation
- Replaced the inconsistent letter-based header and sidebar marks with one shared geometric Academy symbol, stored as a reusable SVG asset. The mark uses the established blue-and-amber palette and contains no text so it remains legible at small sizes.
- Unified logo sizing and alignment in the sidebar and global header; preserved the existing Academy wordmark and naming.
- Rebuilt the sidebar's learning-path heading with a keyboard-operable Expand all / Collapse all control. Mixed phase states resolve to Expand all; activating the control opens or closes every phase together.
- Made the phase-and-lesson list the independently scrollable middle region of the fixed-height sidebar. Brand/header and learner progress/profile areas remain anchored; scrolling is contained within the lesson list and uses a visible, restrained scrollbar.
- Preserved native details/summary phase disclosure, automatic opening of the current phase, all lesson links, curriculum data, lesson content and progress storage key `aaea-progress-v1`.
- Updated application and stylesheet cache tokens. No curriculum or lesson data was modified.
- Validation: source-level review only. Browser rendering, viewport, keyboard and assistive-technology testing remain outstanding; deployment must be confirmed from the corresponding GitHub Actions run.


## 2026-12-30 — Overview phase emphasis and lesson navigation repair
- Removed the positional styling that highlighted both the first and fourth roadmap cards. The Overview now marks only the phase containing the next available lesson as current; other phases retain the neutral card treatment.
- Corrected collection selector usage in the navigation and Learning Studio code. Multi-element loops now use the all-elements selector rather than the single-element selector. The previous mismatch threw during initial sidebar rendering, before global route listeners could be registered, preventing lesson links from opening.
- Corrected the same selector mismatch for lesson section navigation, phase disclosure updates, progress rendering and other multi-element control collections.
- Kept lesson availability rules, all lesson content, phase boundaries and local progress data unchanged.
- Validation status: source-level corrections committed; quality workflow and Pages deployment must complete. Browser-based click-through and rendered visual verification remain outstanding.


## 2026-12-30 — Lesson reading focus and persistent title
- Increased the desktop separation between the fixed learning-path navigation and the lesson reading column, and increased the separation between lesson content and the Learning Studio section rail.
- Reworked the lesson title pin from a zero-height sticky element into a 44px sticky row with a negative bottom margin. This keeps the title row in the lesson column's scroll context while avoiding a permanent blank gap in the document flow.
- Kept the title visibility controlled by the existing lesson-header IntersectionObserver and retained the responsive mobile layout.
- Updated the stylesheet cache key. Lesson content and progress storage remain unchanged.
- Validation status: source change committed; automated checks, Pages deployment and rendered browser verification are pending.


## 2026-12-30 — Full-width navigation and lesson focus refinement
- Moved the global navigation header out of the content column so it spans the full application width. The learning-path sidebar now begins below the global navigation rather than carrying a second Academy logo/brand.
- Kept the learning path as a left-side navigation rail below the navbar, with its own bounded scrolling region and expand/collapse control.
- Doubled the desktop lesson-column inset relative to the previous spacing, creating a clearer visual buffer from the learning-path rail. The responsive tablet and mobile rules use smaller, intentional insets.
- Increased the compact sticky lesson-title typography from 14px to 18px on desktop (16px on narrow screens), with a taller sticky row for legibility.
- Added a persistent current-lesson treatment to the corresponding day link in the learning-path panel, including an accent edge and accessible current-page state.
- Preserved the lesson content, four-section structure, availability rules, and existing progress key `aaea-progress-v1`.
- Validation: source-level review only. Browser layout, sticky behaviour, responsive widths, keyboard operation, automated checks and deployment remain to be confirmed.


### Follow-up implementation correction
- Corrected the active lesson and phase navigation loops to use collection selectors, avoiding a single-element query result being treated as an array.
- Made current lesson matching use the explicit day number in the lesson link, avoiding an escaped-regex ambiguity in the route state update.


## 2026-12-30 — Learning-path visual hierarchy and page-canvas correction
- Diagnosed the blank left gutter on non-lesson pages: the final shared layout rule reserved 272px for the hidden lesson sidebar on every route. The main canvas now uses the full viewport on Home, Overview, Curriculum, Glossary and Portfolio; only Learning Studio reserves the rail width.
- Refined the learning-path panel into a quieter navigation rail: softened surface contrast, reduced phase/lesson typography and control weight, replaced the heavy active-lesson outline with a restrained accent edge, and simplified the streak/profile footer.
- Reworked curriculum lesson rows so availability appears beside each lesson title instead of in a distant column. Removed the duplicated phase availability label and tightened the phase header, count strip and row rhythm.
- Preserved curriculum ordering, lesson availability, navigation targets, the six-phase structure, and progress storage key `aaea-progress-v1`.
- Validation: source-level review only; no browser rendering, keyboard, responsive theme, or automated workflow result is claimed in this change.


## 2026-12-30 — Sticky phase navigation and lesson workspace hierarchy
- Made each phase summary sticky within the independently scrollable learning-path list. As learners scroll lesson links, the current phase header remains visible; the next phase header takes over when its section reaches the top of the list.
- Increased contrast for the active phase using a stronger raised surface, clear accent edge and higher-weight phase title. Inactive phases remain subdued.
- Grouped the streak and learning-workspace profile into a distinct footer card beneath the scrollable phase list, separating persistent account/progress controls from curriculum navigation.
- Restyled the compact sticky lesson title with a more substantial raised surface, stronger contrast, an accent edge and larger type so it reads as a contextual title rather than a floating notification.
- Corrected a malformed collection-selector token in sidebar rendering that would otherwise interrupt phase disclosure event registration.
- Preserved lesson content, phase/day sequence, four-section lesson contract and progress key `aaea-progress-v1`.
- Validation: source-level review only. Automated workflow, responsive rendering, sticky-scroll interaction, keyboard checks and Pages deployment remain to be confirmed.


## 2026-12-30 — Day 9: Data formats: JSON and CSV

- Published the complete Day 9 lesson in Phase 1 without changing the six-phase, 90-day roadmap or the four-section lesson contract.
- Concept covers serialization/deserialization, JSON types and Python mappings, JSON file/string APIs, syntax versus schema validation, CSV headers/quoting, DictReader/DictWriter, format selection and a layered import-transform-export design.
- Application builds a dual-format batch pipeline with separate loaders, shared validation and summary logic, and JSON/CSV exports. Includes malformed input handling, expected output, troubleshooting and controlled experiments.
- Added four progressive exercises and nine quiz questions. The engineering challenge asks learners to separate format adapters from a shared internal data contract.
- Used only renderer-supported teaching block types. Updated the asset cache token to `day9-json-csv-20261230-1`.
- Source-level validation: lesson schema contains the four required sections, four exercises, nine quiz questions and supported teaching blocks; focus-highlight markers are balanced. Automated quality checks, execution of the complete application, browser rendering and Pages deployment remain to be confirmed.


## 2026-12-30 — Homepage refresh route initialisation fix
- Diagnosed the homepage failing to load on refresh: the shared application script called `forEach`, `some` and `every` on results from the single-element query helper (`querySelector`) instead of the collection helper (`querySelectorAll`). The first failure occurred during sidebar rendering, before the initial route was navigated, so the default Home route was never activated.
- Corrected every collection operation in `app.js` to use the all-elements selector helper, including sidebar, progress, navigation, portfolio and lesson section bindings. Corrected the phase-group collection used by the Expand all / Collapse all control as well.
- Preserved the default Home route, hash routes, all lesson content, curriculum data and local progress key `aaea-progress-v1`.
- Updated the application script cache token so browsers request the corrected file.
- Validation: source-level selector audit confirms no remaining collection methods are called directly on the single-element query helper. Automated quality workflow, browser refresh/navigation and Pages deployment remain to be confirmed.


## 2026-12-30 — Glossary coverage refresh
- Diagnosed the stale Glossary: the renderer already reads `ACADEMY.glossary`, but the curriculum data contained only eight foundational terms from the initial environment lesson. No lesson-driven glossary update mechanism existed.
- Expanded the maintained glossary to 38 alphabetically organised terms covering the published Phase 1 lessons through Day 9, including Python types and collections, control flow, functions, modules, filesystem concepts, exceptions, JSON and CSV.
- Kept the existing glossary renderer and two-item term/definition data shape unchanged; no new UI or dependency was introduced.
- Updated the curriculum script cache key so browsers request the revised glossary data.
- Validation: source-level check confirmed the glossary data shape remains an array of term/definition pairs and contains 38 entries. Automated workflow, browser rendering and Pages deployment remain to be confirmed.


## 2026-12-30 — Glossary aligned to published lessons
- Re-audited the curriculum data: Days 1–9 are complete; Days 10–14 are still lesson stubs and were not used as sources for glossary entries.
- Expanded the glossary from 38 to 74 entries and sorted terms alphabetically. The additions cover development environment and command-line concepts, Python expressions and core types, sequence access, function documentation and side effects, file modes and encoding, exception diagnostics, and Git workflow terminology taught in Days 1–9.
- Retained the existing term/definition pair schema and renderer. Updated the curriculum script cache key.
- Validation: curriculum parse and lesson availability audit confirmed nine published lessons (Days 1–9), five unpublished stubs (Days 10–14), and 74 glossary entries with two string fields each. Browser rendering, automated workflow completion and Pages deployment remain unverified.


## 2026-12-30 — Mobile navigation and curriculum layout repair
- Rebuilt the mobile header into a clear three-part first row (menu, compact Academy identity, display/settings controls) and a visible two-row, three-column navigation grid. All five destinations, including Portfolio, are now discoverable without horizontal scrolling.
- Kept the hamburger explicitly visible on mobile and raised the learning-path drawer and backdrop above page content. The drawer begins below the full mobile header and retains its independent scrolling.
- Reasserted a constrained three-column curriculum lesson-row grid at mobile widths, with explicit placement and wrapping for day, lesson copy, availability and completion state. This prevents the lesson title/subtitle from collapsing into a narrow column.
- Tightened mobile phase summaries and availability spacing while preserving the desktop curriculum layout, all route targets, lesson availability, content and progress storage.
- Updated the application cache token. Source-level implementation only; real-device browser, touch, viewport and deployment verification remain outstanding.


## 2026-12-30 — Mobile layout and menu startup hotfix
- Reproduced the reported mobile defects from the supplied screenshot: the Curriculum lesson-copy column was effectively collapsed, the two header action buttons overlapped the Academy tagline, Portfolio was outside the visible one-row navigation, and the hamburger drawer did not open.
- Root cause for the inactive hamburger: `updateSidebarExpandControl()` used the single-element selector helper (`querySelector`) and then called `every()` on its result. This throws during initial sidebar rendering before the menu click handler is registered. Changed it to the collection helper (`querySelectorAll`).
- Rebuilt the mobile header with a fixed first-row control layout and a two-row, three-column navigation grid. The five destinations are visible without horizontal scrolling; the tagline is hidden on narrow screens to avoid collision with theme/settings controls.
- Reasserted explicit mobile grid placement for Curriculum lesson rows: day in column one, title/description/availability in column two, and state in column three. Added width constraints and wrapping to prevent the content column from collapsing.
- Kept the learning-path drawer below the complete mobile header, above the page content, with an explicit backdrop and independent vertical scrolling.
- Bumped both CSS and JavaScript cache tokens so mobile browsers fetch the corrected assets rather than reusing the previous mobile layout and startup code.
- Preserved curriculum order, lesson content, availability rules, four-section lesson structure and progress key `aaea-progress-v1`.
- Validation: source-level selector audit reports no collection methods called on the single-element selector helper. Responsive browser rendering, physical-device touch tests and Pages deployment remain pending.


## 2026-12-30 — Mobile Learning Studio and navigation redesign
- Replaced the crowded three-row mobile header composition with a compact two-row shell: one identity/actions row and one five-destination navigation row. All five destinations remain visible, including Portfolio, without a horizontally scrolling nav.
- Rebuilt the mobile Learning Studio progress panel as a compact progress summary with a two-column, two-row section map. Desktop lesson-map layout is unchanged.
- Corrected the sticky lesson-title observer to use the current CSS navigation-height token instead of a fixed 92px offset. The mobile sticky title now sits directly below the compact global header, uses a readable 18px treatment and remains above lesson content.
- Increased mobile lesson section scroll offsets so selecting Concept, Application, Exercises or Quiz positions the heading below the persistent header and title bar.
- Refined mobile lesson title and introduction typography while preserving the lesson body reading hierarchy, curriculum data, four-section order, lesson content and local progress key `aaea-progress-v1`.
- Bumped CSS and JavaScript cache tokens to `mobile-studio-refine-20261230-1`.
- Validation status: source-level review of layout, selector targeting, observer offset and preserved lesson structure completed. Automated workflow, 320px/390px browser rendering, light-theme checks, touch interaction and Pages deployment are pending; no visual verification is claimed.


## 2026-12-30 — Mobile drawer scrolling and persistent lesson navigation
- Made the mobile learning-path drawer a bounded flex column: phase navigation now owns its own vertical scroll region, while the drawer heading and progress/profile footer remain available.
- Locked background page scrolling while the drawer is open and contained touch/overscroll behaviour within the phase list. Kept the drawer surface opaque and layered it above the backdrop.
- Added a compact four-section lesson navigation row that appears below the sticky lesson title after the lesson introduction scrolls away. It reuses existing section activation and completion state, so the four-section learning model and progress semantics remain unchanged.
- Aligned the sticky lesson title and section navigation below the mobile global header; modestly reduced lesson-intro spacing without shrinking body copy.
- Preserved curriculum content, route structure and local progress key `aaea-progress-v1`.
- Updated CSS and JavaScript cache tokens to `mobile-drawer-tabs-20261230-1`.
- Validation: source-level checks and JavaScript syntax validation completed. Browser rendering, mobile touch/scroll testing, theme checks and deployment verification remain pending.


## 2026-12-30 — Mobile drawer scroll sizing and lesson navigation contrast
- Reworked the mobile drawer into an explicitly viewport-bounded panel below the Academy header. The phase list now has a zero-basis flexible scroll viewport with a forced vertical scroll range; drawer heading and footer remain fixed within the panel.
- Raised the drawer above its backdrop with an opaque isolated surface and a separate backdrop layer. Kept touch panning and overscroll containment on the phase list.
- Increased the visual separation of the sticky lesson title with a raised surface, accent edge and stronger shadow.
- Gave the sticky section navigation its own surface and separators; the active section now uses the primary accent fill with contrasting text, while inactive sections remain clearly outlined.
- Preserved lesson content, navigation state and progress storage. Updated stylesheet/script cache token to `mobile-drawer-contrast-20261230-2`.
- Validation: source review only. Mobile browser touch scrolling, screenshot rendering, theme checks and deployment verification remain pending.


## 2026-12-30 — Hide compact lesson navigation on desktop
- Corrected the compact four-section navigation visibility: it is now hidden by default at all viewport sizes and only displayed by the mobile sticky-state rule below 760px.
- Desktop continues to use the full lesson sidebar/section navigation in its intended layout; mobile sticky navigation remains available after the lesson introduction scrolls away.
- Updated asset cache token to `desktop-hide-mobile-tabs-20261230-1`.
- Validation: source-level responsive-rule inspection only; no browser visual test performed.


## 2026-12-30 — Explicit desktop guard for mobile section rail
- Added a high-specificity desktop media-query guard (min-width 761px) that force-hides `#lesson-content nav.lesson-mobile-tabs`, including any inherited display rules.
- The desktop lesson map in the right Learning Studio panel remains the only section navigation in desktop layouts; the compact sticky rail remains reserved for mobile.
- Bumped CSS/JS cache token to `desktop-section-rail-guard-20261230-2`.
- Validation: inspected generated lesson markup and responsive selectors; browser visual test remains unavailable.


## 2026-12-31 — Mobile UX implementation pass
- Implemented the mobile UX handover's first source-level pass without changing lesson content or curriculum data.
- Hardened the learning-path drawer: fixed viewport bounds below the mobile header, a dedicated phase-list scroll region, anchored heading/footer, backdrop separation, body scroll lock with scroll-position restoration, and inert background content while the drawer is modal. The header stays fixed while the drawer is open. Existing Escape handling and focus trapping are retained; dialog semantics are scoped to tablet/mobile so desktop navigation remains a complementary landmark.
- Replaced the always-expanded mobile Learning Studio map with a compact native disclosure summary. The full four-section map remains available on demand; desktop keeps the full map expanded.
- Coordinated the mobile sticky lesson title and four-section navigation offsets, increased mobile section-link targets, and preserved the desktop-only lesson map.
- Reworked the mobile global navigation into five equal destination slots with 44px minimum link height and wrapping labels, preserving every destination.
- Preserved the six-phase roadmap, lesson content, four-section order, route structure, theme tokens and progress storage key `aaea-progress-v1`.
- Updated CSS and JavaScript cache tokens to `mobile-ux-refinement-20261231-1`.
- Validation: source review completed for the changed markup, responsive rules, drawer state handling and preservation invariants. GitHub Actions quality/deployment workflows for the final commit must be checked. Real-browser rendering, Android/iOS touch gestures, screen-reader, keyboard, orientation, zoom and theme verification remain outstanding; no physical-device or visual browser verification is claimed.


## 2027-01-02 — Day 10: Testing fundamentals with pytest
- Authored Day 10 in Phase 1 without changing the six-phase, 90-day roadmap or the four-section lesson order.
- Built a complete chapter covering automated-test purpose, Arrange–Act–Assert, unit/integration/end-to-end scope, pytest discovery, virtual-environment installation on Windows, assertions, fixtures, `tmp_path`, expected exceptions, parametrization, isolation, deterministic tests, failure diagnosis and coverage limitations.
- Added a guided JSON/CSV record-processing module and pytest suite using temporary files. The lab separates validation, format adapters and summary calculation so the tests exercise observable behaviour without modifying the Day 9 project data.
- Added four progressive exercises (including a backwards-compatible contract change) and nine explained quiz questions.
- Updated the curriculum asset cache token to `day10-pytest-20270102-1`.
- Validation status at authoring: lesson data/schema and supported teaching-block types are being checked; execution of all examples, automated workflow, browser rendering and Pages deployment must be reported separately after checks. No visual or deployment verification is claimed by this entry.

- Follow-up technical validation: executed the exact guided `record_tools.py` module and complete `tests/test_record_tools.py` suite in a clean temporary project directory. Result: **13 passed**. The 13 cases include parametrized boundary and invalid-score cases. This confirms the guided application code and test suite as published; it does not claim Windows PowerShell execution or browser rendering.
- Curriculum source inspection confirmed 5 objectives, 13 concept sections, 19 supported teaching blocks, 4 checkpoints, 4 exercises and 9 quiz questions. The project tree, test filename and expected output were checked against the executed files.
- The GitHub quality and Pages deployment workflows must be checked against the final commit after this log update. Browser visual verification remains outstanding.
