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
          "subtitle": "Set up Python, **VS Code**, the **terminal** and **Git** with confidence.",
          "duration": "90–120 min",
          "level": "Beginner",
          "objectives": [
            "Understand the role of the editor, **terminal**, interpreter and version control.",
            "Verify a working Python **development environment**.",
            "Run and inspect your first Python program."
          ],
          "prerequisites": [
            "A Windows 11 computer and internet access.",
            "No prior programming experience is required."
          ],
          "concept": {
            "intro": "This lesson is a guided workshop, not a list of definitions. By the end, you will have a working project folder, a **Python interpreter** you can launch from the **terminal**, a script you understand, and a **Git** checkpoint. We will build the mental model first, then perform each action and inspect the evidence that it worked.",
            "sections": [
              [
                "The job of a **development environment**",
                "A **development environment** is the complete set of tools and conventions used to create and run software. Think of a workshop: the workbench is where you arrange materials, tools perform different jobs, and a notebook records what changed. In software, the project folder is the workbench, the editor is where you write, the interpreter runs your program, the **terminal** starts commands, and **Git** records project history. A reliable environment makes work repeatable: you can close the editor, return tomorrow, and still know where the project lives and how to run it."
              ],
              [
                "Editor, language and interpreter are different things",
                "Python is a programming language: it defines the **syntax** and meaning of instructions such as print(\"Hello\"). **VS Code** is an editor: it helps you create and inspect text files. The **Python interpreter** is a separate executable that reads Python instructions and runs them. Installing an editor does not automatically install every language runtime. This separation is useful when diagnosing failures: if VS Code opens but `python --version` fails in the **terminal**, the editor is working while the command-line interpreter setup needs attention."
              ],
              [
                "What happens when you run a Python file",
                "When you type python `hello.py`, the **terminal** asks Windows to start the Python executable and passes hello`.py` as an argument. Python locates and reads the file, checks that its **syntax** is valid, then executes its statements. `print()` sends text to **standard output**; the terminal displays it. If Python cannot parse a statement or encounters an error during execution, it reports an error and a **traceback**. A traceback is a diagnostic trail that helps identify where execution failed. The terminal is not interpreting Python itself; it is launching the interpreter."
              ],
              [
                "Folders, `path`s and the current **working directory**",
                "The **filesystem** organises data into drives, folders and files. An absolute `path` identifies a location from the root of a drive, for example C:\\Users\\Learner\\applied-ai-labs\\`hello.py`. A **relative path**, such as hello`.py` or data\\input.csv, is resolved from the process's current **working directory**. The working directory is the folder active for the command, and it is not guaranteed to be the folder containing the script. In **PowerShell**, `Get-Location` or pwd displays it; cd changes it. If a file cannot be found, check the working directory and the spelling of the path before changing your Python code."
              ],
              [
                "**Git**: **working tree**, **staging area** and commits",
                "**Git** is a **version-control system**. The **working tree** is the project as it currently exists on disk. The **staging area** is where you select the changes that should go into the next snapshot. A **commit** records the staged snapshot in the repository history. `git status` summarises what is modified, staged or untracked; `git add` selects changes; `git commit` records them. Saving a file and committing it are different actions. Save updates the file on disk; commit records a deliberate checkpoint. Git is valuable because it makes changes inspectable and reversible, but it is not a replacement for an off-device backup."
              ],
              [
                "A practical mental model: one action, one responsibility",
                "Use this sequence whenever you work: edit a file in **VS Code**; save it; use the **terminal** to run Python; inspect the output or **traceback**; change the source; run it again; use **Git** to record a meaningful checkpoint. Each tool has one clear responsibility. When something fails, identify the layer: file not saved, wrong folder, interpreter not found, Python error, or Git not configured. This is more effective than reinstalling everything or randomly changing settings."
              ],
              [
                "Essential now, supporting next, advanced later",
                "Essential for Day 1: open a project folder, open the integrated **terminal**, verify Python, run one `.py` file, identify the **working directory**, read a basic error and make a `Git commit`. Supporting: install the official Python extension, select the interpreter in **VS Code**, use the Explorer and learn basic editor navigation. Advanced and deliberately deferred: virtual environments, dependency management, branching workflows, automated tests, pre-**commit** hooks, containers and CI. These are important engineering topics, but they make more sense once the first repeatable workflow is understood."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 1 OUTCOME",
                "text": "You are not expected to become a Python programmer today. You are expected to create a dependable workspace and prove that you can edit, run, inspect and version a tiny program."
              },
              {
                "type": "heading",
                "text": "1. Meet the tools before using them"
              },
              {
                "type": "table",
                "headers": [
                  "Tool",
                  "What it does",
                  "What it does not do"
                ],
                "rows": [
                  [
                    "**VS Code**",
                    "Creates and edits project files; provides navigation and debugging interfaces.",
                    "It is not the **Python interpreter**."
                  ],
                  [
                    "**Python interpreter**",
                    "Executes Python **source code**.",
                    "It is not the editor or project file manager."
                  ],
                  [
                    "**Terminal** (**PowerShell**)",
                    "Runs commands and starts programs in a chosen folder.",
                    "It does not replace Python; it launches Python."
                  ],
                  [
                    "**Git**",
                    "Tracks changes and records project snapshots.",
                    "It does not automatically back up files to the cloud."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "2. Understand the run cycle"
              },
              {
                "type": "diagram",
                "steps": [
                  "You write `hello.py`",
                  "Save the file",
                  "**Terminal** launches python",
                  "Python executes statements",
                  "**Terminal** shows output"
                ]
              },
              {
                "type": "code",
                "filename": "hello.py",
                "language": "python",
                "caption": "A tiny Python program — read it before running it",
                "code": "print(\"Hello, world!\")\nprint(\"I am learning how a Python program runs.\")",
                "explain": "Python executes the first `print()` call, then the second. Each call writes a line of text to **standard output**. The **terminal** displays those lines."
              },
              {
                "type": "note",
                "label": "Important distinction",
                "text": "The **terminal** command python `hello.py` is not Python **source code**. It is a command entered into **PowerShell**. The lines beginning with print(...) belong inside the hello`.py` file."
              },
              {
                "type": "heading",
                "text": "3. Read the **terminal** as evidence"
              },
              {
                "type": "code",
                "filename": "PowerShell · integrated terminal",
                "language": "**powershell**",
                "caption": "Check where you are and which Python command is available",
                "code": "Get-Location\npython --version\npy --version",
                "explain": "`Get-Location` reports the current folder. The two version commands test whether Windows can locate Python through the python command or the Python launcher (py). You only need one working way to start Python for this lesson."
              },
              {
                "type": "table",
                "headers": [
                  "What you see",
                  "What it tells you",
                  "Next action"
                ],
                "rows": [
                  [
                    "Python 3.x.x",
                    "A Python command was found and started.",
                    "Continue to create and run `hello.py`."
                  ],
                  [
                    "python is not recognized",
                    "**PowerShell** cannot find a command named python.",
                    "Try `py --version`; if it works, use py for now and review `PATH` later."
                  ],
                  [
                    "Neither command works",
                    "The interpreter or launcher is not available through these commands.",
                    "Check installation and reopen the **terminal** after installation."
                  ],
                  [
                    "A different folder than expected",
                    "The **terminal** is not in your project directory.",
                    "Use cd to move to the project folder."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "4. Files and `path`s: a worked example"
              },
              {
                "type": "code",
                "filename": "Project Explorer",
                "language": "text",
                "caption": "The folder structure you will create",
                "code": "applied-ai-labs/\n└── hello.py",
                "explain": "Open the applied-ai-labs folder itself in **VS Code**. The Explorer should show `hello.py` beneath that folder. Later lessons will add folders for data, tests and application code."
              },
              {
                "type": "code",
                "filename": "PowerShell · path navigation",
                "language": "**powershell**",
                "caption": "Move into the project folder (example `path`)",
                "code": "cd $HOME\\Documents\\applied-ai-labs\nGet-Location\nGet-ChildItem",
                "explain": "$HOME points to your Windows user profile. The example assumes you created applied-ai-labs inside Documents. `Get-ChildItem` lists the folder contents. If you created the folder elsewhere, use its actual `path`."
              },
              {
                "type": "heading",
                "text": "5. **Git**'s three places"
              },
              {
                "type": "diagram",
                "steps": [
                  "**Working tree**\nYour edited files",
                  "**Staging area**\nChanges selected with `git add`",
                  "Repository history\nSnapshots recorded by `git commit`"
                ]
              },
              {
                "type": "code",
                "filename": "PowerShell · Git commands",
                "language": "**powershell**",
                "caption": "Inspect, stage and **commit** a project file",
                "code": "git init\ngit status\ngit add hello.py\ngit status\ngit commit -m \"Add first Python script\"\ngit log -1 --oneline",
                "explain": "`git init` creates repository metadata in the current folder. `git status` shows the state. `git add` `hello.py` stages that file. `git commit` records the staged snapshot. `git log -1 --oneline` verifies that a **commit** now exists."
              },
              {
                "type": "note",
                "label": "**Git** identity is a one-time setup",
                "text": "If **Git** asks who you are, configure a display name and email using git config --global user.name \"Your Name\" and git config --global user.email \"you@example.com\". Replace the examples with the name and email you want attached to your commits. These values identify commits; they are not your GitHub password."
              },
              {
                "type": "heading",
                "text": "6. Common beginner mistakes and how to diagnose them"
              },
              {
                "type": "table",
                "headers": [
                  "Symptom",
                  "Likely cause",
                  "Diagnostic response"
                ],
                "rows": [
                  [
                    "'python' is not recognized",
                    "Python command is not on `PATH` or **terminal** is stale.",
                    "Try `py --version`; reopen **PowerShell** after installation; inspect `PATH` only if needed."
                  ],
                  [
                    "No such file: `hello.py`",
                    "Wrong **working directory** or filename.",
                    "Run `Get-Location` and `Get-ChildItem`; confirm the file is saved in the open folder."
                  ],
                  [
                    "The old output appears",
                    "The file was changed but not saved, or another file was run.",
                    "Save with Ctrl+S; verify the **terminal** folder and command."
                  ],
                  [
                    "**Git** is not recognized",
                    "**Git** is not installed or the **terminal** cannot find it.",
                    "Run **git** --version; install Git for Windows if missing, then reopen the **terminal**."
                  ],
                  [
                    "Please tell me who you are",
                    "**Git** author identity is not configured.",
                    "Set user.name and user.email; retry the **commit**."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "7. Revision summary"
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS WORKFLOW",
                "text": "Open the project folder → edit and save a `.py` file → check the **terminal**'s folder → run the interpreter → inspect the output → stage and **commit** with **Git**. When a step fails, diagnose that step instead of changing unrelated tools."
              }
            ],
            "checkpoints": [
              {
                "prompt": "VS Code opens successfully, but the command python --version fails in PowerShell. What should you check before reinstalling anything?",
                "answer": "Try py --version, reopen the terminal, and verify the selected interpreter in VS Code. If the launcher works, Python is installed; the python command may simply not be available on PATH."
              },
              {
                "prompt": "You save hello.py and see the new output. Have you created a Git checkpoint?",
                "answer": "No. Saving updates the file on disk. A Git checkpoint requires staging the intended change with git add and recording it with git commit."
              },
              {
                "prompt": "Why can a script fail to find data/input.csv even when the file exists?",
                "answer": "A relative path is resolved from the process's current working directory, which may not be the folder you expected. Inspect the location with Get-Location and confirm the path."
              }
            ],
            "takeaways": [
              "**VS Code** edits code; Python executes it.",
              "The **terminal** starts programs in a current **working directory**.",
              "A relative `path` is resolved from the **working directory**.",
              "**Git** separates the **working tree**, **staging area** and **commit** history.",
              "A small successful run is evidence that the basic toolchain works."
            ]
          },
          "application": {
            "scenario": "Create a small academy workspace, run a Python script from the **terminal** and save the first project checkpoint in **Git**.",
            "setup": [
          "Install a current stable Python 3 release from the [official Python downloads page](https://www.python.org/downloads/). During Windows installation, enable the option to add Python to PATH if offered. Reopen PowerShell after installation.",
          "Install [Visual Studio Code](https://code.visualstudio.com/) and open it. In Extensions, install the official Python extension published by Microsoft.",
          "Install Git for Windows using the [official Git for Windows installer](https://git-scm.com/download/win). Use the standard installer options unless you have a specific preference, then reopen the terminal.",
          "Open the applied-ai-labs project folder in VS Code using File → Open Folder. Do not open only hello.py.",
          "Open Terminal → New Terminal in VS Code. Verify Python with python --version (or py --version) and Git with git --version."
            ],
            "steps": [
              [
                "Create the project folder",
                "Create a folder named applied-ai-labs. In **VS Code**, choose File → Open Folder and select it. This makes the folder the workspace root."
              ],
              [
                "Verify Python",
                "In the **terminal**, run `python --version`. On some Windows installations, the launcher command is `py --version`. You should see a Python 3 version. If neither command works, revisit installation and `PATH` configuration."
              ],
              [
                "Create and run a script",
                "Create `hello.py` in the project folder. Add the code shown below, save it, and run python hello`.py` in the **terminal**."
              ],
              [
                "Initialise **Git**",
                "Run `git init`, then `git status`. Configure your identity once with **git** config --global user.name \"Your Name\" and git config --global user.email \"you@example.com\". Stage and **commit** the file."
              ]
            ],
            "code": "academy_name = \"Applied AI Engineering Academy\"\nlearner = \"Future AI Engineer\"\n\nprint(f\"Welcome to {academy_name}, {learner}!\")\nprint(\"Environment check: successful.\")",
            "output": "Welcome to Applied AI Engineering Academy, Future AI Engineer!\nEnvironment check: successful.",
            "explanation": "The two variables store text values. The **f-string** inserts their values into the output. `print()` writes text to **standard output**, which the **terminal** displays. The script has no external dependencies, so it is a clean first test of the interpreter.",
            "codeWalkthrough": [
              [
                "academy_name = ...",
                "Creates a **variable** named academy_name and stores a **string value** in it. A variable is a name that refers to a value."
              ],
              [
                "learner = ...",
                "Creates a second **variable**. Keeping the learner name separate means it can be changed without rewriting the output sentence."
              ],
              [
                "print(f\"Welcome ...\")",
                "The f before the opening quote creates an **f-string**. Expressions inside braces are evaluated and inserted into the resulting text."
              ],
              [
                "print(\"Environment check...\")",
                "Calls `print()` with a regular string. Python displays the string followed by a newline."
              ]
            ],
            "commands": "git init\ngit status\ngit add hello.py\ngit commit -m \"Create first Python environment check\"",
            "troubleshooting": [
              [
                "python is not recognized",
                "Try `py --version`. If it works, run the script with py `hello.py` for now. If neither works, confirm Python installation and reopen the **terminal**."
              ],
              [
                "No such file or directory",
                "Run `Get-Location` and `Get-ChildItem`. Change into the folder containing `hello.py`, check the spelling and save the file."
              ],
              [
                "The output did not change",
                "Press Ctrl+S in the editor, verify the filename and folder, then rerun the command. You may have edited a different copy."
              ],
              [
                "**git** is not recognized",
                "Run **git** --version. If unavailable, install Git for Windows and reopen the **terminal**."
              ],
              [
                "**Git** asks who you are",
                "Set **git** config --global user.name and user.email, then retry the **commit**."
              ]
            ],
            "experiments": [
              "Change the learner **variable** and run the script again.",
              "Introduce a deliberate spelling error in print and observe the error message. Fix it and rerun.",
              "Run the script from a different current directory using its `path`; notice how paths affect execution."
            ]
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Verify your workspace",
              "problem": "Create environment_check`.py` that prints Python version information using the sys module.",
              "objective": "Import a standard-library module and call a function from it.",
              "requirements": [
                "Import sys.",
                "Print `sys.version_info`.",
                "Run the script from the **VS Code** **terminal**."
              ],
              "expected": "The output includes major, minor and micro Python version values.",
              "evaluation": [
                "The script runs from the **VS Code** **terminal**.",
                "The output exposes all three version components.",
                "The code uses the standard library and has no unnecessary dependencies."
              ],
              "hint": "Start with import sys. The version information is available as `sys.version_info`.",
              "solution": "import sys\nprint(\"Python version:\", sys.version_info)",
              "explanation": "sys is part of Python's standard library, so it does not need separate installation. version_info exposes interpreter version components."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Create a project inventory",
              "problem": "Create notes/project_info`.py`. Print the project name, today's study goal and the folder where the script is stored.",
              "objective": "Practise files, strings and the current **working directory**.",
              "requirements": [
                "Use `path`lib.Path.",
                "Use `Path.cwd()` to display the current **working directory**.",
                "Use descriptive **variable** names."
              ],
              "expected": "A readable three-line project summary.",
              "evaluation": [
                "The requested folder and file exist.",
                "The script prints all three pieces of information.",
                "The displayed `path` is obtained programmatically, not typed as a fixed string."
              ],
              "hint": "Import `Path` from pathlib. `Path.cwd()` returns the process's current **working directory**.",
              "solution": "from pathlib import Path\n\nproject_name = \"Applied AI Engineering Academy\"\nstudy_goal = \"Build reliable Python foundations\"\nworking_directory = Path.cwd()\n\nprint(\"Project:\", project_name)\nprint(\"Goal:\", study_goal)\nprint(\"Working directory:\", working_directory)",
              "explanation": "`path`lib provides object-oriented tools for **filesystem** paths. `Path.cwd()` returns the directory from which the process is running; it is not necessarily the directory containing every script you execute."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Diagnose a failed run",
              "problem": "A script runs in **VS Code** but fails in a **terminal** with 'python is not recognized'. Write a troubleshooting sequence that isolates the cause.",
              "objective": "Use evidence-based debugging instead of reinstalling tools immediately.",
              "requirements": [
                "Check the interpreter using both `python --version` and `py --version`.",
                "Check the current **working directory** using pwd or cd.",
                "Explain when `PATH` configuration is relevant."
              ],
              "expected": "A sequence that distinguishes an interpreter installation issue from a `path` or working-directory problem.",
              "evaluation": [
                "The diagnosis tests commands before recommending reinstallations.",
                "It distinguishes interpreter discovery from the current-folder problem.",
                "Each proposed action is linked to an observable result."
              ],
              "hint": "The py launcher can work even when the python command is not on `PATH`.",
              "solution": "1. Run py --version. If it works, Python is installed and the Windows launcher can locate it. 2. Run python --version. If only this fails, inspect PATH and installation options. 3. In VS Code, verify the selected interpreter. 4. Confirm the terminal is in the intended project folder.",
              "explanation": "A diagnostic sequence changes one **variable** at a time. This avoids destructive fixes and makes the cause observable."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Create a reproducible starter repository",
              "problem": "Prepare a tiny repository that another beginner can clone or download and run without guessing what to do.",
              "objective": "Combine environment verification, documentation and version control.",
              "requirements": [
                "Include `hello.py` and README.md.",
                "README must state the Python requirement and exact run command.",
                "Make at least two meaningful `Git commit`s."
              ],
              "expected": "A repository with a working script, useful setup instructions and a readable **commit** history.",
              "evaluation": [
                "The README gives prerequisites and exact run instructions.",
                "At least two commits have meaningful messages.",
                "A fresh **terminal** run follows the README successfully."
              ],
              "hint": "A good README answers: what is this, what is required, and how do I run it?",
              "solution": "Create hello.py, write a README with a Python 3 prerequisite and the command python hello.py, then commit the program and documentation separately. Verify from a fresh terminal that the stated command works.",
              "explanation": "Reproducibility is an engineering habit: someone else should be able to reproduce the same basic result from clear instructions."
            }
          ],
          "quiz": [
            {
              "q": "Which tool actually executes a `.py` file?",
              "options": [
                "**VS Code**",
                "**Python interpreter**",
                "**Git**",
                "File Explorer"
              ],
              "answer": 1,
              "why": "The **Python interpreter** reads and executes Python instructions. **VS Code** is primarily the editor in this setup."
            },
            {
              "q": "What does the **terminal**'s current **working directory** determine?",
              "options": [
                "The Python language version",
                "The folder relative `path`s are resolved from",
                "The **Git** username",
                "The font used by **VS Code**"
              ],
              "answer": 1,
              "why": "Relative `path`s are interpreted from the process's current **working directory**."
            },
            {
              "q": "You can run `py --version` but not `python --version`. What is a reasonable next step?",
              "options": [
                "Delete the project",
                "Assume Python is not installed",
                "Inspect `PATH` and Python command configuration",
                "Reinstall **VS Code**"
              ],
              "answer": 2,
              "why": "The py launcher indicates a Python installation is discoverable. The python command may not be on `PATH`."
            },
            {
              "q": "What is a `Git commit`?",
              "options": [
                "A programming language",
                "A named checkpoint in repository history",
                "A folder on the desktop",
                "A Python package"
              ],
              "answer": 1,
              "why": "A **commit** records a snapshot and metadata in the repository's history."
            },
            {
              "q": "Why open the project folder in **VS Code** instead of opening only one file?",
              "options": [
                "It automatically writes code",
                "It establishes project context for files, search and **terminal** work",
                "It removes the need for Python",
                "It commits changes to **Git**"
              ],
              "answer": 1,
              "why": "Opening the folder gives the editor project-wide context and makes navigation and **terminal** work more predictable."
            },
            {
              "q": "A script cannot find data/input.csv. What should you inspect first?",
              "options": [
                "Screen brightness",
                "Current **working directory** and relative `path`",
                "`Git commit` message",
                "Python theme"
              ],
              "answer": 1,
              "why": "A relative `path` is resolved from the current **working directory**, which may differ from what you expect."
            },
            {
              "q": "Which statement about **VS Code** is most accurate?",
              "options": [
                "It is the **Python interpreter**",
                "It is an editor that can integrate with a **Python interpreter**",
                "It replaces **Git**",
                "It is required by Python"
              ],
              "answer": 1,
              "why": "**VS Code** can provide editing and debugging features, but Python can run without VS Code."
            },
            {
              "q": "Why make a small environment-check script before starting a larger project?",
              "options": [
                "It proves the whole project will work",
                "It isolates whether the basic interpreter and **terminal** workflow work",
                "It installs every dependency",
                "It creates an online account"
              ],
              "answer": 1,
              "why": "A minimal test reduces the number of possible failure causes before more complexity is introduced."
            }
          ],
          "competency": "Independently create a project folder, verify a **Python interpreter**, run a script from the **terminal**, diagnose a basic environment issue and **commit** a reproducible starter project to **Git**."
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
