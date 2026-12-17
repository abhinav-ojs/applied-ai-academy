# Applied AI Applications Engineer Academy

A practical 90-day learning workspace for building real Applied AI and Solutions Engineering capability. The course progresses from Python foundations through backend services, LLM applications, retrieval-augmented generation, evaluation, deployment and a portfolio capstone.

## Live website and source

- **Course website:** https://abhinav-ojs.github.io/applied-ai-academy/
- **Course workspace:** https://abhinav-ojs.github.io/applied-ai-academy/course.html
- **GitHub repository:** https://github.com/abhinav-ojs/applied-ai-academy

## Published course

All **90 daily lessons** are connected to the course navigator and marked as published.

| Phase | Days | Focus |
|---|---:|---|
| 1. Foundations | 1–14 | Python, files, data, functions, testing and a small CLI project |
| 2. Backend Engineering | 15–28 | HTTP, REST, FastAPI, validation, SQL, persistence and service architecture |
| 3. LLM Applications & RAG | 29–49 | Model APIs, prompting, structured output, embeddings, retrieval, tools and a grounded assistant |
| 4. Evaluation & Reliability | 50–63 | Evaluation data, deterministic tests, judges, retrieval metrics, red teaming, privacy and observability |
| 5. Deployment & Automation | 64–77 | Environments, Docker, CI, hosting, storage, workers, MLOps, hardening and launch operations |
| 6. Portfolio & Interviews | 78–90 | Project scoping, requirements, architecture, implementation, evaluation, deployment, documentation and interview preparation |

Every lesson uses the same four-part workspace:

1. **Theory** — objectives, concepts, mental models, engineering trade-offs and applied AI context.
2. **Practical application** — a runnable example, expected behaviour and debugging guidance.
3. **Exercises** — guided work, a debugging task, independent implementation and an engineering challenge.
4. **Quiz** — five questions with answer feedback and explanations.

The lessons are designed for a beginner-to-intermediate learner working approximately 3–4 hours per day. Treat the estimated time as a planning guide; spend longer when you need more practice.

## Using the website

The course is a static site hosted on GitHub Pages. No application backend or package manager is required to view the lessons.

- Open the homepage and select **Take Course**.
- Expand a phase in the left navigation and select a day.
- Move between Theory, Practical application, Exercises and Quiz.
- Mark a day complete when you have actually completed its work.
- Completion and exercise ticks are stored in the current browser's `localStorage`; they do not synchronize across devices.

## Run locally on Windows 11

1. Download and extract the repository.
2. Open PowerShell in the project folder.
3. Run:

   ```powershell
   py -m http.server 8000
   ```

4. Open http://localhost:8000.

You can also double-click `start-local.bat`. A local web server is recommended because the course workspace loads lesson files with `fetch()`.

## Repository structure

- `index.html` — homepage and six-phase overview.
- `course.html` — interactive learning workspace.
- `data/curriculum.js` — titles, phase metadata, lesson file paths and publication status.
- `content/phase-N/day-NN.html` — individual lesson content.
- `assets/css/site.css` — responsive styling.
- `assets/js/course.js` — navigation, lesson loading, quizzes and local progress.

## Deployment

GitHub Pages is configured for this repository. The live site is:

https://abhinav-ojs.github.io/applied-ai-academy/

A successful Pages deployment confirms that the site was built and published; it does not by itself prove every lesson's teaching quality. Lesson files and curriculum metadata should be reviewed together when making future changes.

## Append-only content workflow

For future additions, use the explicit instruction **`Dump Day X`** to authorize a new lesson. Do not overwrite an existing day as part of an append.

For each new day:

1. Add a new lesson under the correct `content/phase-N/` folder.
2. Include exactly one section each for `theory`, `practical`, `exercises` and `quiz`.
3. Include first-principles teaching, worked examples, implementation steps, debugging guidance, applied engineering context, progressive exercises, quiz explanations and trusted references.
4. Update the matching day in `data/curriculum.js` only after the lesson file exists.
5. Test the lesson path, tabs, checkboxes, quiz feedback and navigation.
6. Commit the lesson and curriculum change together.

## Learning record and historical notes

The retained learning record confirms the original Windows/Python/VS Code/Git setup in Day 1 and terminal/project-folder practice in Day 2. The precise historical Day 3 and Day 4 titles were not available, so the current data-types/collections and program-logic topics are a clearly stated reconstruction of the foundations sequence.

## Progress and privacy

Learning progress is stored in the browser where the course is used. It is not sent to a server. Clearing browser data will remove locally stored completion information.
