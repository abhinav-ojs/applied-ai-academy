# Applied AI Applications Engineer Academy

A static, beginner-friendly learning website for a practical 90-day Applied AI & Solutions Engineering learning path. It is designed to be hosted free with GitHub Pages and requires no build system, package manager, or backend.

## What's included

- A homepage introducing the course, six phases, study method, and prerequisites.
- A course workspace with six chronological phases and 90 day entries.
- Expand-all and collapse-all controls for the phase navigator.
- Four published Day 1–4 lessons, each divided into Theory, Practical Application, Exercises, and Quiz.
- Local-browser progress tracking for completed lessons and exercise checkboxes.
- Responsive layout for desktop and mobile.

## Preview locally

1. Download and extract the project folder.
2. Open a terminal in the extracted folder.
3. Run a local web server:

   ```powershell
   py -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

On Windows 11, you can instead double-click `start-local.bat` to start the server and open the homepage.

You can also open `index.html` directly, but a local web server is recommended because course lessons are loaded as separate HTML files with `fetch()`.

## Publish with GitHub Pages

1. Create a **new public repository** named `ai-applications-engineer-academy` under your GitHub account. Do not reuse an existing project repository.
2. Upload the contents of this folder to the repository root (not the outer folder itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After GitHub Pages finishes publishing, the site URL will be:

   `https://YOUR-GITHUB-USERNAME.github.io/ai-applications-engineer-academy/`

A `.nojekyll` file is included so GitHub Pages serves the static project as-is.

## Course structure

The curriculum index lives in `data/curriculum.js`. Lesson files live in `content/phase-N/day-NN.html`. The six-phase roadmap is:

1. Foundations — Days 1–14
2. Backend Engineering — Days 15–28
3. LLM Applications & RAG — Days 29–49
4. Evaluation & Reliability — Days 50–63
5. Deployment & Automation — Days 64–77
6. Portfolio & Interviews — Days 78–90

Only Days 1–4 are currently marked as published. All remaining days are clearly marked as planned until their lessons have been authored and reviewed.

## Publishing a new day: the `Dump Day X` rule

New lessons must be appended only after the user explicitly issues `Dump Day X`.

For each new day:

1. Create a new `content/phase-N/day-NN.html` file. Do not overwrite a previous lesson.
2. Use the four section identifiers already used by the site: `theory`, `practical`, `exercises`, and `quiz`.
3. Teach from first principles; include detailed explanations, worked examples, implementation steps, likely mistakes, debugging guidance, practical engineering context, exercises, quiz explanations, and trusted source links.
4. Update the matching day entry in `data/curriculum.js` from `planned` to `published`, adding its title, file path, and estimated study time.
5. Test the new lesson in the browser and preserve all existing lesson files.
6. Commit the new file and curriculum update together with a descriptive Git commit message.

### Lesson quality standard

A lesson is a teaching chapter, not a summary. The learner should be able to explain, implement, debug, and apply the subject independently after completing it. Do not use unexplained jargon or skip intermediate reasoning steps. Quizzes must give feedback and explanations, and exercises should progress from guided practice to independent work.

## Progress and privacy

Lesson completion and exercise checkboxes are stored in `localStorage` in the current browser. This first version does not send learning activity to a server or synchronize progress across devices. Clearing browser data will clear this progress.

## Notes about the first four days

The preserved learning record confirms Day 1's Windows/Python/VS Code/Git setup and Python fundamentals, Day 2's terminal practice and project folder/file creation, and that Days 3 and 4 had been started in the original sequence. The exact original Day 3 and Day 4 lesson titles were not available in the retained notes, so their current topics (Python data/types/collections, followed by conditions/loops/functions) are a clearly stated reconstruction of the natural foundations sequence rather than a claim to reproduce verbatim historical lesson text.
