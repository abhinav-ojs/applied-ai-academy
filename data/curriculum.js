window.ACADEMY = {
  "phases": [
    {
      "id": 1,
      "name": "Foundations",
      "days": "1–14",
      "start": 1,
      "end": 14,
      "focus": "Python, files, data, functions, testing and a small CLI project",
      "icon": "⌘",
      "lessons": [
        {
          "day": 1,
          "title": "Your engineering environment",
          "subtitle": "Set up Python, VS Code, the terminal and Git with confidence.",
          "duration": "90–120 min",
          "level": "Beginner",
          "objectives": [
            "Understand the role of the editor, terminal, interpreter and version control.",
            "Verify a working Python development environment.",
            "Run and inspect your first Python program."
          ],
          "prerequisites": [
            "A Windows 11 computer and internet access.",
            "No prior programming experience is required."
          ],
          "concept": {
            "intro": "Before building software, an engineer needs a dependable workspace. Think of a workshop: tools need to be installed, organised and easy to inspect. A programming environment plays the same role. It is the collection of tools and settings that lets you write, run, debug and track code.",
            "sections": [
              [
                "The four essential tools",
                "A code editor helps you write and navigate source files. VS Code is an editor; it does not execute Python by itself. The Python interpreter reads Python instructions and runs them. The terminal is a text-based interface where you issue commands to your operating system. Git records changes to your project so you can inspect history and safely experiment."
              ],
              [
                "How a Python program runs",
                "You write human-readable source code in a file ending in .py. When you run that file with the Python interpreter, Python reads the instructions and executes them. The terminal displays output and errors. This separation matters: an editor can be installed correctly while the Python interpreter is missing or not discoverable from the terminal."
              ],
              [
                "Paths and the working directory",
                "A path tells the operating system where a file or folder is located. An absolute path starts from a drive or root, such as C:\\Users\\Learner\\academy. A relative path is interpreted from the current working directory. Many beginner errors happen because a command is run from a different folder than expected."
              ],
              [
                "Version control with Git",
                "Git is a version control system. It records snapshots called commits. A repository is the project folder whose history Git tracks. A commit is a named checkpoint, not a backup service. Git lets you compare changes, return to earlier states and collaborate without manually renaming files."
              ],
              [
                "Essential, supporting and advanced knowledge",
                "Essential: open a project folder, run Python from the terminal, identify the current folder and save a Git commit. Supporting: editor extensions, themes and terminal customisation. Advanced: branching strategies, hooks and automated CI workflows. Learn the essentials before tuning the environment."
              ]
            ],
            "takeaways": [
              "VS Code edits code; the Python interpreter runs it.",
              "The terminal executes commands in a current working directory.",
              "Git tracks project history through commits.",
              "A reliable setup makes errors easier to locate and reproduce."
            ]
          },
          "application": {
            "scenario": "Create a small academy workspace, run a Python script from the terminal and save the first project checkpoint in Git.",
            "setup": [
              "Install a current stable Python 3 release from python.org. During Windows installation, enable the option to add Python to PATH if offered.",
              "Install Visual Studio Code and open it.",
              "Open a new terminal in VS Code using Terminal → New Terminal."
            ],
            "steps": [
              [
                "Create the project folder",
                "Create a folder named applied-ai-labs. In VS Code, choose File → Open Folder and select it. This makes the folder the workspace root."
              ],
              [
                "Verify Python",
                "In the terminal, run python --version. On some Windows installations, the launcher command is py --version. You should see a Python 3 version. If neither command works, revisit installation and PATH configuration."
              ],
              [
                "Create and run a script",
                "Create hello.py in the project folder. Add the code shown below, save it, and run python hello.py in the terminal."
              ],
              [
                "Initialise Git",
                "Run git init, then git status. Configure your identity once with git config --global user.name \"Your Name\" and git config --global user.email \"you@example.com\". Stage and commit the file."
              ]
            ],
            "code": "academy_name = \"Applied AI Engineering Academy\"\nlearner = \"Future AI Engineer\"\n\nprint(f\"Welcome to {academy_name}, {learner}!\")\nprint(\"Environment check: successful.\")",
            "output": "Welcome to Applied AI Engineering Academy, Future AI Engineer!\nEnvironment check: successful.",
            "explanation": "The two variables store text values. The f-string inserts their values into the output. print() writes text to standard output, which the terminal displays. The script has no external dependencies, so it is a clean first test of the interpreter.",
            "commands": "git init\ngit status\ngit add hello.py\ngit commit -m \"Create first Python environment check\"",
            "experiments": [
              "Change the learner variable and run the script again.",
              "Introduce a deliberate spelling error in print and observe the error message. Fix it and rerun.",
              "Run the script from a different current directory using its path; notice how paths affect execution."
            ]
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Verify your workspace",
              "problem": "Create environment_check.py that prints Python version information using the sys module.",
              "objective": "Import a standard-library module and call a function from it.",
              "requirements": [
                "Import sys.",
                "Print sys.version_info.",
                "Run the script from the VS Code terminal."
              ],
              "expected": "The output includes major, minor and micro Python version values.",
              "hint": "Start with import sys. The version information is available as sys.version_info.",
              "solution": "import sys\nprint(\"Python version:\", sys.version_info)",
              "explanation": "sys is part of Python's standard library, so it does not need separate installation. version_info exposes interpreter version components."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Create a project inventory",
              "problem": "Create notes/project_info.py. Print the project name, today's study goal and the folder where the script is stored.",
              "objective": "Practise files, strings and the current working directory.",
              "requirements": [
                "Use pathlib.Path.",
                "Use Path.cwd() to display the current working directory.",
                "Use descriptive variable names."
              ],
              "expected": "A readable three-line project summary.",
              "hint": "Import Path from pathlib. Path.cwd() returns the process's current working directory.",
              "solution": "from pathlib import Path\n\nproject_name = \"Applied AI Engineering Academy\"\nstudy_goal = \"Build reliable Python foundations\"\nworking_directory = Path.cwd()\n\nprint(\"Project:\", project_name)\nprint(\"Goal:\", study_goal)\nprint(\"Working directory:\", working_directory)",
              "explanation": "pathlib provides object-oriented tools for filesystem paths. Path.cwd() returns the directory from which the process is running; it is not necessarily the directory containing every script you execute."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Diagnose a failed run",
              "problem": "A script runs in VS Code but fails in a terminal with 'python is not recognized'. Write a troubleshooting sequence that isolates the cause.",
              "objective": "Use evidence-based debugging instead of reinstalling tools immediately.",
              "requirements": [
                "Check the interpreter using both python --version and py --version.",
                "Check the current working directory using pwd or cd.",
                "Explain when PATH configuration is relevant."
              ],
              "expected": "A sequence that distinguishes an interpreter installation issue from a path or working-directory problem.",
              "hint": "The py launcher can work even when the python command is not on PATH.",
              "solution": "1. Run py --version. If it works, Python is installed and the Windows launcher can locate it. 2. Run python --version. If only this fails, inspect PATH and installation options. 3. In VS Code, verify the selected interpreter. 4. Confirm the terminal is in the intended project folder.",
              "explanation": "A diagnostic sequence changes one variable at a time. This avoids destructive fixes and makes the cause observable."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Create a reproducible starter repository",
              "problem": "Prepare a tiny repository that another beginner can clone or download and run without guessing what to do.",
              "objective": "Combine environment verification, documentation and version control.",
              "requirements": [
                "Include hello.py and README.md.",
                "README must state the Python requirement and exact run command.",
                "Make at least two meaningful Git commits."
              ],
              "expected": "A repository with a working script, useful setup instructions and a readable commit history.",
              "hint": "A good README answers: what is this, what is required, and how do I run it?",
              "solution": "Create hello.py, write a README with a Python 3 prerequisite and the command python hello.py, then commit the program and documentation separately. Verify from a fresh terminal that the stated command works.",
              "explanation": "Reproducibility is an engineering habit: someone else should be able to reproduce the same basic result from clear instructions."
            }
          ],
          "quiz": [
            {
              "q": "Which tool actually executes a .py file?",
              "options": [
                "VS Code",
                "Python interpreter",
                "Git",
                "File Explorer"
              ],
              "answer": 1,
              "why": "The Python interpreter reads and executes Python instructions. VS Code is primarily the editor in this setup."
            },
            {
              "q": "What does the terminal's current working directory determine?",
              "options": [
                "The Python language version",
                "The folder relative paths are resolved from",
                "The Git username",
                "The font used by VS Code"
              ],
              "answer": 1,
              "why": "Relative paths are interpreted from the process's current working directory."
            },
            {
              "q": "You can run py --version but not python --version. What is a reasonable next step?",
              "options": [
                "Delete the project",
                "Assume Python is not installed",
                "Inspect PATH and Python command configuration",
                "Reinstall VS Code"
              ],
              "answer": 2,
              "why": "The py launcher indicates a Python installation is discoverable. The python command may not be on PATH."
            },
            {
              "q": "What is a Git commit?",
              "options": [
                "A programming language",
                "A named checkpoint in repository history",
                "A folder on the desktop",
                "A Python package"
              ],
              "answer": 1,
              "why": "A commit records a snapshot and metadata in the repository's history."
            },
            {
              "q": "Why open the project folder in VS Code instead of opening only one file?",
              "options": [
                "It automatically writes code",
                "It establishes project context for files, search and terminal work",
                "It removes the need for Python",
                "It commits changes to Git"
              ],
              "answer": 1,
              "why": "Opening the folder gives the editor project-wide context and makes navigation and terminal work more predictable."
            },
            {
              "q": "A script cannot find data/input.csv. What should you inspect first?",
              "options": [
                "Screen brightness",
                "Current working directory and relative path",
                "Git commit message",
                "Python theme"
              ],
              "answer": 1,
              "why": "A relative path is resolved from the current working directory, which may differ from what you expect."
            },
            {
              "q": "Which statement about VS Code is most accurate?",
              "options": [
                "It is the Python interpreter",
                "It is an editor that can integrate with a Python interpreter",
                "It replaces Git",
                "It is required by Python"
              ],
              "answer": 1,
              "why": "VS Code can provide editing and debugging features, but Python can run without VS Code."
            },
            {
              "q": "Why make a small environment-check script before starting a larger project?",
              "options": [
                "It proves the whole project will work",
                "It isolates whether the basic interpreter and terminal workflow work",
                "It installs every dependency",
                "It creates an online account"
              ],
              "answer": 1,
              "why": "A minimal test reduces the number of possible failure causes before more complexity is introduced."
            }
          ],
          "competency": "Independently create a project folder, verify a Python interpreter, run a script from the terminal, diagnose a basic environment issue and commit a reproducible starter project to Git."
        },
        {
          "day": 2,
          "title": "Python fundamentals: values, variables and types",
          "subtitle": "Understand how Python represents information and how expressions produce results.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 3,
          "title": "Control flow and boolean logic",
          "subtitle": "Make programs choose different paths using conditions and loops.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 4,
          "title": "Collections: strings, lists, tuples and dictionaries",
          "subtitle": "Represent and organise related data with the right structure.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 5,
          "title": "Functions and decomposition",
          "subtitle": "Turn repeated steps into reusable, testable units.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 6,
          "title": "Modules, imports and project structure",
          "subtitle": "Organise code across files without losing clarity.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 7,
          "title": "Working with files and paths",
          "subtitle": "Read and write data safely using pathlib and context managers.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 8,
          "title": "Exceptions and defensive programming",
          "subtitle": "Handle expected failures and make program behaviour predictable.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 9,
          "title": "Data formats: JSON and CSV",
          "subtitle": "Exchange structured data with common application formats.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 10,
          "title": "Testing fundamentals with pytest",
          "subtitle": "Write repeatable checks for normal cases and edge cases.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 11,
          "title": "Debugging and logging",
          "subtitle": "Trace failures with evidence instead of guesswork.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 12,
          "title": "Git workflow and code quality",
          "subtitle": "Use commits, branches, formatting and review habits.",
          "duration": "2–3 hours",
          "level": "Beginner"
        },
        {
          "day": 13,
          "title": "CLI application: design and build",
          "subtitle": "Combine functions, files, validation and tests in a small tool.",
          "duration": "3–4 hours",
          "level": "Applied"
        },
        {
          "day": 14,
          "title": "Foundation project review",
          "subtitle": "Refactor, test, document and demonstrate your CLI application.",
          "duration": "3–4 hours",
          "level": "Applied"
        }
      ]
    },
    {
      "id": 2,
      "name": "Backend Engineering",
      "days": "15–28",
      "start": 15,
      "end": 28,
      "focus": "HTTP, REST, FastAPI, validation, SQL, persistence and service architecture",
      "icon": "⌘",
      "lessons": []
    },
    {
      "id": 3,
      "name": "LLM Applications & RAG",
      "days": "29–49",
      "start": 29,
      "end": 49,
      "focus": "Model APIs, prompting, structured output, embeddings, retrieval, tools and a grounded assistant",
      "icon": "✳",
      "lessons": []
    },
    {
      "id": 4,
      "name": "Evaluation & Reliability",
      "days": "50–63",
      "start": 50,
      "end": 63,
      "focus": "Evaluation data, deterministic tests, judges, retrieval metrics, red teaming, privacy and observability",
      "icon": "◎",
      "lessons": []
    },
    {
      "id": 5,
      "name": "Deployment & Automation",
      "days": "64–77",
      "start": 64,
      "end": 77,
      "focus": "Environments, Docker, CI, hosting, storage, workers, MLOps, hardening and launch operations",
      "icon": "↗",
      "lessons": []
    },
    {
      "id": 6,
      "name": "Portfolio & Interviews",
      "days": "78–90",
      "start": 78,
      "end": 90,
      "focus": "Project scoping, requirements, architecture, implementation, evaluation, deployment, documentation and interview preparation",
      "icon": "◇",
      "lessons": []
    }
  ],
  "glossary": [
    [
      "Interpreter",
      "A program that reads and executes instructions written in a programming language such as Python."
    ],
    [
      "Terminal",
      "A text-based interface for entering commands and interacting with the operating system."
    ],
    [
      "Working directory",
      "The directory from which a process resolves relative file paths."
    ],
    [
      "Path",
      "A description of the location of a file or directory in a filesystem."
    ],
    [
      "Repository",
      "A project directory whose history and changes are tracked by Git."
    ],
    [
      "Commit",
      "A recorded checkpoint in a Git repository's history."
    ],
    [
      "Standard library",
      "Modules distributed with Python, available without separately installing third-party packages."
    ],
    [
      "Dependency",
      "An external package or component that a project relies on."
    ]
  ]
};
