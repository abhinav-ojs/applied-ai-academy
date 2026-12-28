# Applied AI Engineering Academy

A beginner-friendly, industry-oriented 90-day learning platform for Applied AI Engineering.

## Roadmap
- Phase 1 — Foundations (Days 1–14)
- Phase 2 — Backend Engineering (Days 15–28)
- Phase 3 — LLM Applications & RAG (Days 29–49)
- Phase 4 — Evaluation & Reliability (Days 50–63)
- Phase 5 — Deployment & Automation (Days 64–77)
- Phase 6 — Portfolio & Interviews (Days 78–90)

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` and visit http://localhost:8000.

## GitHub Pages
A deployment workflow is included at `.github/workflows/deploy.yml`. In repository Settings → Pages, set the build and deployment source to **GitHub Actions**. A push to `main` then publishes the static site; the workflow can also be started manually.

## Structure
- `index.html` — academy dashboard
- `styles.css` — responsive design system
- `app.js` — navigation and progress
- `data/curriculum.js` — roadmap and lesson content
- `docs/INSTRUCTIONAL_DESIGN_STANDARD.md` — lesson quality standard

Progress is stored in browser localStorage and is not synced across devices.
