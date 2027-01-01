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
            "intro": "This lesson is a guided workshop, not a list of definitions. By the end, you will have a working project folder, a Python interpreter you can launch from the terminal, a script you understand, and a Git checkpoint. We will build the mental model first, then perform each action and inspect the evidence that it worked.",
            "sections": [
              [
                "The job of a development environment",
                "A development environment is the complete set of tools and conventions used to create and run software. Think of a workshop: the workbench is where you arrange materials, tools perform different jobs, and a notebook records what changed. In software, the project folder is the workbench, the editor is where you write, the interpreter runs your program, the **terminal** starts commands, and **Git** records project history. A reliable environment makes work repeatable: you can close the editor, return tomorrow, and still know where the project lives and how to run it."
              ],
              [
                "Editor, language and interpreter are different things",
                "Python is a programming language: it defines the syntax and meaning of instructions such as print(\"Hello\"). VS Code is an editor: it helps you create and inspect text files. **The Python interpreter is a separate executable that reads Python instructions and runs them.** Installing an editor does not automatically install every language runtime. This separation is useful when diagnosing failures: if VS Code opens but `python --version` fails in the terminal, the editor is working while the command-line interpreter setup needs attention."
              ],
              [
                "What happens when you run a Python file",
                "When you type python `hello.py`, the **terminal** asks Windows to start the Python executable and passes hello`.py` as an argument. Python locates and reads the file, checks that its syntax is valid, then executes its statements. `print()` sends text to standard output; the terminal displays it. If Python cannot parse a statement or encounters an error during execution, it reports an error and a traceback. A traceback is a diagnostic trail that helps identify where execution failed. **The terminal is not interpreting Python itself; it is launching the interpreter.**"
              ],
              [
                "Folders, `path`s and the current working directory",
                "The filesystem organises data into drives, folders and files. An absolute `path` identifies a location from the root of a drive, for example C:\\Users\\Learner\\applied-ai-labs\\`hello.py`. A relative path, such as hello`.py` or data\\input.csv, is resolved from the process's current working directory. The working directory is the folder active for the command, and it is not guaranteed to be the folder containing the script. In PowerShell, `Get-Location` or pwd displays it; cd changes it. If a file cannot be found, check the working directory and the spelling of the path before changing your Python code."
              ],
              [
                "Git: working tree, staging area and commits",
                "**Git** is a version-control system. The **working tree** is the project as it currently exists on disk. The **staging area** is where you select the changes that should go into the next snapshot. A **commit** records the staged snapshot in the repository history. `git status` summarises what is modified, staged or untracked; `git add` selects changes; `git commit` records them. **Saving a file and committing it are different actions.** ==Save updates the file on disk; commit records a deliberate checkpoint.== Git is valuable because it makes changes inspectable and reversible, but it is not a replacement for an off-device backup."
              ],
              [
                "A practical mental model: one action, one responsibility",
                "Use this sequence whenever you work: edit a file in VS Code; save it; use the **terminal** to run Python; inspect the output or traceback; change the source; run it again; use **Git** to record a meaningful checkpoint. **Each tool has one clear responsibility.** When something fails, identify the layer: file not saved, wrong folder, interpreter not found, Python error, or Git not configured. This is more effective than reinstalling everything or randomly changing settings."
              ],
              [
                "Essential now, supporting next, advanced later",
                "Essential for Day 1: open a project folder, open the integrated terminal, verify Python, run one `.py` file, identify the working directory, read a basic error and make a `Git commit`. Supporting: install the official Python extension, select the interpreter in VS Code, use the Explorer and learn basic editor navigation. Advanced and deliberately deferred: virtual environments, dependency management, branching workflows, automated tests, pre-commit hooks, containers and CI. These are important engineering topics, but they make more sense once the first repeatable workflow is understood."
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
                    "VS Code",
                    "Creates and edits project files; provides navigation and debugging interfaces.",
                    "It is not the Python interpreter."
                  ],
                  [
                    "Python interpreter",
                    "Executes Python source code.",
                    "It is not the editor or project file manager."
                  ],
                  [
                    "Terminal (PowerShell)",
                    "Runs commands and starts programs in a chosen folder.",
                    "It does not replace Python; it launches Python."
                  ],
                  [
                    "Git",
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
                  "Terminal launches python",
                  "Python executes statements",
                  "Terminal shows output"
                ]
              },
              {
                "type": "code",
                "filename": "hello.py",
                "language": "python",
                "caption": "A tiny Python program — read it before running it",
                "code": "print(\"Hello, world!\")\nprint(\"I am learning how a Python program runs.\")",
                "explain": "Python executes the first `print()` call, then the second. Each call writes a line of text to standard output. The terminal displays those lines."
              },
              {
                "type": "note",
                "label": "Important distinction",
                "text": "The terminal command python `hello.py` is not Python source code. ==It is a command entered into PowerShell.== The lines beginning with print(...) belong inside the hello`.py` file."
              },
              {
                "type": "heading",
                "text": "3. Read the terminal as evidence"
              },
              {
                "type": "code",
                "filename": "PowerShell · integrated terminal",
                "language": "powershell",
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
                    "PowerShell cannot find a command named python.",
                    "Try `py --version`; if it works, use py for now and review `PATH` later."
                  ],
                  [
                    "Neither command works",
                    "The interpreter or launcher is not available through these commands.",
                    "Check installation and reopen the terminal after installation."
                  ],
                  [
                    "A different folder than expected",
                    "The terminal is not in your project directory.",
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
                "explain": "Open the applied-ai-labs folder itself in VS Code. The Explorer should show `hello.py` beneath that folder. Later lessons will add folders for data, tests and application code."
              },
              {
                "type": "code",
                "filename": "PowerShell · path navigation",
                "language": "powershell",
                "caption": "Move into the project folder (example `path`)",
                "code": "cd $HOME\\Documents\\applied-ai-labs\nGet-Location\nGet-ChildItem",
                "explain": "$HOME points to your Windows user profile. The example assumes you created applied-ai-labs inside Documents. `Get-ChildItem` lists the folder contents. If you created the folder elsewhere, use its actual `path`."
              },
              {
                "type": "heading",
                "text": "5. Git's three places"
              },
              {
                "type": "diagram",
                "steps": [
                  "Working tree\nYour edited files",
                  "Staging area\nChanges selected with `git add`",
                  "Repository history\nSnapshots recorded by `git commit`"
                ]
              },
              {
                "type": "code",
                "filename": "PowerShell · Git commands",
                "language": "powershell",
                "caption": "Inspect, stage and commit a project file",
                "code": "git init\ngit status\ngit add hello.py\ngit status\ngit commit -m \"Add first Python script\"\ngit log -1 --oneline",
                "explain": "`git init` creates repository metadata in the current folder. `git status` shows the state. `git add` `hello.py` stages that file. `git commit` records the staged snapshot. `git log -1 --oneline` verifies that a commit now exists."
              },
              {
                "type": "note",
                "label": "Git identity is a one-time setup",
                "text": "If Git asks who you are, configure a display name and email using git config --global user.name \"Your Name\" and git config --global user.email \"you@example.com\". Replace the examples with the name and email you want attached to your commits. These values identify commits; they are not your GitHub password."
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
                    "Python command is not on `PATH` or terminal is stale.",
                    "Try `py --version`; reopen PowerShell after installation; inspect `PATH` only if needed."
                  ],
                  [
                    "No such file: `hello.py`",
                    "Wrong working directory or filename.",
                    "Run `Get-Location` and `Get-ChildItem`; confirm the file is saved in the open folder."
                  ],
                  [
                    "The old output appears",
                    "The file was changed but not saved, or another file was run.",
                    "Save with Ctrl+S; verify the terminal folder and command."
                  ],
                  [
                    "Git is not recognized",
                    "Git is not installed or the terminal cannot find it.",
                    "Run git --version; install Git for Windows if missing, then reopen the terminal."
                  ],
                  [
                    "Please tell me who you are",
                    "Git author identity is not configured.",
                    "Set user.name and user.email; retry the commit."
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
                "text": "Open the project folder → edit and save a `.py` file → check the terminal's folder → run the interpreter → inspect the output → stage and commit with Git. When a step fails, diagnose that step instead of changing unrelated tools."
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
              "VS Code edits code; Python executes it.",
              "The terminal starts programs in a current working directory.",
              "A relative `path` is resolved from the working directory.",
              "Git separates the working tree, staging area and commit history.",
              "A small successful run is evidence that the basic toolchain works."
            ]
          },
          "application": {
            "scenario": "Create a small academy workspace, run a Python script from the terminal and save the first project checkpoint in Git.",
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
                "Create a folder named applied-ai-labs. In VS Code, choose File → Open Folder and select it. This makes the folder the workspace root."
              ],
              [
                "Verify Python",
                "In the terminal, run `python --version`. On some Windows installations, the launcher command is `py --version`. You should see a Python 3 version. If neither command works, revisit installation and `PATH` configuration."
              ],
              [
                "Create and run a script",
                "Create `hello.py` in the project folder. Add the code shown below, save it, and run python hello`.py` in the terminal."
              ],
              [
                "Initialise Git",
                "Run `git init`, then `git status`. Configure your identity once with git config --global user.name \"Your Name\" and git config --global user.email \"you@example.com\". Stage and commit the file."
              ]
            ],
            "code": "academy_name = \"Applied AI Engineering Academy\"\nlearner = \"Future AI Engineer\"\n\nprint(f\"Welcome to {academy_name}, {learner}!\")\nprint(\"Environment check: successful.\")",
            "output": "Welcome to Applied AI Engineering Academy, Future AI Engineer!\nEnvironment check: successful.",
            "explanation": "The two variables store text values. The f-string inserts their values into the output. `print()` writes text to standard output, which the terminal displays. The script has no external dependencies, so it is a clean first test of the interpreter.",
            "codeWalkthrough": [
              [
                "academy_name = ...",
                "Creates a variable named academy_name and stores a string value in it. A variable is a name that refers to a value."
              ],
              [
                "learner = ...",
                "Creates a second variable. Keeping the learner name separate means it can be changed without rewriting the output sentence."
              ],
              [
                "print(f\"Welcome ...\")",
                "The f before the opening quote creates an f-string. Expressions inside braces are evaluated and inserted into the resulting text."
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
                "Try `py --version`. If it works, run the script with py `hello.py` for now. If neither works, confirm Python installation and reopen the terminal."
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
                "git is not recognized",
                "Run git --version. If unavailable, install Git for Windows and reopen the terminal."
              ],
              [
                "Git asks who you are",
                "Set git config --global user.name and user.email, then retry the commit."
              ]
            ],
            "experiments": [
              "Change the learner variable and run the script again.",
              "Introduce a deliberate spelling error in print and observe the error message. Fix it and rerun.",
              "Run the script from a different current directory using its `path`; notice how paths affect execution."
            ],
            "fileName": "hello.py",
            "projectFolder": "applied-ai-labs",
            "projectTree": [
              "applied-ai-labs/",
              "└── hello.py"
            ],
            "labTitle": "Set up and run your first Python project",
            "resultDescription": "A working Python file, a verified interpreter and an initial Git checkpoint.",
            "runCommand": "python hello.py"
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
                "Run the script from the VS Code terminal."
              ],
              "expected": "The output includes major, minor and micro Python version values.",
              "evaluation": [
                "The script runs from the VS Code terminal.",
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
              "objective": "Practise files, strings and the current working directory.",
              "requirements": [
                "Use `path`lib.Path.",
                "Use `Path.cwd()` to display the current working directory.",
                "Use descriptive variable names."
              ],
              "expected": "A readable three-line project summary.",
              "evaluation": [
                "The requested folder and file exist.",
                "The script prints all three pieces of information.",
                "The displayed `path` is obtained programmatically, not typed as a fixed string."
              ],
              "hint": "Import `Path` from pathlib. `Path.cwd()` returns the process's current working directory.",
              "solution": "from pathlib import Path\n\nproject_name = \"Applied AI Engineering Academy\"\nstudy_goal = \"Build reliable Python foundations\"\nworking_directory = Path.cwd()\n\nprint(\"Project:\", project_name)\nprint(\"Goal:\", study_goal)\nprint(\"Working directory:\", working_directory)",
              "explanation": "`path`lib provides object-oriented tools for filesystem paths. `Path.cwd()` returns the directory from which the process is running; it is not necessarily the directory containing every script you execute."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Diagnose a failed run",
              "problem": "A script runs in VS Code but fails in a terminal with 'python is not recognized'. Write a troubleshooting sequence that isolates the cause.",
              "objective": "Use evidence-based debugging instead of reinstalling tools immediately.",
              "requirements": [
                "Check the interpreter using both `python --version` and `py --version`.",
                "Check the current working directory using pwd or cd.",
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
              "explanation": "A diagnostic sequence changes one variable at a time. This avoids destructive fixes and makes the cause observable."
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
              "expected": "A repository with a working script, useful setup instructions and a readable commit history.",
              "evaluation": [
                "The README gives prerequisites and exact run instructions.",
                "At least two commits have meaningful messages.",
                "A fresh terminal run follows the README successfully."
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
                "The folder relative `path`s are resolved from",
                "The Git username",
                "The font used by VS Code"
              ],
              "answer": 1,
              "why": "Relative `path`s are interpreted from the process's current working directory."
            },
            {
              "q": "You can run `py --version` but not `python --version`. What is a reasonable next step?",
              "options": [
                "Delete the project",
                "Assume Python is not installed",
                "Inspect `PATH` and Python command configuration",
                "Reinstall VS Code"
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
                "Current working directory and relative `path`",
                "`Git commit` message",
                "Python theme"
              ],
              "answer": 1,
              "why": "A relative `path` is resolved from the current working directory, which may differ from what you expect."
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
          "level": "Beginner",
          "objectives": [
            "Explain the difference between a value, an expression and a variable.",
            "Create meaningful variable names and assign values using Python syntax.",
            "Recognise core built-in types: int, float, str and bool.",
            "Inspect values with type() and convert compatible values deliberately.",
            "Use arithmetic, comparison and string operations without confusing text and numbers.",
            "Trace simple expressions and diagnose common type-related errors."
          ],
          "prerequisites": [
            "Day 1 completed: a working Python interpreter and VS Code project folder.",
            "Ability to create, save and run a .py file from the integrated terminal.",
            "No prior knowledge of programming variables or data types is required."
          ],
          "concept": {
            "intro": "Programs work with information. A project name, a count of uploaded files, a quality score and a yes/no setting are all data, but they are not interchangeable. Python represents information as values, gives those values types, and lets us refer to them through variables. This lesson builds that mental model carefully. You will predict expression results, inspect values in a running program and write a small data-summary script. The goal is not to memorise syntax; it is to understand what Python is doing and why.",
            "sections": [
              [
                "Values, expressions and statements",
                "A **value** is a piece of data that a program can work with: 42, 3.14, \"hello\" and True are examples. An **expression** is code that Python evaluates to produce a value. For example, 10 + 5 is an expression whose result is 15. A **statement** is an instruction, such as assigning a value to a variable or calling print(). The expression 10 + 5 produces a value; the statement total = 10 + 5 stores that result under a name. Learning to identify what a line produces versus what it does helps you read unfamiliar code."
              ],
              [
                "Variables are names bound to objects",
                "A **variable** is a name that refers to a value (more precisely, an object) so your program can use it again. In attempts = 3, Python evaluates the right-hand expression and binds the name attempts to the resulting integer object. ==The single equals sign is the assignment operator; it does not mean mathematical equality.== A later assignment such as attempts = attempts + 1 evaluates the current value, adds one, then rebinds the name to the new result. Choose names that communicate meaning: clip_count is easier to understand than x. Names are labels for values, not little boxes that permanently determine what kind of data can be stored."
              ],
              [
                "Types describe what values are and what operations mean",
                "A **type** classifies a value and determines which operations make sense for it. Python's four everyday built-in types are **int** for whole numbers, **float** for numbers with a fractional component, **str** for text, and **bool** for truth values True and False. The same symbol can behave differently depending on type: + adds numbers, but joins strings. The expression \"2\" + \"3\" produces the text \"23\"; 2 + 3 produces the integer 5. Type is not decoration. It affects what your program can do and what errors you may encounter."
              ],
              [
                "Inspecting values with type() and repr()",
                "Do not guess what a variable contains when you can inspect it. type(value) returns the object's type, while print(value) displays a human-readable representation. For debugging, repr(value) can make invisible details clearer: repr(\"hello\\nworld\") shows the newline escape rather than placing the words on separate lines. A useful habit is to inspect both a value and its type while learning or diagnosing unexpected behaviour. In production code, use logging or a debugger rather than leaving temporary print statements everywhere."
              ],
              [
                "Numbers, arithmetic and operator precedence",
                "Python supports familiar arithmetic operators: +, -, *, /, //, %, and **. Division with / produces a float, even when the result is mathematically whole; floor division // rounds down to the nearest whole-number boundary; modulo % returns the remainder; exponentiation ** raises a number to a power. Parentheses make intended order explicit. For example, 2 + 3 * 4 is 14, while (2 + 3) * 4 is 20. In data applications, the difference between / and //, or between a count and a measurement, can affect calculations and validation."
              ],
              [
                "Strings, booleans and comparisons",
                "A **string** is text enclosed in quotes. Single and double quotes both create strings, and an **f-string** such as f\"Files: {file_count}\" inserts evaluated expressions into text. A **boolean** has exactly two values: True and False. Comparison operators such as `==`, `!=`, `<`, `<=`, `>` and `>=` produce booleans. Do not confuse `=` (assignment) with `==` (comparison). Python is case-sensitive: True is a boolean literal, while true is treated as a name and will fail unless you defined it. Comparisons are the foundation for later conditions and input validation."
              ],
              [
                "Conversion, input and the boundary between text and numbers",
                "Data often arrives as text: keyboard input, CSV cells and many API fields are strings even when they look numeric. ==input() always returns a string.== If you need arithmetic, convert deliberately with int() or float() and handle invalid input. Conversion is not magic: int(\"12\") works, while int(\"twelve\") raises ValueError. Converting a float to int truncates the fractional part toward zero; it does not round to the nearest integer. Keep raw input, validated input and converted values conceptually separate so the program's assumptions remain visible."
              ],
              [
                "Common type errors and a debugging method",
                "A **TypeError** often means an operation was attempted on incompatible types, such as adding an integer to a string. A **ValueError** often means the conversion was valid in principle but the supplied content could not be converted, such as int(\"abc\"). When an expression fails, inspect the exact values and their types, then check the operation and the source of the data. Avoid immediately wrapping everything in str() or int() just to silence an error: that can hide a data-quality problem. The right conversion belongs at a clear boundary where you understand what the input is supposed to represent."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 2 OUTCOME",
                "text": "You will be able to explain what a Python value is, give it a meaningful name, inspect its type, perform basic operations and convert text to numbers for a small command-line script."
              },
              {
                "type": "heading",
                "text": "1. Read values and expressions"
              },
              {
                "type": "code",
                "filename": "values_and_expressions.py",
                "language": "python",
                "caption": "Expressions produce values; print() displays them",
                "code": "print(42)\nprint(10 + 5)\nprint(\"Applied AI\")\nprint(10 > 5)",
                "explain": "The first expression is an integer value. The second evaluates to 15. The third is a string literal. The fourth is a comparison that evaluates to the boolean True. print() displays each resulting value."
              },
              {
                "type": "table",
                "headers": [
                  "Expression",
                  "Result",
                  "Result type"
                ],
                "rows": [
                  [
                    "42",
                    "42",
                    "int"
                  ],
                  [
                    "3.5",
                    "3.5",
                    "float"
                  ],
                  [
                    "\"42\"",
                    "\"42\"",
                    "str"
                  ],
                  [
                    "10 + 5",
                    "15",
                    "int"
                  ],
                  [
                    "\"10\" + \"5\"",
                    "\"105\"",
                    "str"
                  ],
                  [
                    "10 > 5",
                    "True",
                    "bool"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "2. Assign values to meaningful names"
              },
              {
                "type": "code",
                "filename": "variables.py",
                "language": "python",
                "caption": "Assignment binds names to values",
                "code": "project_name = \"Dataset Quality Monitor\"\nclip_count = 1250\nreview_rate = 0.96\nis_approved = True\n\nprint(project_name)\nprint(clip_count)\nprint(review_rate)\nprint(is_approved)",
                "explain": "Each assignment evaluates the expression on the right and binds the name on the left to its result. The names describe the meaning of the values. Python does not require you to declare a variable's type before assigning it."
              },
              {
                "type": "note",
                "label": "Naming rules",
                "text": "Use letters, digits and underscores; do not begin a name with a digit; avoid spaces and Python keywords. Names are case-sensitive, so clip_count and Clip_Count are different names. Prefer snake_case for ordinary Python variables. A descriptive name reduces the amount of explanation a reader needs."
              },
              {
                "type": "heading",
                "text": "3. Inspect the type instead of guessing"
              },
              {
                "type": "code",
                "filename": "inspect_types.py",
                "language": "python",
                "caption": "Use type() and repr() to inspect data",
                "code": "clip_count = 1250\nreview_rate = 0.96\nproject_name = \"Dataset Quality Monitor\"\nis_approved = True\n\nprint(type(clip_count))\nprint(type(review_rate))\nprint(type(project_name))\nprint(type(is_approved))\nprint(repr(project_name))",
                "explain": "type() reports the class of each value. repr() returns a representation useful for inspection. Expect int, float, str and bool respectively."
              },
              {
                "type": "table",
                "headers": [
                  "Type",
                  "Typical use",
                  "Example"
                ],
                "rows": [
                  [
                    "int",
                    "Counts and whole-number quantities",
                    "1250"
                  ],
                  [
                    "float",
                    "Measurements, rates and decimal quantities",
                    "0.96"
                  ],
                  [
                    "str",
                    "Names, labels, identifiers and text",
                    "\"batch-A\""
                  ],
                  [
                    "bool",
                    "A true/false state",
                    "True"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "4. Perform arithmetic deliberately"
              },
              {
                "type": "code",
                "filename": "numeric_operations.py",
                "language": "python",
                "caption": "Compare division, floor division, remainder and exponentiation",
                "code": "total_clips = 17\nclips_per_batch = 5\n\nprint(total_clips / clips_per_batch)   # 3.4\nprint(total_clips // clips_per_batch)  # 3\nprint(total_clips % clips_per_batch)   # 2\nprint(2 ** 3)                          # 8",
                "explain": "Regular division returns a float. Floor division returns the floor of the quotient. Modulo returns the remainder, useful for checking whether work divides evenly into batches. Exponentiation uses two asterisks."
              },
              {
                "type": "note",
                "label": "Predict, then run",
                "text": "Before running an unfamiliar expression, write down what you think it will produce. Then run it and compare. This prediction-and-check habit develops a reliable mental model and makes debugging much easier."
              },
              {
                "type": "heading",
                "text": "5. Build readable strings with f-strings"
              },
              {
                "type": "code",
                "filename": "formatted_summary.py",
                "language": "python",
                "caption": "Insert variable values into a sentence",
                "code": "project_name = \"Dataset Quality Monitor\"\ncompleted_clips = 840\ntotal_clips = 1000\ncompletion_rate = completed_clips / total_clips\n\nprint(f\"Project: {project_name}\")\nprint(f\"Progress: {completed_clips}/{total_clips}\")\nprint(f\"Completion rate: {completion_rate:.0%}\")",
                "explain": "An f-string begins with f before its opening quote. Expressions inside braces are evaluated. The format specifier .0% displays a ratio as a percentage with zero decimal places: 0.84 becomes 84%."
              },
              {
                "type": "heading",
                "text": "6. Convert external text carefully"
              },
              {
                "type": "code",
                "filename": "convert_input.py",
                "language": "python",
                "caption": "input() returns text; convert it before numeric operations",
                "code": "raw_count = input(\"How many clips were reviewed? \")\n\nclip_count = int(raw_count)\nremaining = 1000 - clip_count\n\nprint(f\"Reviewed: {clip_count}\")\nprint(f\"Remaining: {remaining}\")",
                "explain": "input() returns a str. int() converts digit text such as \"250\" to the integer 250. If the user enters text that is not a valid integer, conversion raises ValueError. We will add explicit exception handling in a later lesson."
              },
              {
                "type": "table",
                "headers": [
                  "Input text",
                  "Conversion",
                  "Outcome"
                ],
                "rows": [
                  [
                    "\"250\"",
                    "int(\"250\")",
                    "250"
                  ],
                  [
                    "\"3.5\"",
                    "int(\"3.5\")",
                    "ValueError"
                  ],
                  [
                    "\"3.5\"",
                    "float(\"3.5\")",
                    "3.5"
                  ],
                  [
                    "\"three\"",
                    "int(\"three\")",
                    "ValueError"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "7. Trace errors using values and types"
              },
              {
                "type": "code",
                "filename": "type_error_example.py",
                "language": "python",
                "caption": "A common mistake: text is not automatically a number",
                "code": "reviewed = input(\"Reviewed clips: \")\ntarget = 1000\n\nprint(reviewed + target)",
                "explain": "This fails because reviewed is a string while target is an integer. Python does not infer that digit-looking text should be converted. Fix the boundary explicitly with reviewed_count = int(reviewed), after deciding that an integer is the intended data type."
              },
              {
                "type": "code",
                "filename": "corrected_type_handling.py",
                "language": "python",
                "caption": "Convert once, then use the converted value",
                "code": "reviewed_text = input(\"Reviewed clips: \")\nreviewed_count = int(reviewed_text)\ntarget = 1000\nremaining = target - reviewed_count\n\nprint(f\"Remaining: {remaining}\")",
                "explain": "The variable names make the boundary visible: reviewed_text is raw text; reviewed_count is an integer. This clarity becomes especially important when reading files, processing API responses and validating user input."
              },
              {
                "type": "heading",
                "text": "8. Revision summary"
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS MODEL",
                "text": "Values carry types. Expressions produce values. Variables give values useful names. Operators act according to operand types. External text must be validated and converted before numeric use."
              }
            ],
            "checkpoints": [
              {
                "prompt": "What is the difference between `=` and `==` in Python?",
                "answer": "`=` assigns a value to a name. `==` compares two values and produces a boolean result."
              },
              {
                "prompt": "Why does input() followed by raw_count + 10 often fail when raw_count contains digits?",
                "answer": "input() returns a string. The program is trying to add text and an integer. Convert the input to int or float first, after deciding which numeric type is appropriate."
              },
              {
                "prompt": "What does 17 // 5 produce, and how is it different from 17 % 5?",
                "answer": "17 // 5 produces 3, the floor-divided quotient. 17 % 5 produces 2, the remainder."
              }
            ],
            "takeaways": [
              "A value is data; an expression evaluates to a value; a statement performs an instruction.",
              "A variable is a meaningful name bound to a value.",
              "The core beginner types are int, float, str and bool.",
              "Use type() and repr() to inspect unfamiliar values.",
              "Operators behave according to the types of their operands.",
              "input() returns text; convert it deliberately before numeric operations.",
              "TypeError and ValueError point to different kinds of problems."
            ]
          },
          "application": {
            "scenario": "Build a small dataset-batch summary tool. It stores project information, calculates completion metrics, formats a readable report and accepts a numeric count from the terminal.",
            "setup": [
              "Open the applied-ai-labs folder created on Day 1 in VS Code.",
              "Create a new file named day_02_data_summary.py in the project root.",
              "Open Terminal → New Terminal and confirm that the terminal is in the project folder using Get-Location.",
              "Run the file with python day_02_data_summary.py or py day_02_data_summary.py, depending on the working command from Day 1."
            ],
            "steps": [
              [
                "Define the project data",
                "Create variables for the project name, total clips, reviewed clips and approval status. Choose a suitable type for each value."
              ],
              [
                "Inspect the data",
                "Print each value and its type. Check that counts are integers, a rate is a float, labels are strings and a status is a boolean."
              ],
              [
                "Calculate useful metrics",
                "Calculate remaining clips and completion rate. Use regular division for the rate and an f-string to display it as a percentage."
              ],
              [
                "Add terminal input",
                "Ask the user for an additional reviewed count. Convert the returned text to an integer before adding it to the existing count."
              ],
              [
                "Review and checkpoint",
                "Test with a valid numeric input, inspect the output, save the file and create a Git commit with a meaningful message."
              ]
            ],
            "code": "project_name = \"Dataset Quality Monitor\"\ntotal_clips = 1000\nreviewed_clips = 640\nis_active = True\n\ncompletion_rate = reviewed_clips / total_clips\nremaining_clips = total_clips - reviewed_clips\n\nprint(f\"Project: {project_name}\")\nprint(f\"Active: {is_active}\")\nprint(f\"Reviewed: {reviewed_clips}/{total_clips}\")\nprint(f\"Completion: {completion_rate:.1%}\")\nprint(f\"Remaining: {remaining_clips}\")\n\nadditional_text = input(\"Additional clips reviewed: \")\nadditional_clips = int(additional_text)\nreviewed_clips = reviewed_clips + additional_clips\nprint(f\"Updated reviewed count: {reviewed_clips}\")",
            "output": "Project: Dataset Quality Monitor\nActive: True\nReviewed: 640/1000\nCompletion: 64.0%\nRemaining: 360\nAdditional clips reviewed: 40\nUpdated reviewed count: 680",
            "explanation": "The script combines strings, integers, a boolean and a calculated float. It computes the completion ratio using division, formats the ratio as a percentage and converts terminal input from str to int before adding it. The example assumes the entered value is valid and does not yet enforce a range; input validation and exception handling are taught in later lessons.",
            "codeWalkthrough": [
              [
                "project_name = ...",
                "Stores a descriptive string that can be reused in the report."
              ],
              [
                "total_clips and reviewed_clips",
                "Represent counts, so int is appropriate. Counts should not contain fractional clips."
              ],
              [
                "is_active = True",
                "Stores a boolean status. Use the exact capitalisation True or False."
              ],
              [
                "completion_rate = reviewed_clips / total_clips",
                "Divides the two integers. The / operator produces a float, appropriate for a ratio."
              ],
              [
                "f\"Completion: {completion_rate:.1%}\"",
                "Formats the ratio as a percentage with one decimal place. A ratio of 0.64 is displayed as 64.0%."
              ],
              [
                "additional_text = input(...)",
                "Collects keyboard input as a string, even if the user types digits."
              ],
              [
                "additional_clips = int(additional_text)",
                "Converts digit text to an integer. Invalid text raises ValueError, which a later lesson will teach you to handle."
              ]
            ],
            "commands": "python day_02_data_summary.py\ngit status\ngit add day_02_data_summary.py\ngit commit -m \"Build Python data summary script\"",
            "troubleshooting": [
              [
                "TypeError when adding input to a count",
                "Inspect the input variable with type(). Convert the text to int or float before numeric arithmetic."
              ],
              [
                "ValueError during int() conversion",
                "The supplied text is not a valid integer, or it contains a decimal point. Try a whole-number input; use float() only if fractional values are genuinely valid."
              ],
              [
                "A percentage is displayed as 0.6 instead of 60%",
                "Use a percentage format specifier such as :.0% or multiply by 100 for a manually formatted value. Do not multiply and also use percentage formatting."
              ],
              [
                "The remaining count is negative",
                "The example has not yet added range validation. Check whether reviewed_clips exceeds total_clips; validation will be developed in later lessons."
              ],
              [
                "The old output still appears",
                "Save with Ctrl+S, confirm the filename and run the intended script from the project folder."
              ]
            ],
            "experiments": [
              "Change reviewed_clips to 725 and predict the completion percentage before running the script.",
              "Replace the integer 1000 with the string \"1000\" and observe what happens to subtraction. Inspect the types and correct the data model.",
              "Try entering 40.5 when the script asks for an integer. Read the ValueError and explain why int() rejects it.",
              "Change the f-string format from :.1% to :.0% and compare the displayed precision."
            ],
            "fileName": "day_02_data_summary.py",
            "projectFolder": "applied-ai-labs",
            "projectTree": [
              "applied-ai-labs/",
              "├── hello.py",
              "└── day_02_data_summary.py"
            ],
            "labTitle": "Build a data summary with Python fundamentals",
            "resultDescription": "A script that accepts values, converts types and produces a clear summary.",
            "runCommand": "python day_02_data_summary.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Classify and inspect values",
              "problem": "Create value_inspector.py with one example each of an integer, float, string and boolean. Print each value and its type.",
              "objective": "Recognise the four core built-in types and inspect values at runtime.",
              "requirements": [
                "Create four descriptively named variables.",
                "Use type() for each variable.",
                "Print both a label and the resulting type."
              ],
              "expected": "Four clearly labelled values whose types are int, float, str and bool.",
              "evaluation": [
                "All four values use the intended literal forms.",
                "The output makes it clear which value is being inspected.",
                "The program runs without errors."
              ],
              "hint": "Use values such as 12, 4.5, \"batch-A\" and True. Remember that text needs quotes.",
              "solution": "clip_count = 12\nquality_score = 4.5\nbatch_name = \"batch-A\"\nis_complete = True\n\nprint(\"clip_count:\", clip_count, type(clip_count))\nprint(\"quality_score:\", quality_score, type(quality_score))\nprint(\"batch_name:\", batch_name, type(batch_name))\nprint(\"is_complete:\", is_complete, type(is_complete))",
              "explanation": "The values are written using different literal forms, and Python assigns each its corresponding built-in type. type() lets you verify rather than infer."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Calculate a review summary",
              "problem": "A dataset contains 2400 records and 1860 have been reviewed. Calculate the remaining records and completion percentage, then print a readable summary.",
              "objective": "Combine integer arithmetic, division and f-string formatting.",
              "requirements": [
                "Use variables for total and reviewed records.",
                "Calculate remaining records with subtraction.",
                "Calculate the completion ratio with /.",
                "Display the completion rate as a percentage with one decimal place."
              ],
              "expected": "Remaining records: 540; completion rate: 77.5%.",
              "evaluation": [
                "The arithmetic is correct.",
                "The completion rate is calculated from the two variables rather than hard-coded.",
                "The output uses an f-string and percentage formatting."
              ],
              "hint": "The completion ratio is reviewed / total. The f-string format specifier :.1% displays one decimal place as a percentage.",
              "solution": "total_records = 2400\nreviewed_records = 1860\nremaining_records = total_records - reviewed_records\ncompletion_rate = reviewed_records / total_records\n\nprint(f\"Remaining records: {remaining_records}\")\nprint(f\"Completion rate: {completion_rate:.1%}\")",
              "explanation": "The ratio is 0.775, which percentage formatting displays as 77.5%. Deriving the result from variables means the report updates when the inputs change."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Repair a type mismatch",
              "problem": "The following code fails. Explain why, inspect the relevant values and correct it so the user can enter a number of completed tasks and the program calculates the remaining tasks: completed = input(\"Completed tasks: \"); total = 50; remaining = total - completed.",
              "objective": "Identify a string/integer mismatch and convert input at the correct boundary.",
              "requirements": [
                "Explain the type returned by input().",
                "Convert the entered value to an integer before subtraction.",
                "Print the result with a clear label.",
                "Test with a valid input such as 12."
              ],
              "expected": "For an input of 12, the program reports 38 remaining tasks.",
              "evaluation": [
                "The explanation identifies input() as returning str.",
                "Conversion occurs before arithmetic.",
                "The corrected program produces the expected result."
              ],
              "hint": "Use a second variable such as completed_text for the raw input and completed_count for the converted integer.",
              "solution": "completed_text = input(\"Completed tasks: \")\ncompleted_count = int(completed_text)\ntotal = 50\nremaining = total - completed_count\nprint(f\"Remaining tasks: {remaining}\")",
              "explanation": "The original code attempted to subtract a string from an integer. Converting the text to int makes the operands compatible. This version assumes valid integer input; defensive handling is a later topic."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Build a typed batch report",
              "problem": "Create a script that records a batch name, total items, completed items, a quality score and an active/inactive flag. Print a report with a completion percentage and remaining count. Ask the user for an additional completed count and print the updated total.",
              "objective": "Combine variable naming, type selection, arithmetic, formatted output and input conversion in one small program.",
              "requirements": [
                "Use str, int, float and bool for appropriate data.",
                "Calculate the completion rate rather than hard-coding it.",
                "Use f-strings for the report.",
                "Convert the additional input before adding it.",
                "Keep raw input and converted numeric values in clearly named variables."
              ],
              "expected": "A readable report followed by an updated completed count.",
              "evaluation": [
                "Every variable has a meaningful name and appropriate type.",
                "All calculated values are derived from source variables.",
                "The input is converted before arithmetic.",
                "The output is clearly formatted and the program runs from the terminal."
              ],
              "hint": "Separate the script into data setup, calculations, report output, input conversion and updated output. Do not add loops or exception handling yet; those belong to later lessons.",
              "solution": "batch_name = \"batch-07\"\ntotal_items = 800\ncompleted_items = 520\nquality_score = 0.97\nis_active = True\n\ncompletion_rate = completed_items / total_items\nremaining_items = total_items - completed_items\nprint(f\"Batch: {batch_name}\")\nprint(f\"Active: {is_active}\")\nprint(f\"Quality score: {quality_score:.0%}\")\nprint(f\"Completed: {completed_items}/{total_items} ({completion_rate:.1%})\")\nprint(f\"Remaining: {remaining_items}\")\n\nadditional_text = input(\"Additional completed items: \")\nadditional_items = int(additional_text)\ncompleted_items += additional_items\nprint(f\"Updated completed items: {completed_items}\")",
              "explanation": "The script uses each core type for a suitable purpose, derives metrics from the stored data, formats them for a reader and converts user input at the boundary before performing arithmetic. It intentionally leaves range checking and exception handling for later lessons."
            }
          ],
          "quiz": [
            {
              "q": "What is the result of the expression 10 + 5?",
              "options": [
                "The string \"105\"",
                "The integer 15",
                "The boolean True",
                "A syntax error"
              ],
              "answer": 1,
              "why": "Both operands are integers, so + performs numeric addition and produces the integer 15."
            },
            {
              "q": "Which statement best describes a variable in Python?",
              "options": [
                "A permanent storage box with a fixed type",
                "A name bound to a value/object",
                "A special kind of loop",
                "A file on disk"
              ],
              "answer": 1,
              "why": "A variable name refers to an object. Python allows the name to be rebound to another value, including one of a different type."
            },
            {
              "q": "What is the type of \"42\"?",
              "options": [
                "int",
                "float",
                "str",
                "bool"
              ],
              "answer": 2,
              "why": "Quotes make it a string literal. Its contents look numeric, but the value is text until converted."
            },
            {
              "q": "What does type(3.0) return?",
              "options": [
                "int",
                "float",
                "str",
                "bool"
              ],
              "answer": 1,
              "why": "A numeric literal containing a decimal point is a float, even when its fractional part is zero."
            },
            {
              "q": "What is the difference between `=` and `==`?",
              "options": [
                "They both assign values",
                "One assigns; the other compares",
                "One is for strings only",
                "There is no difference"
              ],
              "answer": 1,
              "why": "`=` is the assignment operator. `==` compares two values and produces a boolean."
            },
            {
              "q": "What does 17 % 5 evaluate to?",
              "options": [
                "3",
                "3.4",
                "2",
                "5"
              ],
              "answer": 2,
              "why": "Modulo returns the remainder. Five goes into seventeen three times, with two left over."
            },
            {
              "q": "What type of value does input() return?",
              "options": [
                "int",
                "float",
                "str",
                "It depends on what the user types"
              ],
              "answer": 2,
              "why": "input() returns text in every case. Numeric-looking input must be converted before numeric operations."
            },
            {
              "q": "Which error is most likely when int(\"twelve\") is evaluated?",
              "options": [
                "TypeError",
                "ValueError",
                "NameError",
                "ImportError"
              ],
              "answer": 1,
              "why": "The conversion target int is valid, but the supplied text does not represent an integer, so Python raises ValueError."
            }
          ],
          "competency": "Write and run a small Python script that stores values using appropriate built-in types, inspects them, performs arithmetic and comparisons, formats a readable report and converts numeric text before using it in calculations."
        },
        {
          "day": 3,
          "title": "Control flow and boolean logic",
          "subtitle": "Make programs choose different paths using conditions and loops.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain how a program normally executes statements in sequence and how control flow changes that sequence.",
            "Evaluate comparison expressions and combine boolean values with and, or and not.",
            "Write if, elif and else branches that handle mutually exclusive cases.",
            "Use truthiness deliberately and distinguish a boolean value from a truthy or falsy value.",
            "Repeat work with for and while loops, using range() and loop variables correctly.",
            "Control repetition with break and continue, and avoid accidental infinite loops.",
            "Trace a small program and test boundary cases rather than checking only the happy path."
          ],
          "prerequisites": [
            "Day 1 and Day 2 completed: you can run a Python file and understand variables, built-in types, comparisons and expressions.",
            "A project folder named applied-ai-labs and access to the VS Code integrated terminal.",
            "You do not need prior experience with if statements or loops."
          ],
          "concept": {
            "intro": "So far, your Python scripts have mostly run from top to bottom: one statement, then the next. Real applications must make decisions and repeat work. A review tool may accept a record only when it meets a quality threshold, classify a batch according to its completion rate, or process every item in a collection. These behaviours are built from control flow. This lesson develops the reasoning first, then turns it into Python code you can trace, test and explain.",
            "sections": [
              [
                "Execution order: sequence, selection and repetition",
                "A Python program normally executes statements in sequence, from top to bottom. **Control flow** describes which statement runs next. There are three basic patterns: sequence (do these steps in order), selection (choose a path based on a condition) and repetition (run a block again). An `if` statement provides selection; `for` and `while` provide repetition. Most application logic is built by combining these simple patterns. When debugging, ask which path the program actually took and what condition caused that path."
              ],
              [
                "Conditions are expressions that produce booleans",
                "A condition is an expression Python evaluates as true or false. Comparisons such as `score >= 0.8`, `status == \"ready\"` and `attempts != 0` produce a `bool`. The comparison operators are `<`, `<=`, `>`, `>=`, `==` and `!=`. Remember the distinction from Day 2: `=` assigns a value; `==` compares values. A condition is not a special kind of text or command. It is an expression whose result controls which branch runs."
              ],
              [
                "Combining conditions with and, or and not",
                "Boolean operators combine or reverse truth values. `and` is true only when both sides are true; `or` is true when at least one side is true; `not` reverses a truth value. For example, `score >= 0.8 and is_active` requires both requirements. `file_count == 0 or not is_active` is true when either condition holds. Use parentheses when they make the intended grouping easier to read. Python evaluates `not` before `and`, and `and` before `or`, but clarity is more important than relying on precedence from memory."
              ],
              [
                "The if statement: run a block only when a condition is true",
                "An `if` statement evaluates its condition. If the result is true, Python executes the indented block; if false, it skips that block and continues after it. The colon marks the start of the block, and indentation defines which statements belong to it. Python conventionally uses four spaces. Indentation is part of the language syntax, not merely visual formatting. Keep statements that belong to the same branch aligned, and avoid mixing tabs and spaces."
              ],
              [
                "elif and else: choosing between alternatives",
                "Use `elif` when another condition should be checked only if earlier conditions were false. Use `else` for the remaining cases when none of the earlier conditions matched. Python checks branches from top to bottom and executes at most one branch in an `if`/`elif`/`else` chain. ==Order matters: a broad condition placed first can make a narrower condition unreachable.== For example, checking `score >= 0` before `score >= 90` means the high-score branch never runs. Put the most specific relevant cases first, or design non-overlapping ranges."
              ],
              [
                "Truthiness: values can act as conditions",
                "A condition does not always have to be an explicit comparison. Python treats some values as falsy: `False`, `None`, numeric zero, and empty strings or collections. Most other values are truthy. For example, `if project_name:` checks whether the string is non-empty. This can be concise, but use it only when the meaning is clear. `if reviewed_count:` means “the count is non-zero”, not “the count is valid” or “the count is positive”. For important business rules, an explicit comparison such as `reviewed_count > 0` is often easier to understand."
              ],
              [
                "for loops: repeat once for each item",
                "A `for` loop takes each item from an iterable, one at a time, and runs the indented block for that item. A string provides characters; a list provides its elements; `range()` provides a sequence of integers. In `for attempt in range(3):`, the loop variable is assigned 0, then 1, then 2. The stop value is excluded. A `for` loop is a good choice when you have a collection to process or a known sequence of items. It avoids manually maintaining a counter for many common tasks."
              ],
              [
                "range(): controlling a counted loop",
                "`range(stop)` produces integers starting at zero and ending before `stop`. `range(start, stop)` starts at `start` and still excludes `stop`. `range(start, stop, step)` changes the increment. Thus `range(1, 5)` produces 1, 2, 3, 4, not 5. This stop-exclusive behaviour is useful because the number of values in `range(n)` is exactly `n`. If a loop runs one time too few or too many, inspect the start and stop values before changing the loop body."
              ],
              [
                "while loops: repeat while a condition remains true",
                "A `while` loop checks a condition before each iteration. If it is true, the body runs; then Python checks the condition again. The loop stops when the condition becomes false. This is useful when the number of repetitions is not known in advance, such as asking for input until the user enters a valid choice. ==The body must make progress toward a stopping condition.== If the condition never becomes false, the loop continues indefinitely. Update the relevant variable or use a clear exit path."
              ],
              [
                "break and continue: changing a loop's path",
                "`break` exits the nearest enclosing loop immediately. `continue` skips the rest of the current iteration and moves to the next one. Use `break` when a stopping event occurs, such as finding the record you were searching for. Use `continue` when the current item should be skipped, such as ignoring a blank label. These statements can simplify a loop, but too many exits can make behaviour hard to follow. Prefer a straightforward loop body and use them only when they make the intent clearer."
              ],
              [
                "Common control-flow bugs and how to reason about them",
                "Typical mistakes include using `=` instead of `==`, forgetting the colon, indenting a statement into the wrong block, ordering conditions incorrectly, misunderstanding `range()`'s excluded stop value, and writing a `while` loop that never updates its condition. Debug by tracing one concrete input: write down each condition and whether it is true, identify the branch taken, and track loop variables after each iteration. Test boundary values such as zero, the exact threshold and one value on either side. A program that works for one ordinary input may still fail at the boundaries."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 3 OUTCOME",
                "text": "You will be able to make a Python program choose between paths, repeat a task over data or a count, and explain why each branch or loop iteration runs."
              },
              {
                "type": "heading",
                "text": "1. Compare values and predict the boolean result"
              },
              {
                "type": "code",
                "filename": "boolean_conditions.py",
                "language": "python",
                "caption": "Every comparison produces True or False",
                "code": "quality_score = 0.92\nminimum_score = 0.85\nreviewed_count = 12\n\nprint(quality_score >= minimum_score)\nprint(reviewed_count == 0)\nprint(quality_score < 1.0)",
                "explain": "The first comparison is True because 0.92 is at least 0.85. The second is False because the count is 12. The third is True because 0.92 is less than 1.0."
              },
              {
                "type": "table",
                "headers": [
                  "Expression",
                  "Result",
                  "Reason"
                ],
                "rows": [
                  [
                    "8 > 5",
                    "True",
                    "8 is greater than 5."
                  ],
                  [
                    "`4 == 4`",
                    "True",
                    "The values are equal."
                  ],
                  [
                    "7 != 7",
                    "False",
                    "The values are not different."
                  ],
                  [
                    "3 <= 2",
                    "False",
                    "3 is not less than or equal to 2."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "2. Combine conditions with boolean operators"
              },
              {
                "type": "code",
                "filename": "boolean_logic.py",
                "language": "python",
                "caption": "Combine independent requirements",
                "code": "quality_score = 0.92\nis_active = True\nreviewed_count = 12\n\ncan_publish = quality_score >= 0.85 and is_active\nneeds_attention = reviewed_count == 0 or not is_active\n\nprint(can_publish)\nprint(needs_attention)",
                "explain": "can_publish is True only when both the score threshold and active status are satisfied. needs_attention is True if there are no reviewed items or the project is inactive."
              },
              {
                "type": "table",
                "headers": [
                  "A",
                  "B",
                  "A and B",
                  "A or B"
                ],
                "rows": [
                  [
                    "False",
                    "False",
                    "False",
                    "False"
                  ],
                  [
                    "False",
                    "True",
                    "False",
                    "True"
                  ],
                  [
                    "True",
                    "False",
                    "False",
                    "True"
                  ],
                  [
                    "True",
                    "True",
                    "True",
                    "True"
                  ]
                ]
              },
              {
                "type": "note",
                "label": "Read the condition as a sentence",
                "text": "Before writing a complex condition, say it in plain English. For example: “The batch can be published when its quality score meets the minimum and the project is active.” Then translate each requirement into a comparison and connect them with and."
              },
              {
                "type": "heading",
                "text": "3. Use if to select a path"
              },
              {
                "type": "code",
                "filename": "simple_decision.py",
                "language": "python",
                "caption": "The indented block runs only when the condition is true",
                "code": "quality_score = 0.92\n\nif quality_score >= 0.85:\n    print(\"Quality threshold met\")\n\nprint(\"Assessment finished\")",
                "explain": "Python evaluates the condition. Because it is true, the indented print statement runs. The final print statement is outside the if block, so it runs regardless of the condition."
              },
              {
                "type": "diagram",
                "steps": [
                  "Evaluate the condition",
                  "True → execute the indented block",
                  "False → skip the block",
                  "Continue after the if statement"
                ]
              },
              {
                "type": "heading",
                "text": "4. Use elif and else for multiple outcomes"
              },
              {
                "type": "code",
                "filename": "classify_quality.py",
                "language": "python",
                "caption": "Order the ranges so every score receives one classification",
                "code": "quality_score = 0.78\n\nif quality_score >= 0.90:\n    label = \"Excellent\"\nelif quality_score >= 0.80:\n    label = \"Acceptable\"\nelif quality_score >= 0.70:\n    label = \"Needs review\"\nelse:\n    label = \"Below minimum\"\n\nprint(f\"Quality classification: {label}\")",
                "explain": "Python checks the conditions in order and runs only the first matching branch. A score of 0.78 fails the first two checks, meets the third, and is classified as Needs review."
              },
              {
                "type": "table",
                "headers": [
                  "Score",
                  "Classification",
                  "Branch"
                ],
                "rows": [
                  [
                    "0.95",
                    "Excellent",
                    "First if"
                  ],
                  [
                    "0.84",
                    "Acceptable",
                    "First elif"
                  ],
                  [
                    "0.75",
                    "Needs review",
                    "Second elif"
                  ],
                  [
                    "0.62",
                    "Below minimum",
                    "else"
                  ]
                ]
              },
              {
                "type": "note",
                "label": "Why branch order matters",
                "text": "If you put if quality_score >= 0.70 first, every score above 0.70 enters that branch and the later 0.80 and 0.90 branches are never reached. Check narrower, higher thresholds before broader, lower thresholds."
              },
              {
                "type": "heading",
                "text": "5. Understand truthy and falsy values"
              },
              {
                "type": "code",
                "filename": "truthiness.py",
                "language": "python",
                "caption": "An empty string is falsy; a non-empty string is truthy",
                "code": "project_name = \"Dataset Review\"\noptional_note = \"\"\n\nif project_name:\n    print(\"Project name is present\")\n\nif not optional_note:\n    print(\"No optional note was supplied\")",
                "explain": "Python treats a non-empty string as truthy and an empty string as falsy. not reverses that result. This is a convenient presence check, but it does not validate the content of a value."
              },
              {
                "type": "table",
                "headers": [
                  "Value",
                  "Truth value in a condition"
                ],
                "rows": [
                  [
                    "False",
                    "Falsy"
                  ],
                  [
                    "0 or 0.0",
                    "Falsy"
                  ],
                  [
                    "\"\" (empty string)",
                    "Falsy"
                  ],
                  [
                    "[] (empty list)",
                    "Falsy"
                  ],
                  [
                    "\"ready\"",
                    "Truthy"
                  ],
                  [
                    "[1, 2]",
                    "Truthy"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "6. Use for to process a known sequence"
              },
              {
                "type": "code",
                "filename": "process_labels.py",
                "language": "python",
                "caption": "The loop body runs once for each item",
                "code": "labels = [\"approved\", \"needs_review\", \"approved\"]\n\nfor label in labels:\n    print(f\"Processing: {label}\")",
                "explain": "The for loop takes each string from labels in order and assigns it to label. The body runs three times. The loop variable is updated automatically; you do not need to increment it yourself."
              },
              {
                "type": "heading",
                "text": "7. Count iterations with range()"
              },
              {
                "type": "code",
                "filename": "range_examples.py",
                "language": "python",
                "caption": "The stop value is not included",
                "code": "for attempt in range(3):\n    print(f\"Attempt index: {attempt}\")\n\nfor batch_number in range(1, 4):\n    print(f\"Batch {batch_number}\")",
                "explain": "range(3) produces 0, 1, 2. range(1, 4) produces 1, 2, 3. The second argument is an exclusive stop, so the value 4 is not produced."
              },
              {
                "type": "table",
                "headers": [
                  "Expression",
                  "Values produced",
                  "Count"
                ],
                "rows": [
                  [
                    "range(4)",
                    "0, 1, 2, 3",
                    "4"
                  ],
                  [
                    "range(2, 5)",
                    "2, 3, 4",
                    "3"
                  ],
                  [
                    "range(1, 8, 2)",
                    "1, 3, 5, 7",
                    "4"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "8. Use while when the stopping point depends on a condition"
              },
              {
                "type": "code",
                "filename": "countdown.py",
                "language": "python",
                "caption": "Change the condition variable so the loop can finish",
                "code": "remaining = 3\n\nwhile remaining > 0:\n    print(f\"Remaining: {remaining}\")\n    remaining -= 1\n\nprint(\"Finished\")",
                "explain": "The condition is checked before every iteration. remaining decreases by one each time. When it reaches zero, remaining > 0 is false and the loop ends."
              },
              {
                "type": "note",
                "label": "Prevent an infinite loop",
                "text": "A while loop needs a reliable route to a false condition or an explicit break. If the body never changes the state used by the condition, the loop may run forever. During development, test with small values and inspect each update."
              },
              {
                "type": "heading",
                "text": "9. Skip or stop loop iterations"
              },
              {
                "type": "code",
                "filename": "skip_and_stop.py",
                "language": "python",
                "caption": "continue skips one item; break exits the loop",
                "code": "record_ids = [101, 0, 102, 103]\n\nfor record_id in record_ids:\n    if record_id == 0:\n        continue\n    if record_id == 103:\n        print(\"Stop before the final record\")\n        break\n    print(f\"Processing record {record_id}\")",
                "explain": "The zero value is skipped by continue. The loop processes 101 and 102. When it reaches 103, break exits the loop before the final processing print."
              },
              {
                "type": "heading",
                "text": "10. Revision summary"
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS MODEL",
                "text": "Conditions produce truth values. if/elif/else select one path. for repeats over an iterable. while repeats while a condition is true. range() excludes its stop value. Every loop needs a clear stopping rule."
              }
            ],
            "checkpoints": [
              {
                "prompt": "A score is 0.84 and the minimum is 0.80. What does score >= minimum evaluate to, and what type is the result?",
                "answer": "It evaluates to True, and the result has type bool. A comparison produces a boolean value."
              },
              {
                "prompt": "Why should a branch checking score >= 0.90 appear before one checking score >= 0.70?",
                "answer": "Because the broader lower threshold would also match every score at or above 0.90. If it appears first, the more specific branch is unreachable."
              },
              {
                "prompt": "What values are produced by range(2, 6), and why is 6 absent?",
                "answer": "It produces 2, 3, 4 and 5. range() includes the start and excludes the stop value."
              },
              {
                "prompt": "What must a while loop do to avoid running forever?",
                "answer": "Its body must eventually make the condition false, or the loop must reach a deliberate break. Track the state used by the condition on every iteration."
              }
            ],
            "takeaways": [
              "Control flow determines which statements run and how often.",
              "Comparisons produce bool values; and, or and not combine them.",
              "if/elif/else evaluates branches from top to bottom and runs at most one.",
              "Truthy and falsy checks are useful, but explicit comparisons can communicate business rules more clearly.",
              "for loops process each item in an iterable; range() is stop-exclusive.",
              "while loops continue while their condition remains true.",
              "break exits a loop; continue skips to its next iteration.",
              "Trace branches and test boundary values to find logic errors."
            ]
          },
          "application": {
            "scenario": "Build a batch-review decision tool. It classifies a dataset batch using its quality score and review count, processes a list of record scores, skips records that are not ready, and stops when it encounters a blocking status.",
            "setup": [
              "Open the applied-ai-labs folder from the earlier lessons in VS Code.",
              "Create a new file named day_03_control_flow.py in the project root.",
              "Open Terminal → New Terminal and confirm that the terminal is in the project folder using Get-Location.",
              "Use python --version or py --version to confirm the same Python command you used on Day 1."
            ],
            "steps": [
              [
                "Define the batch information",
                "Create variables for a batch name, quality score, active status and number of reviewed records. Use values with the types learned on Day 2."
              ],
              [
                "Classify the batch",
                "Use if, elif and else to assign a readable classification. Check high thresholds before lower thresholds."
              ],
              [
                "Apply a publication rule",
                "Combine the quality threshold and active status with and. Also check whether any records have been reviewed."
              ],
              [
                "Process record scores",
                "Loop over a list of record scores. Use continue for a score that is not ready and break when a blocking score is found."
              ],
              [
                "Run and inspect the program",
                "Predict the classification and loop output before running. Change one input at a time and explain how the path changes."
              ]
            ],
            "code": "batch_name = \"batch-07\"\nquality_score = 0.87\nis_active = True\nreviewed_count = 12\n\nif quality_score >= 0.90:\n    classification = \"Excellent\"\nelif quality_score >= 0.80:\n    classification = \"Acceptable\"\nelif quality_score >= 0.70:\n    classification = \"Needs review\"\nelse:\n    classification = \"Below minimum\"\n\nif quality_score >= 0.85 and is_active and reviewed_count > 0:\n    decision = \"Ready for publication\"\nelse:\n    decision = \"Hold for further review\"\n\nprint(f\"Batch: {batch_name}\")\nprint(f\"Classification: {classification}\")\nprint(f\"Decision: {decision}\")\n\nrecord_scores = [0.94, 0.88, 0.00, 0.91, 0.97]\nprint(\"\\nRecord processing:\")\nfor index, score in enumerate(record_scores, start=1):\n    if score == 0:\n        print(f\"Record {index}: missing score; stop this batch\")\n        break\n    if score < 0.80:\n        print(f\"Record {index}: send for review\")\n        continue\n    print(f\"Record {index}: accepted\")",
            "output": "Batch: batch-07\nClassification: Acceptable\nDecision: Ready for publication\n\nRecord processing:\nRecord 1: accepted\nRecord 2: accepted\nRecord 3: missing score; stop this batch",
            "explanation": "The first if/elif/else chain classifies the score. The separate publication condition requires all three checks to be true. enumerate() supplies a position starting at 1 alongside each score. The loop stops at the zero score; a score below 0.80 would instead be sent for review and skipped with continue.",
            "codeWalkthrough": [
              [
                "The classification chain",
                "Checks the most selective score thresholds first. Exactly one classification is assigned."
              ],
              [
                "The publication condition",
                "and requires the quality threshold, active flag and positive review count to all be true."
              ],
              [
                "enumerate(record_scores, start=1)",
                "Produces an index and a score for each item, making the printed record numbers human-friendly."
              ],
              [
                "`if score == 0:` ... `break`",
                "Treats the zero score as a blocking missing value and exits the loop immediately."
              ],
              [
                "if score < 0.80: ... continue",
                "Sends a low score for review, then skips the accepted message for that iteration."
              ]
            ],
            "commands": "python day_03_control_flow.py\ngit status\ngit add day_03_control_flow.py\ngit commit -m \"Build batch review control flow tool\"",
            "troubleshooting": [
              [
                "A high score receives the wrong classification",
                "Check the order of your elif conditions. A broad lower threshold may be capturing values before a higher threshold is tested."
              ],
              [
                "The program prints both branch messages",
                "The messages may belong to separate if statements, or the indentation may place a print outside the intended branch. Check the block structure."
              ],
              [
                "A loop runs one fewer or one more time than expected",
                "Write down the values produced by range(). ==The stop value is excluded.=="
              ],
              [
                "A while loop never ends",
                "Inspect the variable used in the condition and confirm that the loop body changes it or reaches a deliberate break."
              ],
              [
                "continue does not skip the whole loop",
                "continue skips only the remainder of the current iteration. The next iteration begins immediately."
              ],
              [
                "A condition gives an unexpected result",
                "Print or inspect each operand and its type. Check whether you intended and or or, and use parentheses to make grouping explicit."
              ]
            ],
            "experiments": [
              "Change quality_score to 0.93, 0.82, 0.72 and 0.60. Predict the classification for each value before running the program.",
              "Set is_active to False while keeping the other publication conditions true. Explain why the decision changes.",
              "Replace the record score list with [0.75, 0.95, 0.68]. Observe how continue affects the messages.",
              "Move the zero score to the end of the list. Explain why the loop processes more records before stopping.",
              "Change range(1, 4) to range(1, 5). List the additional value and explain the stop-exclusive rule."
            ],
            "fileName": "day_03_control_flow.py",
            "projectFolder": "applied-ai-labs",
            "projectTree": [
              "applied-ai-labs/",
              "├── hello.py",
              "├── day_02_data_summary.py",
              "└── day_03_control_flow.py"
            ],
            "labTitle": "Build a decision-driven batch review script",
            "resultDescription": "A script that uses conditions and loops to classify records and report decisions.",
            "runCommand": "python day_03_control_flow.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Choose the correct branch",
              "problem": "Create a script that reads a quality score stored in a variable and prints one of three messages: Excellent for a score of at least 0.90, Acceptable for a score of at least 0.80, or Needs review for anything lower.",
              "objective": "Write an ordered if/elif/else chain and understand why branch order matters.",
              "requirements": [
                "Create a variable named quality_score.",
                "Check the 0.90 threshold before the 0.80 threshold.",
                "Use else for the remaining values.",
                "Test one value in each classification range."
              ],
              "expected": "A score of 0.95 prints Excellent, 0.84 prints Acceptable, and 0.72 prints Needs review.",
              "evaluation": [
                "The branches are mutually exclusive.",
                "The higher threshold is checked first.",
                "All three test values receive the expected label."
              ],
              "hint": "Start with if quality_score >= 0.90, then elif quality_score >= 0.80, then else.",
              "solution": "quality_score = 0.84\n\nif quality_score >= 0.90:\n    print(\"Excellent\")\nelif quality_score >= 0.80:\n    print(\"Acceptable\")\nelse:\n    print(\"Needs review\")",
              "explanation": "Python runs only the first matching branch. Testing the higher threshold first prevents it from being captured by the broader lower threshold."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Combine publication requirements",
              "problem": "A batch can be published only when its quality score is at least 0.85, it is active, and at least one record has been reviewed. Create variables for all three facts and print either Ready to publish or Hold for review.",
              "objective": "Translate a multi-part business rule into a boolean condition.",
              "requirements": [
                "Use a float for the quality score, a bool for active status and an int for the review count.",
                "Combine the three requirements with and.",
                "Test what happens when each individual requirement is false."
              ],
              "expected": "When all requirements are true, print Ready to publish. If any one requirement is false, print Hold for review.",
              "evaluation": [
                "All three checks are present.",
                "and is used because every requirement must be satisfied.",
                "Changing any one requirement to false changes the decision."
              ],
              "hint": "Read the rule aloud: score is high enough AND the batch is active AND the reviewed count is greater than zero.",
              "solution": "quality_score = 0.91\nis_active = True\nreviewed_count = 10\n\nif quality_score >= 0.85 and is_active and reviewed_count > 0:\n    print(\"Ready to publish\")\nelse:\n    print(\"Hold for review\")",
              "explanation": "The and operator returns true only when every condition is true. A single unmet requirement is enough to send the batch to the hold path."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Repair a loop that never stops",
              "problem": "The following program is intended to count down from 3, but it never finishes: remaining = 3; while remaining > 0: print(remaining). Explain the cause and repair the loop.",
              "objective": "Understand how a while condition is reevaluated and why loop state must change.",
              "requirements": [
                "Explain why the condition remains true in the original program.",
                "Update remaining inside the loop.",
                "Print Finished after the loop ends.",
                "Run the corrected version and verify the sequence."
              ],
              "expected": "The program prints 3, 2, 1 and then Finished.",
              "evaluation": [
                "The explanation identifies the unchanged loop variable.",
                "The update is inside the while block.",
                "The loop terminates at zero."
              ],
              "hint": "Subtract one from remaining on each iteration. Use remaining -= 1 inside the indented block.",
              "solution": "remaining = 3\n\nwhile remaining > 0:\n    print(remaining)\n    remaining -= 1\n\nprint(\"Finished\")",
              "explanation": "The original loop never changed remaining, so remaining > 0 stayed true. The corrected body reduces it on every iteration until the condition becomes false."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Build a record triage loop",
              "problem": "Create a list of numeric record scores. Process them in order: skip scores below 0.70 by printing Send for review, stop processing when a score is exactly 0, and print Accepted for all other scores. Include a human-readable record number in each message.",
              "objective": "Combine a for loop, a compound branch, continue and break in a predictable processing flow.",
              "requirements": [
                "Use a list with at least five scores, including one low score and one zero.",
                "Use enumerate(..., start=1) to number records.",
                "Check the zero stop condition before the low-score condition.",
                "Use continue for low scores and break for zero.",
                "Print Accepted only for scores that reach the final statement."
              ],
              "expected": "Low scores are sent for review, the zero score stops the loop, and later records are not processed.",
              "evaluation": [
                "The zero check happens before the low-score check.",
                "continue skips the accepted message for low scores.",
                "break prevents later records from being processed.",
                "Record numbering begins at 1."
              ],
              "hint": "A useful loop structure is: check stop condition, check skip condition, then process the remaining item.",
              "solution": "scores = [0.91, 0.62, 0.84, 0.00, 0.96]\n\nfor record_number, score in enumerate(scores, start=1):\n    if score == 0:\n        print(f\"Record {record_number}: stop; score is missing\")\n        break\n    if score < 0.70:\n        print(f\"Record {record_number}: send for review\")\n        continue\n    print(f\"Record {record_number}: accepted\")",
              "explanation": "The loop evaluates each score in order. A zero triggers break, a low non-zero score triggers continue, and only scores that pass both checks reach the accepted message."
            }
          ],
          "quiz": [
            {
              "q": "Which statement describes control flow?",
              "options": [
                "The names used for variables",
                "The order in which statements are executed",
                "The colour of the editor",
                "The type of a Python file"
              ],
              "answer": 1,
              "why": "Control flow determines which statements run, in what order and how often."
            },
            {
              "q": "What type of value does the expression 8 >= 8 produce?",
              "options": [
                "int",
                "str",
                "bool",
                "float"
              ],
              "answer": 2,
              "why": "A comparison evaluates to a boolean. Since 8 is equal to 8, the result is True."
            },
            {
              "q": "When is the expression A and B true?",
              "options": [
                "When either A or B is true",
                "Only when both A and B are true",
                "Only when both are false",
                "Whenever A is false"
              ],
              "answer": 1,
              "why": "and requires both operands to be truthy for the combined expression to be true."
            },
            {
              "q": "Why should a score >= 0.90 branch come before score >= 0.70?",
              "options": [
                "Python requires alphabetical order",
                "The lower threshold would capture high scores first",
                "elif cannot compare floats",
                "The higher threshold is always false"
              ],
              "answer": 1,
              "why": "The lower threshold also matches values at or above 0.90. If checked first, the more specific high-score branch is unreachable."
            },
            {
              "q": "What values does range(1, 4) produce?",
              "options": [
                "1, 2, 3, 4",
                "0, 1, 2, 3",
                "1, 2, 3",
                "2, 3, 4"
              ],
              "answer": 2,
              "why": "range() includes its start and excludes its stop, so the values are 1, 2 and 3."
            },
            {
              "q": "Which loop is usually suitable when processing every item in a list?",
              "options": [
                "for",
                "if",
                "elif",
                "break"
              ],
              "answer": 0,
              "why": "A for loop takes each item from an iterable and runs the loop body for it."
            },
            {
              "q": "What is the main risk when a while loop never changes the state used by its condition?",
              "options": [
                "It becomes a function",
                "It may run indefinitely",
                "It converts integers to strings",
                "It skips the first iteration"
              ],
              "answer": 1,
              "why": "If the condition remains true and no break is reached, the loop has no natural stopping point."
            },
            {
              "q": "What is the difference between break and continue?",
              "options": [
                "They both exit the program",
                "break skips one iteration; continue exits the loop",
                "break exits the nearest loop; continue skips to its next iteration",
                "There is no difference"
              ],
              "answer": 2,
              "why": "break exits the nearest enclosing loop. continue skips the remainder of the current iteration and proceeds to the next one."
            }
          ],
          "competency": "Write a Python script that uses comparisons and boolean operators to select correct business-rule branches, processes a sequence with a for loop, controls iteration with break or continue, and uses a while loop with a reliable stopping condition."
        },
        {
          "day": 4,
          "title": "Collections: strings, lists, tuples and dictionaries",
          "subtitle": "Represent and organise related data with the right structure.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain why collections are useful when a program must work with multiple related values.",
            "Read, index, slice and iterate over strings and lists.",
            "Choose between a list and a tuple based on whether a sequence should change.",
            "Create and update dictionaries using meaningful keys and values.",
            "Work with nested collections such as a list of dictionaries.",
            "Select an appropriate collection for a small data-processing task and avoid common mutation and lookup errors."
          ],
          "prerequisites": [
            "Day 1 completed: a working Python interpreter, VS Code project folder and terminal workflow.",
            "Day 2 completed: variables, strings, numbers, booleans, indexing-ready values and basic type inspection.",
            "Day 3 completed: conditions, for loops, while loops, break and continue.",
            "No prior knowledge of Python collections is required."
          ],
          "concept": {
            "intro": "Real applications rarely process one isolated value at a time. A dataset may contain hundreds of record identifiers; a project record may have a name, status and quality score; a sentence may need to be inspected character by character. Python collections let you group related information and work with it systematically. This lesson builds from strings to lists, tuples and dictionaries, then combines them into a realistic structure: a list of records where each record is represented by a dictionary. You will learn not only the syntax, but how to choose a structure, predict how it behaves and avoid mistakes such as changing a collection unexpectedly or confusing a list position with a dictionary key.",
            "sections": [
              [
                "Why collections exist",
                "A variable can hold one value, but a real task often involves many values that belong together. Imagine reviewing 500 clip identifiers. Creating a separate variable for every identifier would be awkward, repetitive and difficult to process with a loop. A **collection** groups multiple values under one name. You can inspect its size, retrieve an item, iterate over its contents and pass the whole group to a function. Different collections solve different problems: strings represent text, lists represent ordered changeable sequences, tuples represent ordered fixed groupings, and dictionaries represent mappings from keys to values."
              ],
              [
                "Strings are ordered sequences of characters",
                "A **string** (`str`) is text. Python treats a string as an ordered sequence of characters, so each character has a position called an index. Indexing starts at zero: in `\"NORTH\"`, index `0` is `\"T\"` and index `1` is `\"I\"`. Negative indexes count from the end: `-1` refers to the final character. You can use `len()` to find the number of characters. Strings are useful for names, labels, identifiers and file content. They are sequences, but they are not lists: a string is immutable, which means you cannot replace one character in place."
              ],
              [
                "Indexing and slicing: retrieve part of a sequence",
                "Use square brackets to retrieve an item by index: `items[0]` gets the first item. A **slice** retrieves a range using `sequence[start:stop]`; the start is included and the stop is excluded. For example, `\"PYTHON\"[1:4]` produces `\"YTH\"`. Leaving out the start begins at the beginning; leaving out the stop continues to the end. A step can be added as `sequence[start:stop:step]`. Indexing asks for one position and raises `IndexError` if it does not exist. Slicing is more forgiving: a stop beyond the end is clipped to the sequence boundary."
              ],
              [
                "Lists: ordered collections that can change",
                "A **list** stores an ordered sequence of items. Create one with square brackets: `clip_ids = [\"C101\", \"C102\", \"C103\"]`. Lists preserve order, allow duplicate values and can contain values of different types, although a consistent element type is often easier to work with. Access items with indexes, check the number of items with `len()`, and iterate with `for`. Lists are **mutable**: you can append, remove, replace and reorder items after creating the list. This makes them useful for queues, batches of records, results and data that grows as a program runs."
              ],
              [
                "List methods: add, remove and inspect items",
                "Common list operations include `append()` to add one item at the end, `extend()` to add items from another iterable, `insert()` to add at a position, `remove()` to remove the first matching value, `pop()` to remove and return an item, and `sort()` to sort the list in place. `count()` counts occurrences and `index()` finds the first matching position. These methods do not all behave the same way: `pop()` returns a value, while `append()` changes the list and returns `None`. Use `in` to test membership. Choose the operation that expresses the intent rather than rebuilding a list unnecessarily."
              ],
              [
                "Mutability and aliasing: two names can refer to one list",
                "A list can be changed after it is created. If you assign `second = first`, Python does not create a second independent list; both names refer to the same list object. Changing it through either name is visible through the other. This is called **aliasing**. ==If you need a separate list, assignment is not enough.== If you need a shallow copy of the outer list, use `first.copy()` or `first[:]`. A shallow copy does not recursively copy nested objects, so nested lists or dictionaries may still be shared. Understanding this distinction prevents surprising side effects when a collection is passed to another part of a program."
              ],
              [
                "Tuples: ordered groupings that should not be reassigned",
                "A **tuple** is an ordered sequence, usually written with parentheses: `dimensions = (1920, 1080)`. Tuples support indexing, slicing, `len()` and iteration, just like lists. Their key difference is that a tuple is immutable: you cannot replace or append its elements after creation. This makes tuples useful for fixed groupings such as coordinates, width-and-height pairs or a function result with a stable shape. A one-item tuple needs a trailing comma: `(42,)`; `(42)` is just the integer `42` inside parentheses. A tuple containing a mutable object does not make that inner object immutable."
              ],
              [
                "Dictionaries: map meaningful keys to values",
                "A **dictionary** (`dict`) stores key-value pairs. Instead of retrieving a value by its position, you retrieve it using a key that describes what the value means. For example, `record = {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94}`. Keys must be hashable; beginner code most often uses strings. Values can be any Python objects, including lists and other dictionaries. Dictionaries preserve insertion order in modern Python, but they are not primarily used as positional sequences. Use a dictionary when each value has a named role, such as a person's profile, an API response or a dataset record."
              ],
              [
                "Read, update and safely access dictionary values",
                "Use `record[\"status\"]` to retrieve a required key. ==Direct indexing raises `KeyError` when a key is missing.== Use `record.get(\"status\")` when a key may be absent; `get()` returns `None` by default, or a fallback you provide. Assigning `record[\"status\"] = \"reviewed\"` updates an existing key or creates it if it does not exist. `update()` applies multiple key-value changes. `keys()`, `values()` and `items()` expose views of dictionary contents; `items()` is especially useful when iterating over key-value pairs. Choose direct indexing when missing data should be treated as an error, and `get()` when absence is an expected case."
              ],
              [
                "Nested collections: represent records as dictionaries in a list",
                "Applications often combine collection types. A **list of dictionaries** is a natural representation for multiple records that share named fields: `records = [{\"clip_id\": \"C101\", \"score\": 0.94}, ...]`. The list represents the group and its order; each dictionary represents one record and names its fields. You can loop over the list, then read each record's fields by key. A dictionary can also contain a list, and a list can contain nested lists. Nest only when the data has a real structure; excessive nesting makes access and debugging harder. Consistent keys and value types make downstream processing much more reliable."
              ],
              [
                "Choose the right collection and debug collection errors",
                "Ask what the data represents. Use a string for text, a list for an ordered group that may change, a tuple for a fixed ordered grouping, and a dictionary for named fields or key-based lookup. Common errors reveal mismatches: `IndexError` usually means a sequence position is outside its valid range; `KeyError` means a dictionary key is absent; `TypeError` may mean an operation is unsupported or a key is unhashable; `AttributeError` may mean you called a method on the wrong type. When debugging, inspect the object's type, its length, a small sample and the exact key or index being used. Do not guess the structure of incoming data."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 4 OUTCOME",
                "text": "You will be able to choose a suitable Python collection, retrieve and update its contents, and process a list of structured records with a loop."
              },
              {
                "type": "heading",
                "text": "1. Compare the four collection types"
              },
              {
                "type": "table",
                "headers": [
                  "Type",
                  "What it represents",
                  "Ordered?",
                  "Changeable?",
                  "Typical use"
                ],
                "rows": [
                  [
                    "str",
                    "Text / characters",
                    "Yes",
                    "No",
                    "Names, labels, identifiers"
                  ],
                  [
                    "list",
                    "Sequence of items",
                    "Yes",
                    "Yes",
                    "Batches, results, queues"
                  ],
                  [
                    "tuple",
                    "Fixed sequence",
                    "Yes",
                    "No",
                    "Coordinates, fixed groups"
                  ],
                  [
                    "dict",
                    "Key-value mapping",
                    "Insertion ordered",
                    "Yes",
                    "Records, settings, API data"
                  ]
                ]
              },
              {
                "type": "note",
                "label": "A useful selection question",
                "text": "Ask: am I storing text, a sequence that changes, a fixed grouping, or named fields? Choose the structure that matches the meaning of the data."
              },
              {
                "type": "heading",
                "text": "2. Index and slice a string"
              },
              {
                "type": "code",
                "filename": "string_sequences.py",
                "language": "python",
                "caption": "Positions start at zero; negative indexes count from the end",
                "code": "project_code = \"NORTHSTAR\"\n\nprint(len(project_code))\nprint(project_code[0])\nprint(project_code[1])\nprint(project_code[-1])\nprint(project_code[0:5])\nprint(project_code[5:])",
                "explain": "The string contains ten characters. Index 0 is the first character; index -1 is the last. The slice [0:5] includes positions 0 through 4 and excludes position 5. The final slice begins at position 5 and continues to the end."
              },
              {
                "type": "table",
                "headers": [
                  "Expression",
                  "Result",
                  "Meaning"
                ],
                "rows": [
                  [
                    "text[0]",
                    "First character",
                    "One item at index 0"
                  ],
                  [
                    "text[-1]",
                    "Last character",
                    "Negative index from end"
                  ],
                  [
                    "text[1:4]",
                    "Characters at 1, 2, 3",
                    "Stop is excluded"
                  ],
                  [
                    "text[:3]",
                    "First three characters",
                    "Start defaults to 0"
                  ],
                  [
                    "text[3:]",
                    "From index 3 onward",
                    "Stop defaults to end"
                  ],
                  [
                    "text[::2]",
                    "Every second character",
                    "Step is 2"
                  ]
                ]
              },
              {
                "type": "note",
                "label": "Strings cannot be edited in place",
                "text": "An expression such as project_code[0] = \"X\" raises TypeError. Build a new string instead, for example new_code = \"X\" + project_code[1:]."
              },
              {
                "type": "heading",
                "text": "3. Create and process a list"
              },
              {
                "type": "code",
                "filename": "list_basics.py",
                "language": "python",
                "caption": "Lists preserve order and can grow",
                "code": "clip_ids = [\"C101\", \"C102\", \"C103\"]\n\nprint(clip_ids[0])\nprint(len(clip_ids))\n\nclip_ids.append(\"C104\")\nclip_ids.extend([\"C105\", \"C106\"])\n\nfor clip_id in clip_ids:\n    print(clip_id)",
                "explain": "The list begins with three identifiers. append() adds one item; extend() adds each item from another iterable. The for loop processes the resulting list in order."
              },
              {
                "type": "heading",
                "text": "4. Use list methods intentionally"
              },
              {
                "type": "code",
                "filename": "list_operations.py",
                "language": "python",
                "caption": "Some methods change a list; pop() also returns the removed item",
                "code": "review_queue = [\"C101\", \"C102\", \"C103\"]\n\nreview_queue.insert(0, \"C100\")\nreview_queue.remove(\"C102\")\nnext_clip = review_queue.pop(0)\n\nprint(\"Next:\", next_clip)\nprint(\"Remaining:\", review_queue)\nprint(\"Has C103?\", \"C103\" in review_queue)",
                "explain": "insert() places an item at a position. remove() deletes the first matching value. pop(0) removes and returns the first item. The in operator checks whether a value is present."
              },
              {
                "type": "table",
                "headers": [
                  "Operation",
                  "Effect",
                  "Returns / note"
                ],
                "rows": [
                  [
                    "append(x)",
                    "Adds x at end",
                    "Returns None"
                  ],
                  [
                    "extend(items)",
                    "Adds each item",
                    "Returns None"
                  ],
                  [
                    "insert(i, x)",
                    "Inserts at index i",
                    "Returns None"
                  ],
                  [
                    "remove(x)",
                    "Removes first matching x",
                    "Raises ValueError if absent"
                  ],
                  [
                    "pop(i)",
                    "Removes item at i",
                    "Returns removed item"
                  ],
                  [
                    "sort()",
                    "Sorts list in place",
                    "Returns None"
                  ],
                  [
                    "copy()",
                    "Creates shallow copy",
                    "New outer list"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "5. Understand shared references"
              },
              {
                "type": "code",
                "filename": "list_aliasing.py",
                "language": "python",
                "caption": "Assignment creates another reference, not another list",
                "code": "original = [\"C101\", \"C102\"]\nshared = original\ncopied = original.copy()\n\nshared.append(\"C103\")\n\nprint(original)  # ['C101', 'C102', 'C103']\nprint(shared)    # same list\nprint(copied)    # ['C101', 'C102']",
                "explain": "shared and original refer to the same list, so the append is visible through both names. copy() creates a new outer list, so copied does not receive the appended item."
              },
              {
                "type": "callout",
                "label": "IMPORTANT DISTINCTION",
                "text": "`second = first` does not copy a list. It creates another name for the same list object. Use `first.copy()` when you need a separate shallow copy of the outer list."
              },
              {
                "type": "heading",
                "text": "6. Use tuples for fixed groupings"
              },
              {
                "type": "code",
                "filename": "tuple_basics.py",
                "language": "python",
                "caption": "Tuples support sequence operations but cannot be reassigned item by item",
                "code": "frame_size = (1920, 1080)\nwidth, height = frame_size\n\nprint(frame_size[0])\nprint(width)\nprint(height)\nprint(len(frame_size))",
                "explain": "The tuple stores a fixed width-and-height pair. Unpacking assigns its two values to width and height. A tuple is iterable and indexable, but its elements cannot be reassigned."
              },
              {
                "type": "note",
                "label": "One-item tuple",
                "text": "Use a trailing comma: single_value = (42,). Without the comma, (42) is simply the integer 42."
              },
              {
                "type": "heading",
                "text": "7. Create and read a dictionary"
              },
              {
                "type": "code",
                "filename": "dictionary_basics.py",
                "language": "python",
                "caption": "Keys describe what each value means",
                "code": "record = {\n    \"clip_id\": \"C101\",\n    \"status\": \"ready\",\n    \"score\": 0.94,\n}\n\nprint(record[\"clip_id\"])\nprint(record.get(\"reviewer\", \"unassigned\"))\n\nrecord[\"status\"] = \"reviewed\"\nrecord[\"reviewer\"] = \"Asha\"\n\nprint(record)",
                "explain": "The dictionary maps descriptive string keys to values. Direct indexing reads a required key. get() supplies a fallback for a missing reviewer. Assignments update or add fields."
              },
              {
                "type": "table",
                "headers": [
                  "Expression",
                  "Purpose",
                  "If key is missing"
                ],
                "rows": [
                  [
                    "record[\"status\"]",
                    "Read a required field",
                    "Raises KeyError"
                  ],
                  [
                    "record.get(\"status\")",
                    "Read an optional field",
                    "Returns None by default"
                  ],
                  [
                    "record.get(\"status\", \"new\")",
                    "Read with fallback",
                    "Returns \"new\""
                  ],
                  [
                    "record[\"status\"] = \"ready\"",
                    "Add or update field",
                    "Creates the key"
                  ],
                  [
                    "record.items()",
                    "Iterate over key-value pairs",
                    "Empty view if dict is empty"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "8. Iterate over dictionary contents"
              },
              {
                "type": "code",
                "filename": "dictionary_iteration.py",
                "language": "python",
                "caption": "Use items() when you need both the key and value",
                "code": "record = {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94}\n\nfor key, value in record.items():\n    print(f\"{key}: {value}\")",
                "explain": "items() provides key-value pairs. The loop unpacks each pair into key and value, so the body can use both."
              },
              {
                "type": "heading",
                "text": "9. Combine collections: a list of dictionaries"
              },
              {
                "type": "code",
                "filename": "nested_records.py",
                "language": "python",
                "caption": "A list represents the batch; each dictionary represents one record",
                "code": "records = [\n    {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n    {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n    {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n]\n\nfor record in records:\n    print(record[\"clip_id\"], record[\"status\"], record[\"score\"])",
                "explain": "The outer list stores multiple records in order. Each inner dictionary uses named fields. The loop variable record refers to one dictionary at a time, so its fields are accessed with keys."
              },
              {
                "type": "heading",
                "text": "10. Filter and summarise structured records"
              },
              {
                "type": "code",
                "filename": "record_summary.py",
                "language": "python",
                "caption": "Combine collection access with the conditions and loops from Day 3",
                "code": "records = [\n    {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n    {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n    {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n]\n\nready_ids = []\nscore_total = 0.0\n\nfor record in records:\n    score_total += record[\"score\"]\n    if record[\"status\"] == \"ready\":\n        ready_ids.append(record[\"clip_id\"])\n\naverage_score = score_total / len(records)\nprint(\"Ready clips:\", ready_ids)\nprint(f\"Average score: {average_score:.2f}\")",
                "explain": "The loop reads each dictionary. It adds each score to a running total and appends the identifier when the status is ready. The final average uses the number of records. This example assumes the list is non-empty and every record has the expected keys and numeric score; later lessons will add defensive handling."
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS MODEL",
                "text": "Use strings for text, lists for changeable ordered sequences, tuples for fixed ordered groupings and dictionaries for named fields. A list of dictionaries is a practical starting point for many small data-processing tasks."
              }
            ],
            "checkpoints": [
              {
                "prompt": "Why is a list usually a better fit than several separate variables when processing 100 clip identifiers?",
                "answer": "A list groups the identifiers under one name, supports iteration and can grow or shrink. A loop can process every item without writing 100 separate statements."
              },
              {
                "prompt": "What is the difference between `items[1]` and `items[1:2]`?",
                "answer": "items[1] retrieves one item. items[1:2] returns a new list containing the slice from index 1 up to, but not including, index 2."
              },
              {
                "prompt": "If `second = first` and first is a list, why can changing second also affect first?",
                "answer": "Both names refer to the same list object. Assignment does not copy a mutable list. Use first.copy() for a separate shallow copy of the outer list."
              },
              {
                "prompt": "When would you use `record.get(\"reviewer\")` instead of `record[\"reviewer\"]`?",
                "answer": "Use get() when the key may legitimately be missing and you want a default result. Use direct indexing when the field is required and a missing key should raise an error."
              }
            ],
            "takeaways": [
              "Collections group related values so programs can process them systematically.",
              "Strings are immutable sequences; use indexes and slices to retrieve characters.",
              "Lists are ordered and mutable; methods such as append(), extend() and pop() change them.",
              "Assignment does not copy a list; names can share the same mutable object.",
              "Tuples are ordered and immutable, making them useful for fixed groupings.",
              "Dictionaries map keys to values; get() is useful for optional fields.",
              "A list of dictionaries is a practical representation for multiple structured records.",
              "Choose a collection based on the meaning and expected behaviour of the data."
            ]
          },
          "application": {
            "scenario": "Build a small batch-inspection report from structured clip records. Each record has an identifier, status and quality score. The program will count statuses, collect identifiers needing review and calculate an average score.",
            "setup": [
              "Open the applied-ai-labs folder in VS Code.",
              "Create a new file named day_04_batch_report.py in the project root.",
              "Use the integrated terminal and confirm that it is in the project folder with Get-Location.",
              "Run the script with python day_04_batch_report.py or py day_04_batch_report.py."
            ],
            "steps": [
              [
                "Represent the batch",
                "Create a list named records. Each element should be a dictionary with clip_id, status and score keys."
              ],
              [
                "Inspect the structure",
                "Print the number of records and inspect one record. Use type() if you are unsure which object is the list and which is a dictionary."
              ],
              [
                "Process the records",
                "Loop over the list. Read each dictionary's fields by key and update counters or result lists."
              ],
              [
                "Build a summary",
                "Collect identifiers whose status is review, count ready records and calculate the average score."
              ],
              [
                "Test and checkpoint",
                "Change one record, rerun the script, inspect the changed report, save the file and commit the working version with Git."
              ]
            ],
            "code": "records = [\n    {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n    {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n    {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n    {\"clip_id\": \"C104\", \"status\": \"review\", \"score\": 0.72},\n]\n\nready_count = 0\nreview_ids = []\nscore_total = 0.0\n\nfor record in records:\n    score_total += record[\"score\"]\n\n    if record[\"status\"] == \"ready\":\n        ready_count += 1\n    elif record[\"status\"] == \"review\":\n        review_ids.append(record[\"clip_id\"])\n\naverage_score = score_total / len(records)\n\nprint(f\"Total records: {len(records)}\")\nprint(f\"Ready: {ready_count}\")\nprint(f\"Needs review: {len(review_ids)}\")\nprint(f\"Average score: {average_score:.2f}\")\nprint(\"Review queue:\", review_ids)",
            "output": "Total records: 4\nReady: 2\nNeeds review: 2\nAverage score: 0.84\nReview queue: ['C102', 'C104']",
            "explanation": "The outer list holds four records. Each record is a dictionary, so the loop uses keys such as status and score to access its fields. The program maintains a counter for ready records and a list for identifiers that need review. It also accumulates the scores and divides by the number of records to calculate an average. This first version assumes the input list is non-empty and every record has all three fields with the expected types; defensive validation comes later.",
            "codeWalkthrough": [
              [
                "records = [...]",
                "Creates a list. Each element is a dictionary describing one clip. The list preserves the order of the records."
              ],
              [
                "record[\"score\"]",
                "Reads the score field from the current dictionary. Direct indexing is appropriate here because the example defines score as a required field."
              ],
              [
                "score_total += record[\"score\"]",
                "Adds the current score to the running total. The total starts at 0.0 so the calculation uses a float."
              ],
              [
                "`if record[\"status\"] == \"ready\":`",
                "Reads a named field and uses a condition to choose the correct processing path."
              ],
              [
                "review_ids.append(record[\"clip_id\"])",
                "Adds the current identifier to a separate list when the record needs review."
              ],
              [
                "len(records)",
                "Returns the number of dictionaries in the batch. The average calculation assumes this number is greater than zero."
              ],
              [
                "f\"Average score: {average_score:.2f}\"",
                "Formats the calculated float to two decimal places for a readable report."
              ]
            ],
            "commands": "python day_04_batch_report.py\ngit status\ngit add day_04_batch_report.py\ngit commit -m \"Build structured batch report\"",
            "troubleshooting": [
              [
                "TypeError: list indices must be integers or slices, not str",
                "You may be trying to access a list with a dictionary key. First select a record by position or loop variable, then use a string key on that dictionary."
              ],
              [
                "KeyError: 'score' or another field",
                "The dictionary does not contain the requested key. Inspect the record and confirm that the key spelling is consistent."
              ],
              [
                "IndexError: list index out of range",
                "The requested list position does not exist. Check len(the_list), remember that indexes start at zero and avoid assuming the list is non-empty."
              ],
              [
                "AttributeError: 'tuple' object has no attribute 'append'",
                "Tuples cannot be changed with list methods. If the sequence must grow, use a list."
              ],
              [
                "The original list changes unexpectedly after assigning another name",
                "Both variables may refer to the same list. Use .copy() when a separate shallow outer list is required."
              ],
              [
                "ZeroDivisionError while calculating the average",
                "The records list is empty. Check that it contains at least one record before dividing by len(records)."
              ]
            ],
            "experiments": [
              "Add a fifth dictionary with status ready and score 0.88. Predict the new counts and average before running the program.",
              "Change one status to hold. Observe that it is not counted as ready or added to the review list. Add a deliberate branch if the new status should be reported.",
              "Create another name with records_copy = records and append a record through records_copy. Observe that records also changes. Repeat with records.copy() and compare.",
              "Print records[0][\"clip_id\"] and explain why the first index selects a dictionary before the key selects a field."
            ],
            "fileName": "day_04_batch_report.py",
            "projectFolder": "applied-ai-labs",
            "projectTree": [
              "applied-ai-labs/",
              "├── hello.py",
              "├── day_02_data_summary.py",
              "├── day_03_control_flow.py",
              "└── day_04_batch_report.py"
            ],
            "labTitle": "Build a batch report from structured records",
            "resultDescription": "A report generated from a list of dictionaries, with record counts and review details.",
            "runCommand": "python day_04_batch_report.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Inspect a sequence",
              "problem": "Create sequence_inspector.py. Store a short project code in a string and a list of five clip identifiers. Print the first and last character of the string, the first and last identifiers, and the length of each sequence.",
              "objective": "Practise indexing, negative indexes and len() on strings and lists.",
              "requirements": [
                "Create one string and one list with meaningful names.",
                "Use index 0 and index -1.",
                "Use len() for both values.",
                "Print clear labels."
              ],
              "expected": "A readable output showing the requested first/last values and lengths.",
              "evaluation": [
                "Indexes are correct and start at zero.",
                "Negative indexes are used correctly.",
                "The program runs without errors."
              ],
              "hint": "The last item can be accessed with sequence[-1]. Remember that len() counts items, not the last index.",
              "solution": "project_code = \"NORTH\"\nclip_ids = [\"C101\", \"C102\", \"C103\", \"C104\", \"C105\"]\n\nprint(\"First character:\", project_code[0])\nprint(\"Last character:\", project_code[-1])\nprint(\"Code length:\", len(project_code))\nprint(\"First clip:\", clip_ids[0])\nprint(\"Last clip:\", clip_ids[-1])\nprint(\"Clip count:\", len(clip_ids))",
              "explanation": "Both strings and lists are ordered sequences. They support indexing and len(), but a string's items are characters while a list's items can be arbitrary Python objects."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Manage a review queue",
              "problem": "Create review_queue.py with a list of clip identifiers. Add two new identifiers, remove one that has already been reviewed, then take the next identifier from the front of the queue and print the remaining queue.",
              "objective": "Use list mutation methods and understand the value returned by pop().",
              "requirements": [
                "Start with at least three identifiers.",
                "Use append() to add an identifier.",
                "Use remove() to remove a known identifier.",
                "Use pop(0) to retrieve and remove the next item.",
                "Print the selected item and remaining queue."
              ],
              "expected": "The selected identifier is no longer in the remaining queue, and the output clearly shows the updated list.",
              "evaluation": [
                "The list operations happen in the requested order.",
                "The returned value from pop() is stored and displayed.",
                "The final queue matches the operations."
              ],
              "hint": "pop(0) both removes the first item and returns it. append() changes the existing list.",
              "solution": "review_queue = [\"C101\", \"C102\", \"C103\"]\nreview_queue.append(\"C104\")\nreview_queue.append(\"C105\")\nreview_queue.remove(\"C102\")\n\nnext_clip = review_queue.pop(0)\nprint(\"Next clip:\", next_clip)\nprint(\"Remaining queue:\", review_queue)",
              "explanation": "The list is mutable. append() grows it, remove() deletes a matching value and pop(0) returns the first item while removing it from the list."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Summarise dictionary records",
              "problem": "Create record_summary.py with a list of at least four dictionaries. Each dictionary must contain clip_id, status and score. Count ready records, collect the identifiers that need review and calculate the average score.",
              "objective": "Combine lists, dictionaries, loops, conditions and numeric accumulation.",
              "requirements": [
                "Use a list of dictionaries with consistent keys.",
                "Loop over each dictionary.",
                "Use dictionary keys to access fields.",
                "Use a counter and a result list.",
                "Calculate and print the average score."
              ],
              "expected": "A summary containing total records, ready count, review identifiers and average score.",
              "evaluation": [
                "The outer list and inner dictionaries are used correctly.",
                "The status branches classify records correctly.",
                "The average uses the record count and is formatted clearly.",
                "The program handles the known example data correctly."
              ],
              "hint": "Initialise ready_count = 0, review_ids = [] and score_total = 0.0 before the loop. Check the list length before dividing if you extend the program to accept arbitrary data.",
              "solution": "records = [\n    {\"clip_id\": \"C201\", \"status\": \"ready\", \"score\": 0.91},\n    {\"clip_id\": \"C202\", \"status\": \"review\", \"score\": 0.76},\n    {\"clip_id\": \"C203\", \"status\": \"ready\", \"score\": 0.95},\n    {\"clip_id\": \"C204\", \"status\": \"review\", \"score\": 0.82},\n]\n\nready_count = 0\nreview_ids = []\nscore_total = 0.0\n\nfor record in records:\n    score_total += record[\"score\"]\n    if record[\"status\"] == \"ready\":\n        ready_count += 1\n    elif record[\"status\"] == \"review\":\n        review_ids.append(record[\"clip_id\"])\n\naverage_score = score_total / len(records)\nprint(\"Total:\", len(records))\nprint(\"Ready:\", ready_count)\nprint(\"Review IDs:\", review_ids)\nprint(f\"Average: {average_score:.2f}\")",
              "explanation": "The list provides the ordered group of records. Each dictionary gives a record named fields. The loop processes one record at a time and builds summary values."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Build a collection-based batch analyser",
              "problem": "Extend the batch report into a small analyser. It must retain all input records, identify the highest-scoring record, build a list of records below a chosen threshold and print a summary without modifying the original record list.",
              "objective": "Use the right collection for each responsibility and reason about iteration, references and derived results.",
              "requirements": [
                "Store at least five records as dictionaries inside a list.",
                "Use a tuple for a fixed pair such as (minimum_score, maximum_score) or a threshold configuration.",
                "Find the highest-scoring record using a loop.",
                "Create a separate list of records below a threshold.",
                "Print the original record count, highest-scoring clip and low-score identifiers.",
                "Do not sort or mutate the original records list."
              ],
              "expected": "A repeatable report that derives results from the original structured records while preserving their original order.",
              "evaluation": [
                "The list of dictionaries has consistent fields.",
                "The tuple is used for a genuinely fixed grouping.",
                "The highest record is found by comparing scores.",
                "The low-score list is separate from the source list.",
                "The original list and its order remain unchanged."
              ],
              "hint": "Keep a variable such as best_record and update it only when the current score is higher. Build a new low_score_ids list rather than deleting records from records.",
              "solution": "records = [\n    {\"clip_id\": \"C301\", \"score\": 0.91},\n    {\"clip_id\": \"C302\", \"score\": 0.72},\n    {\"clip_id\": \"C303\", \"score\": 0.96},\n    {\"clip_id\": \"C304\", \"score\": 0.84},\n    {\"clip_id\": \"C305\", \"score\": 0.68},\n]\n\nscore_limits = (0.0, 1.0)\nthreshold = 0.80\nbest_record = records[0]\nlow_score_ids = []\n\nfor record in records:\n    if record[\"score\"] > best_record[\"score\"]:\n        best_record = record\n    if record[\"score\"] < threshold:\n        low_score_ids.append(record[\"clip_id\"])\n\nprint(\"Allowed score range:\", score_limits)\nprint(\"Record count:\", len(records))\nprint(\"Highest score:\", best_record[\"clip_id\"], best_record[\"score\"])\nprint(\"Below threshold:\", low_score_ids)\nprint(\"Original order:\", [record[\"clip_id\"] for record in records])",
              "explanation": "The tuple stores a fixed pair of limits. The list of dictionaries remains the source data. The loop finds a reference to the best record and builds a separate list of identifiers below the threshold, without sorting or deleting source records. The example assumes at least one record exists."
            }
          ],
          "quiz": [
            {
              "q": "Which collection is the most natural choice for an ordered batch of clip identifiers that will grow as new clips arrive?",
              "options": [
                "A string",
                "A list",
                "A tuple",
                "A dictionary"
              ],
              "answer": 1,
              "why": "A list is an ordered, mutable sequence. append() can add identifiers as the batch grows."
            },
            {
              "q": "What does `\"PYTHON\"[1:4]` produce?",
              "options": [
                "PYT",
                "YTH",
                "YTHO",
                "THO"
              ],
              "answer": 1,
              "why": "The slice starts at index 1 and stops before index 4, so it includes Y, T and H."
            },
            {
              "q": "What happens when you execute `second = first` and first is a list?",
              "options": [
                "A deep copy is created",
                "A shallow copy is created",
                "Both names refer to the same list object",
                "The list becomes a tuple"
              ],
              "answer": 2,
              "why": "Assignment binds another name to the same object. Mutating the list through either name is visible through both."
            },
            {
              "q": "Which expression creates a one-item tuple containing 42?",
              "options": [
                "(42)",
                "[42]",
                "(42,)",
                "tuple(42)"
              ],
              "answer": 2,
              "why": "The trailing comma makes it a tuple. Parentheses alone do not; (42) is the integer 42."
            },
            {
              "q": "What is the main difference between a list and a tuple?",
              "options": [
                "Lists can contain numbers; tuples cannot",
                "Lists are mutable; tuples are immutable",
                "Tuples are always faster for every task",
                "Lists use keys; tuples use values"
              ],
              "answer": 1,
              "why": "Both are ordered sequences and can contain many types. A list can be changed; a tuple cannot have its elements reassigned."
            },
            {
              "q": "What happens if `record[\"reviewer\"]` is evaluated when reviewer is not a key?",
              "options": [
                "It returns an empty string",
                "It returns None",
                "It raises KeyError",
                "It adds the key automatically"
              ],
              "answer": 2,
              "why": "Direct dictionary indexing raises KeyError for a missing key. Use get() when absence is expected."
            },
            {
              "q": "Which expression safely returns \"unassigned\" when reviewer is missing?",
              "options": [
                "record[\"reviewer\"]",
                "record.get(\"reviewer\", \"unassigned\")",
                "record.append(\"reviewer\")",
                "record[0]"
              ],
              "answer": 1,
              "why": "get() accepts a fallback value and returns it when the key is absent."
            },
            {
              "q": "In a list of dictionaries named records, what does `for record in records:` make record refer to on each iteration?",
              "options": [
                "The index number",
                "The whole list",
                "One dictionary from the list",
                "A dictionary key"
              ],
              "answer": 2,
              "why": "Each iteration assigns the next list element to record. In this structure, each element is a dictionary representing one record."
            }
          ],
          "competency": "Choose between strings, lists, tuples and dictionaries based on the data's meaning; retrieve and update values correctly; explain list mutability and shared references; and process a list of dictionaries with loops and conditions."
        },
        {
          "day": 5,
          "title": "Functions and decomposition",
          "subtitle": "Turn repeated steps into reusable, testable units.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain why functions help organise a program into named responsibilities.",
            "Define and call functions using def, parentheses and indentation.",
            "Distinguish parameters from arguments and pass values into a function.",
            "Return results to the caller and distinguish return from print.",
            "Use positional, keyword and default arguments appropriately.",
            "Understand local scope, variable lifetime and the difference between local and global names.",
            "Decompose a small data-processing task into functions with clear inputs, outputs and responsibilities."
          ],
          "prerequisites": [
            "Days 1–4: Python environment, variables and types, conditions and loops, and collections.",
            "You should be comfortable reading a loop that processes a list of dictionaries.",
            "No prior experience defining functions is required."
          ],
          "concept": {
            "intro": "So far, most programs have been written as a sequence of instructions: create some data, loop over it, make decisions and print a result. That is a useful starting point, but a growing script becomes difficult to understand when every operation lives in one long block. Functions let you give a group of instructions a name, define what information it needs and decide what result it produces. This lesson moves from the idea of a function to parameters, return values, scope and decomposition. The goal is not to split every line into a separate function. It is to give each meaningful responsibility a clear boundary so that the program is easier to read, reuse and verify.",
            "sections": [
              [
                "Why functions exist",
                "A function is a named, reusable unit of behaviour. Imagine a report that must calculate an average score in several places. Copying the same calculation creates duplicated logic: if the rule changes, every copy must be found and updated. A function gives the rule one home. The caller supplies the required data, the function performs its responsibility and it can return a result. Functions reduce repetition, but their larger benefit is structure: a reader can understand a program through meaningful names such as `calculate_average()` or `find_review_items()` rather than tracing a long sequence of low-level statements."
              ],
              [
                "Define a function and call it",
                "Use the `def` keyword followed by a function name, parentheses and a colon. The indented block beneath the definition is the function body. Defining a function makes it available; it does not execute the body. A **function call** uses the name followed by parentheses, which transfers control to the function body. When the body finishes, execution continues after the call. Python executes a script from top to bottom, so the definition must be executed before the function is called. Function names should describe an action or result and normally use `snake_case`."
              ],
              [
                "Parameters and arguments",
                "A **parameter** is a variable named in a function definition. An **argument** is the actual value supplied when the function is called. In `def greet(name):`, `name` is a parameter; in `greet(\"Mira\")`, `\"Mira\"` is the argument. Parameters allow one function to work with different inputs rather than hard-coding one value. A function can accept several parameters. Keep the input contract clear: a function that calculates an average might expect a sequence of numeric scores, not a complete user interface or an entire unrelated application state."
              ],
              [
                "Return a value instead of only displaying it",
                "The **`return` statement** sends a result back to the caller and ends the current function call. The caller can store that result, pass it to another function or use it in a condition. `print()` displays information; it does not provide that information as a reusable result. ==A displayed value is not automatically a returned value.== A function that prints an average is harder to reuse in another calculation than one that returns the average. A function with no explicit return statement returns `None`. This is a common source of confusion: a printed value can appear in the terminal even though the caller received `None`."
              ],
              [
                "Control flow inside a function",
                "A function body can contain the same Python statements you already know: assignments, conditions, loops and calls to other functions. `return` can appear after a calculation or inside a branch. Once a return statement runs, the function exits immediately; later statements in that call are not executed. Use early returns when they make a boundary condition clearer, such as returning `None` for an empty input if that is the documented contract. Avoid multiple confusing exit paths when one straightforward result is easier to understand."
              ],
              [
                "Positional and keyword arguments",
                "With positional arguments, values are assigned to parameters by their order in the call. With keyword arguments, you name the parameter, such as `format_report(total=12, ready=9)`. Keyword arguments make calls easier to read when several parameters have similar types. Python allows positional arguments before keyword arguments, but a positional argument cannot follow a keyword argument in the same call. Prefer keyword arguments when they improve clarity; do not make every simple one-parameter call unnecessarily verbose."
              ],
              [
                "Default parameter values",
                "A **default parameter** can have a default value, such as `def label_status(status, prefix=\"Status\"):`. The caller may omit that argument and Python uses the default. Parameters without defaults must come before parameters with defaults. Defaults should represent a sensible, stable choice. Avoid **mutable default arguments** such as `items=[]` for a list that the function will modify: default objects are created once when the function is defined and reused across calls. ==A mutable default can retain changes between separate function calls.== Use `None` as the default and create a fresh list inside the function when a new list is needed."
              ],
              [
                "Scope: where a name can be used",
                "A variable created inside a function is normally **local** to that function. It can be used while that call is running, but code outside the function cannot refer to it by that local name. Parameters are local names too. A name defined at module level is a global name and can be read inside a function, but relying on **global mutable state** makes behaviour harder to predict. ==Pass dependencies as arguments instead of hiding them in global variables.== Prefer passing required information as parameters and returning results. This makes dependencies visible in the function signature and helps callers understand what the function needs."
              ],
              [
                "Functions should have clear responsibilities",
                "A useful function has a name that describes its job, inputs that represent what it needs and an output or side effect that is easy to explain. A function that reads files, validates records, calculates metrics, formats a report and prints it is doing several jobs. If one rule changes, the whole function becomes harder to modify safely. Decompose by responsibility: one function validates or filters records, another calculates a metric, and another coordinates the workflow. Avoid the opposite extreme too: a function that only renames one trivial expression may add navigation without adding meaning."
              ],
              [
                "Decomposition: design the flow before coding",
                "Start with the outcome, then identify the meaningful transformations. For a batch report: the program has records; one function selects records needing review; another calculates an average; a reporting function combines the results; and a small main workflow calls them in order. Write each function's input and output in plain language before implementing it. This is a lightweight form of interface design. It prevents functions from reaching into unrelated variables and makes it possible to check each part independently."
              ],
              [
                "Common function mistakes and debugging",
                "A missing pair of parentheses means a function object is being referenced rather than called. A misspelled name causes `NameError`. Incorrect indentation changes which statements belong to the function. Forgetting `return` can cause a caller to receive `None`. Passing too few or too many arguments can cause `TypeError`. Returning from inside a loop too early can stop processing after the first item. When debugging, inspect the call, the function signature, the values passed in and the value returned. Add a temporary print inside the function only when it helps reveal execution; remove diagnostic output once the behaviour is understood."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 5 OUTCOME",
                "text": "You will turn a procedural script into a small collection of functions with explicit inputs, useful return values and clear responsibilities."
              },
              {
                "type": "heading",
                "text": "1. A function is a named unit of behaviour"
              },
              {
                "type": "diagram",
                "steps": [
                  "Define the function with `def`",
                  "Call it with arguments",
                  "Python runs the indented body",
                  "The function returns or finishes",
                  "Execution continues after the call"
                ]
              },
              {
                "type": "code",
                "filename": "first_function.py",
                "language": "python",
                "caption": "Definition and call are separate actions",
                "code": "def show_welcome():\n    print(\"Welcome to the batch analyser\")\n\nshow_welcome()\nshow_welcome()",
                "explain": "The def statement creates the function. Each call executes its body. Calling it twice runs the same instructions twice without duplicating the function body."
              },
              {
                "type": "note",
                "label": "Definition is not execution",
                "text": "Reading or executing a `def` statement creates the function object. The indented body runs only when the function is called."
              },
              {
                "type": "heading",
                "text": "2. Pass information through parameters"
              },
              {
                "type": "code",
                "filename": "function_parameters.py",
                "language": "python",
                "caption": "One function can work with different values",
                "code": "def greet(name):\n    print(f\"Hello, {name}!\")\n\ngreet(\"Mira\")\ngreet(\"Dev\")",
                "explain": "name is the parameter. The strings supplied in each call are arguments. Each call gets its own local parameter value."
              },
              {
                "type": "table",
                "headers": [
                  "Term",
                  "Where it appears",
                  "Example"
                ],
                "rows": [
                  [
                    "Parameter",
                    "Function definition",
                    "`def greet(name):`"
                  ],
                  [
                    "Argument",
                    "Function call",
                    "`greet(\"Mira\")`"
                  ],
                  [
                    "Return value",
                    "Function result",
                    "`return total`"
                  ],
                  [
                    "Call",
                    "Invocation",
                    "`greet(\"Mira\")`"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "3. Return data for the caller"
              },
              {
                "type": "code",
                "filename": "return_vs_print.py",
                "language": "python",
                "caption": "A returned value can be used by another part of the program",
                "code": "def calculate_total(scores):\n    total = 0.0\n    for score in scores:\n        total += score\n    return total\n\nscores = [0.8, 0.9, 1.0]\nresult = calculate_total(scores)\nprint(\"Total:\", result)\nprint(\"Adjusted:\", result + 0.3)",
                "explain": "The function returns a number. The caller stores it in result and uses it in a second calculation. If the function only printed total, the caller could not use that printed text as a numeric result."
              },
              {
                "type": "callout",
                "label": "IMPORTANT DISTINCTION",
                "text": "`print()` sends information to the output stream. `return` sends a value back to the caller. A function can print and still return `None`."
              },
              {
                "type": "heading",
                "text": "4. What happens when there is no return?"
              },
              {
                "type": "code",
                "filename": "implicit_none.py",
                "language": "python",
                "caption": "A visible printout does not mean a value was returned",
                "code": "def display_count(count):\n    print(f\"Count: {count}\")\n\nresult = display_count(4)\nprint(\"Returned value:\", result)",
                "explain": "display_count prints a line but has no return statement. Python therefore returns None, which is what result contains."
              },
              {
                "type": "heading",
                "text": "5. Return early when a boundary condition is clear"
              },
              {
                "type": "code",
                "filename": "empty_average.py",
                "language": "python",
                "caption": "Define what should happen for empty input",
                "code": "def calculate_average(values):\n    if len(values) == 0:\n        return None\n\n    total = sum(values)\n    return total / len(values)\n\nprint(calculate_average([0.8, 0.9]))\nprint(calculate_average([]))",
                "explain": "The first branch handles an empty sequence before division. The function's contract is that it returns a numeric average for non-empty input and None for empty input. A caller must account for that possibility."
              },
              {
                "type": "note",
                "label": "Make the contract explicit",
                "text": "Returning None for empty input is one design choice, not a universal rule. Another application may raise a ValueError. What matters is that the behaviour is deliberate and callers know what to expect."
              },
              {
                "type": "heading",
                "text": "6. Positional and keyword arguments"
              },
              {
                "type": "code",
                "filename": "argument_styles.py",
                "language": "python",
                "caption": "Keyword arguments make multi-parameter calls easier to read",
                "code": "def describe_batch(total, ready, needs_review):\n    print(f\"Total: {total}\")\n    print(f\"Ready: {ready}\")\n    print(f\"Needs review: {needs_review}\")\n\ndescribe_batch(10, 7, 3)\ndescribe_batch(total=10, ready=7, needs_review=3)",
                "explain": "The two calls provide the same values. The keyword form names each destination parameter and reduces the risk of mixing up values with similar types."
              },
              {
                "type": "table",
                "headers": [
                  "Call style",
                  "Example",
                  "Use when"
                ],
                "rows": [
                  [
                    "Positional",
                    "`calculate_total(scores)`",
                    "The order is obvious and the call is short"
                  ],
                  [
                    "Keyword",
                    "`connect(timeout=10)`",
                    "Naming the option improves clarity"
                  ],
                  [
                    "Mixed",
                    "`report(records, limit=5)`",
                    "Required positional input plus a named option"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "7. Defaults and the mutable-default trap"
              },
              {
                "type": "code",
                "filename": "default_arguments.py",
                "language": "python",
                "caption": "Use a default for an optional, predictable choice",
                "code": "def make_label(status, prefix=\"Status\"):\n    return f\"{prefix}: {status}\"\n\nprint(make_label(\"ready\"))\nprint(make_label(\"review\", prefix=\"Queue\"))",
                "explain": "The first call uses the default prefix. The second overrides it with a keyword argument."
              },
              {
                "type": "code",
                "filename": "safe_default_list.py",
                "language": "python",
                "caption": "Create a fresh list inside the function",
                "code": "def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\nfirst = add_item(\"A\")\nsecond = add_item(\"B\")\nprint(first)\nprint(second)",
                "explain": "None is used as a sentinel meaning that no list was supplied. Each call creates a new list, so the two calls do not accidentally share one default list."
              },
              {
                "type": "heading",
                "text": "8. Local scope and visible dependencies"
              },
              {
                "type": "code",
                "filename": "function_scope.py",
                "language": "python",
                "caption": "Parameters and local variables belong to the function call",
                "code": "minimum_score = 0.80\n\ndef is_acceptable(score, threshold):\n    decision = score >= threshold\n    return decision\n\nprint(is_acceptable(0.91, minimum_score))\n# print(decision)  # NameError: decision is local",
                "explain": "The caller passes the threshold explicitly. decision is created inside the function and is not available as a module-level name. Passing the threshold makes the function easier to reuse with another rule."
              },
              {
                "type": "note",
                "label": "Prefer explicit inputs",
                "text": "A function that depends on a global variable hides part of its input contract. Passing the value as a parameter makes the dependency visible and makes the function easier to test."
              },
              {
                "type": "heading",
                "text": "9. Decompose a batch-processing task"
              },
              {
                "type": "diagram",
                "steps": [
                  "records: source data",
                  "find_review_items(records): select matching records",
                  "calculate_average(records): compute metric",
                  "build_report(records): coordinate calculations",
                  "main(): run the application"
                ]
              },
              {
                "type": "code",
                "filename": "function_decomposition.py",
                "language": "python",
                "caption": "Three focused functions and one coordinating workflow",
                "code": "def find_review_items(records):\n    review_items = []\n    for record in records:\n        if record[\"status\"] == \"review\":\n            review_items.append(record[\"clip_id\"])\n    return review_items\n\n\ndef calculate_average(records):\n    if not records:\n        return None\n\n    total = 0.0\n    for record in records:\n        total += record[\"score\"]\n    return total / len(records)\n\n\ndef build_report(records):\n    review_items = find_review_items(records)\n    average = calculate_average(records)\n    return {\n        \"total\": len(records),\n        \"review_items\": review_items,\n        \"average_score\": average,\n    }\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n        {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n        {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n    ]\n    report = build_report(records)\n    print(report)\n\n\nif __name__ == \"__main__\":\n    main()",
                "explain": "Each function has a defined responsibility. find_review_items selects identifiers, calculate_average calculates one metric, build_report combines results into a dictionary and main coordinates the run. The final guard prevents main() from running when this file is imported as a module; this pattern will become more important when the course reaches modules."
              },
              {
                "type": "heading",
                "text": "10. Read the function contract"
              },
              {
                "type": "table",
                "headers": [
                  "Function",
                  "Input",
                  "Output / behaviour"
                ],
                "rows": [
                  [
                    "`find_review_items(records)`",
                    "A list of record dictionaries",
                    "A new list of identifiers"
                  ],
                  [
                    "`calculate_average(records)`",
                    "A list of records with numeric scores",
                    "A float, or None for empty input"
                  ],
                  [
                    "`build_report(records)`",
                    "The source record list",
                    "A dictionary containing summary fields"
                  ],
                  [
                    "`main()`",
                    "No external arguments in this example",
                    "Coordinates the application and prints the report"
                  ]
                ]
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS DESIGN RULE",
                "text": "A function should have a clear name, explicit inputs and a result or side effect that can be explained in one sentence. Decompose by meaningful responsibility, not by arbitrary line count."
              }
            ],
            "checkpoints": [
              {
                "prompt": "What is the difference between defining a function and calling it?",
                "answer": "Defining a function with def creates the function and records its body. Calling it with parentheses executes that body."
              },
              {
                "prompt": "A function prints 12.5 but the caller stores its result as None. Why?",
                "answer": "The function displayed the value with print() but did not return it. Without an explicit return statement, a Python function returns None."
              },
              {
                "prompt": "Why is `threshold` a parameter in `is_acceptable(score, threshold)` better than reading a global threshold?",
                "answer": "The dependency is explicit at the call site. The function can be reused with different thresholds and is easier to reason about and test."
              },
              {
                "prompt": "Why is `items=[]` a risky default when a function appends to items?",
                "answer": "The default list is created once when the function is defined and reused across calls. Calls can unexpectedly share mutations. Use None and create a fresh list inside the function."
              }
            ],
            "takeaways": [
              "A function gives a meaningful group of instructions a reusable name.",
              "A definition creates a function; a call executes it.",
              "Parameters name the inputs; arguments supply values at the call site.",
              "return sends a value to the caller; print displays information.",
              "A function without an explicit return statement returns None.",
              "Default arguments should be predictable; avoid mutable defaults for accumulating state.",
              "Local variables belong to the function call; pass dependencies explicitly.",
              "Decompose programs around clear responsibilities and useful interfaces."
            ]
          },
          "application": {
            "scenario": "Refactor the Day 4 batch-inspection report into functions. The new version should select review identifiers, calculate an average score and build a summary dictionary. The main workflow should coordinate the work rather than contain every calculation.",
            "setup": [
              "Open the applied-ai-labs project folder in VS Code.",
              "Create `day_05_batch_functions.py` in the project root.",
              "Use the Day 4 list-of-dictionaries structure as the starting data model.",
              "Run the file from the integrated PowerShell terminal with `python day_05_batch_functions.py` or `py day_05_batch_functions.py`."
            ],
            "steps": [
              [
                "Write down responsibilities first",
                "Identify three jobs: find records needing review, calculate the average score and assemble a report. Decide the input and output of each job before writing code."
              ],
              [
                "Implement the selection function",
                "Define `find_review_items(records)`. Create a new list, loop over the records, append the identifier when status is review and return the list."
              ],
              [
                "Implement the calculation function",
                "Define `calculate_average(records)`. Handle an empty list deliberately, accumulate scores and return the average."
              ],
              [
                "Coordinate the work",
                "Define `build_report(records)` to call the two smaller functions and return a dictionary containing total count, review identifiers and average score."
              ],
              [
                "Create a main workflow",
                "Put the sample records and the call to build_report() inside main(). Print the returned report in a readable way."
              ],
              [
                "Inspect and checkpoint",
                "Run the script, change one record and rerun it. Confirm that the functions return data and that the source records remain unchanged. Save and commit the file."
              ]
            ],
            "code": "def find_review_items(records):\n    review_items = []\n\n    for record in records:\n        if record[\"status\"] == \"review\":\n            review_items.append(record[\"clip_id\"])\n\n    return review_items\n\n\ndef calculate_average(records):\n    if not records:\n        return None\n\n    total = 0.0\n    for record in records:\n        total += record[\"score\"]\n\n    return total / len(records)\n\n\ndef build_report(records):\n    return {\n        \"total\": len(records),\n        \"review_ids\": find_review_items(records),\n        \"average_score\": calculate_average(records),\n    }\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n        {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n        {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n        {\"clip_id\": \"C104\", \"status\": \"review\", \"score\": 0.72},\n    ]\n\n    report = build_report(records)\n    print(f\"Total records: {report['total']}\")\n    print(\"Review IDs:\", report[\"review_ids\"])\n\n    average = report[\"average_score\"]\n    if average is None:\n        print(\"Average score: unavailable (no records)\")\n    else:\n        print(f\"Average score: {average:.2f}\")\n\n\nif __name__ == \"__main__\":\n    main()",
            "output": "Total records: 4\nReview IDs: ['C102', 'C104']\nAverage score: 0.84",
            "explanation": "The data is still represented as a list of dictionaries, just as it was on Day 4. The difference is the program structure. find_review_items() owns the selection rule; calculate_average() owns the numeric calculation; build_report() combines the results; and main() coordinates the example run. Each function can be called separately with another list of records. The average function also defines its empty-input behaviour, so the caller can handle that case rather than receiving a division error.",
            "codeWalkthrough": [
              [
                "`def find_review_items(records):`",
                "Defines a function with one parameter. The function expects an iterable collection of records in the shape used by this example."
              ],
              [
                "`review_items = []`",
                "Creates a new local list for this call. The function does not modify the source records."
              ],
              [
                "`return review_items`",
                "Sends the completed list to the caller. The caller can store it or use it in another calculation."
              ],
              [
                "`if not records:`",
                "Checks whether the collection is empty. Empty lists are falsey in a condition."
              ],
              [
                "`return total / len(records)`",
                "Returns a numeric result. The caller receives the value rather than only seeing it printed."
              ],
              [
                "`build_report(records)`",
                "Coordinates smaller functions and packages their results into a dictionary with named fields."
              ],
              [
                "`if __name__ == \"__main__\":`",
                "Runs main() when this file is executed directly. When imported by another file, the guarded call is not executed. The import pattern is introduced here as a preview of Day 6."
              ]
            ],
            "commands": "python day_05_batch_functions.py\ngit status\ngit add day_05_batch_functions.py\ngit commit -m \"Refactor batch report into functions\"",
            "troubleshooting": [
              [
                "NameError: name 'calculate_average' is not defined",
                "Check the spelling of the function name and make sure its def statement has executed before the call. Python executes the module from top to bottom."
              ],
              [
                "TypeError: calculate_average() missing 1 required positional argument",
                "The function requires an argument. Pass the records collection inside the parentheses."
              ],
              [
                "The terminal displays a result, but another calculation receives None",
                "The function may be printing rather than returning. Replace the intended result print with return, then print the returned value at the call site if needed."
              ],
              [
                "UnboundLocalError or unexpected variable behaviour",
                "A name may be assigned inside the function and treated as local. Pass the value as a parameter instead of relying on an outer variable."
              ],
              [
                "The first call affects the result of a later call",
                "Check whether a mutable object is being reused, especially as a default argument. Create a fresh collection inside the function when independent state is required."
              ],
              [
                "Only the first record is processed",
                "Check indentation and the position of return. If return is inside the loop unintentionally, the function exits after the first iteration."
              ]
            ],
            "experiments": [
              "Call find_review_items() with a different list and confirm that it does not depend on the sample data inside main().",
              "Call calculate_average([]) and inspect the returned None value. Add a caller-side branch to handle it.",
              "Change build_report() to accept a keyword-only-looking call style using named arguments at the call site where appropriate; compare readability.",
              "Temporarily replace return review_items with print(review_items), then inspect what build_report receives. Restore the return statement afterward.",
              "Add a function that counts ready records. Decide whether it should return an integer or print the count, and justify the choice."
            ],
            "fileName": "day_05_batch_functions.py",
            "projectFolder": "applied-ai-labs",
            "projectTree": [
              "applied-ai-labs/",
              "├── hello.py",
              "├── day_02_data_summary.py",
              "├── day_03_control_flow.py",
              "├── day_04_batch_report.py",
              "└── day_05_batch_functions.py"
            ],
            "labTitle": "Refactor the batch report into reusable functions",
            "resultDescription": "A modular script with focused functions, explicit return values and a coordinating main workflow.",
            "runCommand": "python day_05_batch_functions.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Define and call a reusable greeting",
              "problem": "Create `function_greeting.py`. Define a function named `greet_user` that accepts a name and prints a greeting. Call it with at least three different names.",
              "objective": "Practise function definitions, parameters and calls.",
              "requirements": [
                "Use the def keyword and a descriptive snake_case name.",
                "Accept one parameter.",
                "Call the function at least three times with different arguments.",
                "Keep the print statement inside the function."
              ],
              "expected": "Three greeting lines appear, each using the supplied name.",
              "evaluation": [
                "The function is defined before it is called.",
                "The parameter is used inside the body.",
                "Different arguments produce different greetings."
              ],
              "hint": "The function definition uses `def greet_user(name):`. The calls use parentheses and provide the argument.",
              "solution": "def greet_user(name):\n    print(f\"Hello, {name}!\")\n\ngreet_user(\"Mira\")\ngreet_user(\"Dev\")\ngreet_user(\"Noor\")",
              "explanation": "The function body is written once. Each call supplies a different argument, which becomes the local parameter value for that call."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Build a score calculator that returns a value",
              "problem": "Create `score_calculator.py`. Define `calculate_average(scores)` so it returns the average of a non-empty list of numbers. In the caller, store the returned value and print it to two decimal places. Then add an empty-input branch that returns None and handle that result in the caller.",
              "objective": "Distinguish return from print and define a deliberate empty-input contract.",
              "requirements": [
                "Accept scores as a parameter.",
                "Accumulate the total with a loop or sum().",
                "Return the average rather than printing it inside the function.",
                "Return None for an empty list.",
                "Handle None in the caller."
              ],
              "expected": "A numeric average is printed for non-empty input, and a clear message appears for empty input.",
              "evaluation": [
                "The function returns the numeric value.",
                "The empty case avoids division by zero.",
                "The caller handles the optional result.",
                "The output is formatted clearly."
              ],
              "hint": "Check `if not scores:` before dividing. Store the function result in a variable in the caller.",
              "solution": "def calculate_average(scores):\n    if not scores:\n        return None\n    return sum(scores) / len(scores)\n\naverage = calculate_average([0.8, 0.9, 1.0])\nif average is None:\n    print(\"No scores available\")\nelse:\n    print(f\"Average: {average:.2f}\")\n\nempty_average = calculate_average([])\nif empty_average is None:\n    print(\"No scores available\")",
              "explanation": "The function owns the calculation and returns a value. The caller owns the presentation and decides what to display when no average exists."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Split a record report into responsibilities",
              "problem": "Create `record_functions.py` using a list of dictionaries. Implement `find_review_items(records)`, `count_ready(records)` and `build_summary(records)`. The summary function should call the first two functions and return a dictionary containing the total, ready count and review identifiers.",
              "objective": "Decompose a task into functions that each have one clear responsibility.",
              "requirements": [
                "Use a list of at least four dictionaries.",
                "Each record must contain clip_id and status.",
                "Return a list from find_review_items().",
                "Return an integer from count_ready().",
                "Return a summary dictionary from build_summary().",
                "Print the summary in the main workflow."
              ],
              "expected": "A summary dictionary with correct total, ready count and review identifiers.",
              "evaluation": [
                "Each function has a clear responsibility.",
                "Inputs are passed through parameters.",
                "Results are returned rather than hidden in print statements.",
                "build_summary() reuses the smaller functions."
              ],
              "hint": "Implement and verify the two smaller functions before writing build_summary().",
              "solution": "def find_review_items(records):\n    review_ids = []\n    for record in records:\n        if record[\"status\"] == \"review\":\n            review_ids.append(record[\"clip_id\"])\n    return review_ids\n\n\ndef count_ready(records):\n    count = 0\n    for record in records:\n        if record[\"status\"] == \"ready\":\n            count += 1\n    return count\n\n\ndef build_summary(records):\n    return {\n        \"total\": len(records),\n        \"ready\": count_ready(records),\n        \"review_ids\": find_review_items(records),\n    }\n\n\nrecords = [\n    {\"clip_id\": \"C101\", \"status\": \"ready\"},\n    {\"clip_id\": \"C102\", \"status\": \"review\"},\n    {\"clip_id\": \"C103\", \"status\": \"ready\"},\n    {\"clip_id\": \"C104\", \"status\": \"review\"},\n]\nprint(build_summary(records))",
              "explanation": "The two focused functions perform the selection and counting. build_summary() coordinates them and returns one structured result. Each function can be checked independently."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Design a reusable batch-analysis module",
              "problem": "Create a small batch analyser using at least four functions: `validate_records`, `find_review_items`, `calculate_average` and `build_report`. Define and document the expected input shape. Invalid or empty input must be handled deliberately. Do not print inside calculation functions; return data to the caller.",
              "objective": "Design function interfaces, make input assumptions explicit and separate calculation from presentation.",
              "requirements": [
                "Use a list of dictionaries with clip_id, status and numeric score fields.",
                "validate_records(records) should return a boolean indicating whether the records have the required fields and numeric scores.",
                "find_review_items(records) should return identifiers with review status.",
                "calculate_average(records) should return None for empty input or a numeric average.",
                "build_report(records) should validate first and return either a report dictionary or a clear error result.",
                "Keep printing in the main workflow, not in the calculation functions."
              ],
              "expected": "A small program whose functions can be called independently and whose main workflow handles both valid and invalid input.",
              "evaluation": [
                "Function names describe their responsibilities.",
                "Inputs and return values are consistent and documented.",
                "Validation occurs before calculations that rely on the fields.",
                "No calculation function prints its result.",
                "Empty and malformed input paths are considered."
              ],
              "hint": "Use `isinstance(record, dict)`, check required keys with `in`, and use `isinstance(score, (int, float))`. Decide how to handle bool, which is a subclass of int, if strict numeric validation matters.",
              "solution": "def validate_records(records):\n    if not isinstance(records, list):\n        return False\n\n    required = {\"clip_id\", \"status\", \"score\"}\n    for record in records:\n        if not isinstance(record, dict):\n            return False\n        if not required.issubset(record):\n            return False\n        if not isinstance(record[\"score\"], (int, float)) or isinstance(record[\"score\"], bool):\n            return False\n    return True\n\n\ndef find_review_items(records):\n    return [record[\"clip_id\"] for record in records if record[\"status\"] == \"review\"]\n\n\ndef calculate_average(records):\n    if not records:\n        return None\n    return sum(record[\"score\"] for record in records) / len(records)\n\n\ndef build_report(records):\n    if not validate_records(records):\n        return {\"ok\": False, \"error\": \"Records have an invalid structure.\"}\n    return {\n        \"ok\": True,\n        \"total\": len(records),\n        \"review_ids\": find_review_items(records),\n        \"average_score\": calculate_average(records),\n    }\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C401\", \"status\": \"ready\", \"score\": 0.93},\n        {\"clip_id\": \"C402\", \"status\": \"review\", \"score\": 0.77},\n    ]\n    report = build_report(records)\n    if not report[\"ok\"]:\n        print(\"Cannot build report:\", report[\"error\"])\n        return\n    print(\"Total:\", report[\"total\"])\n    print(\"Review IDs:\", report[\"review_ids\"])\n    print(\"Average:\", report[\"average_score\"])\n\n\nif __name__ == \"__main__\":\n    main()",
              "explanation": "The solution separates validation, selection, calculation, orchestration and presentation. Each function communicates through parameters and return values. The validation function rejects a malformed record before downstream functions access its fields. This is still a small teaching example; later lessons will introduce exceptions and tests for stronger contracts."
            }
          ],
          "quiz": [
            {
              "q": "What happens when Python executes a function definition?",
              "options": [
                "The function body runs immediately",
                "A function is created, but its body waits for a call",
                "The function is automatically added to a list",
                "The function returns None to the terminal"
              ],
              "answer": 1,
              "why": "The def statement creates a function object and binds it to a name. The body runs when the function is called."
            },
            {
              "q": "In `def calculate_total(scores):`, what is scores?",
              "options": [
                "An argument",
                "A return value",
                "A parameter",
                "A function call"
              ],
              "answer": 2,
              "why": "scores is the parameter named in the function definition. A value supplied in a call is an argument."
            },
            {
              "q": "What is the main difference between print() and return?",
              "options": [
                "They are interchangeable",
                "print sends output; return sends a value to the caller",
                "return always writes to a file",
                "print ends the function"
              ],
              "answer": 1,
              "why": "print displays information. return provides a value to the calling code and ends that function call."
            },
            {
              "q": "What does a function return if execution reaches the end without a return statement?",
              "options": [
                "0",
                "An empty string",
                "False",
                "None"
              ],
              "answer": 3,
              "why": "Python functions return None by default when no explicit return value is provided."
            },
            {
              "q": "Which call uses a keyword argument?",
              "options": [
                "`calculate_average(scores)`",
                "`greet(\"Mira\")`",
                "`connect(timeout=10)`",
                "`len(items)`"
              ],
              "answer": 2,
              "why": "timeout=10 names the parameter in the call. The other examples pass positional arguments or call a built-in function."
            },
            {
              "q": "Why can a mutable default such as `items=[]` cause surprising behaviour?",
              "options": [
                "Lists cannot be parameters",
                "The default list is reused across calls",
                "Python converts it into a tuple",
                "The function cannot return a list"
              ],
              "answer": 1,
              "why": "Default argument expressions are evaluated once when the function is defined. A mutated default list can therefore retain data between calls."
            },
            {
              "q": "Where is a variable created inside a function normally available?",
              "options": [
                "Everywhere in the program",
                "Only inside that function call",
                "Only in the terminal",
                "In every imported module"
              ],
              "answer": 1,
              "why": "A local variable belongs to the function's local scope. It is not automatically available to the caller."
            },
            {
              "q": "What is the strongest reason to split a batch report into several focused functions?",
              "options": [
                "More functions always make code faster",
                "Each responsibility can be understood, reused and checked separately",
                "Every line must have its own function",
                "Functions remove the need for data structures"
              ],
              "answer": 1,
              "why": "Decomposition creates clear responsibilities and interfaces. It improves readability and makes individual behaviour easier to verify."
            }
          ],
          "competency": "Define and call functions; pass data through parameters; return reusable values; explain print versus return, default arguments and local scope; and decompose a small data-processing workflow into functions with clear responsibilities."
        },
        {
          "day": 6,
          "title": "Modules, imports and project structure",
          "subtitle": "Organise code across files without losing clarity.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain what a Python module is and why programs are split across files.",
            "Import a module and access its functions and values through the module namespace.",
            "Use import, from ... import ... and aliases appropriately.",
            "Explain how Python locates modules and diagnose common import errors.",
            "Distinguish a script executed directly from a module imported by another file using __name__.",
            "Create a small package with __init__.py and use clear package imports.",
            "Organise an application into modules with clear responsibilities and avoid circular dependencies."
          ],
          "prerequisites": [
            "Days 1–5: Python environment, variables, control flow, collections, functions and return values.",
            "You should understand how to define a function and call it with arguments."
          ],
          "concept": {
            "intro": "Day 5 taught you to divide a program into functions. But a well-designed file can still become difficult to navigate when it contains every function, data definition and application workflow. Python lets you place related code in separate files called modules and group modules into packages. This lesson builds the next level of organisation: import a helper module, create a package, understand how Python finds it, and design dependencies so files remain easy to reuse. You will keep the batch-report problem from earlier lessons, but move its responsibilities into separate files. Splitting code across files is not merely cosmetic: imports create relationships between modules, and those relationships should be deliberate.",
            "sections": [
              [
                "From functions to modules",
                "A function groups instructions around one responsibility. A **module** groups related Python definitions in one file. For example, `metrics.py` might contain functions for calculating averages, while `reporting.py` builds a report from those metrics. A module gives those definitions a namespace: the names belong to that module and can be accessed through it. This reduces the need for one enormous file and makes related functionality easier to find. A module is usually a `.py` file, although Python also has built-in and extension modules."
              ],
              [
                "Import a module and use its namespace",
                "The statement `import metrics` asks Python to locate and load a module named `metrics`. You can then call `metrics.calculate_average(scores)`. The module prefix makes the origin of the function visible and helps avoid collisions between names from different modules. Import statements are normally placed near the top of a file, after any module docstring and before application code."
              ],
              [
                "Different import forms",
                "`import metrics` imports the module under its module name. `import metrics as m` gives it a local alias. `from metrics import calculate_average` binds the named function directly in the current namespace. `from metrics import calculate_average as average` imports it under an alias. Direct imports are concise, while module imports keep the source of a name visible. Avoid `from metrics import *` in application code because it makes names unclear and can overwrite existing names."
              ],
              [
                "How Python finds a module",
                "When Python sees an import, it searches locations described by its import system. For beginner projects, important locations include the directory of the script being run, the configured module search path and installed package locations. The **module search path**, `sys.path`, is a list of locations Python searches. A file existing somewhere on your computer does not mean Python can import it. Check spelling, folder layout, the launch command and the module search path rather than moving files randomly."
              ],
              [
                "The launch command matters",
                "A common beginner setup has `main.py` and `metrics.py` in the same project directory. Running `python main.py` from that project normally makes the sibling module importable. Running from a different location, using a different interpreter or changing the project layout can change which modules are found. The terminal's current directory is not the only rule: Python's import search path is the relevant mechanism, and its initial entries depend on how execution starts. Use the same documented launch command consistently."
              ],
              [
                "A module is executed once per interpreter session",
                "When Python first imports a module, it executes the module's top-level statements and creates its definitions. The loaded module is then cached in `sys.modules`, so a later import in the same interpreter session normally reuses it. This is why module-level code should be lightweight and predictable. Defining functions and constants is normal; opening files, prompting users or launching a whole application during import is usually a poor design."
              ],
              [
                "The __name__ variable and the main guard",
                "Every module has a special variable named `__name__`. When a file is run directly as the program, its `__name__` is set to `\"__main__\"`. When another module imports it, `__name__` is set to its import name. The **main guard**, `if __name__ == \"__main__\": main()` therefore runs the application entry point only during direct execution. It prevents an imported module from unexpectedly starting the application. ==Importing a module should not accidentally launch its whole application.=="
              ],
              [
                "Packages group related modules",
                "A **package** organises related modules under a shared namespace. A conventional beginner package is a directory containing an `__init__.py` file and one or more `.py` modules. For example, `batch_tools/metrics.py` can be imported as `from batch_tools import metrics`. The `__init__.py` file marks the directory as a regular package and can contain initialisation code, although it is often empty. Python also supports namespace packages without `__init__.py`; those are more advanced and not needed here."
              ],
              [
                "Choose structure around responsibilities",
                "A small application might have `main.py` for coordinating the run and a `batch_tools` package containing `metrics.py`, `selection.py` and `reports.py`. Each module should own a coherent responsibility. Do not create a file for every tiny helper merely to increase the file count. Keep the entry point thin, and put reusable logic in modules that can be imported without starting the application."
              ],
              [
                "Import direction and circular imports",
                "If `main.py` imports `reports.py`, and `reports.py` imports `metrics.py`, the dependency direction is understandable. A **circular import** occurs when modules depend on each other in a cycle, such as A importing B while B imports A. One module may be only partially initialised when the other tries to access its names. Reduce circular dependencies by moving shared logic into a third module, passing dependencies as arguments, or redesigning which module coordinates the workflow. ==Keep dependencies flowing in one clear direction.=="
              ],
              [
                "Built-in, standard-library and third-party modules",
                "Some modules are built into the interpreter, such as `sys`. The **standard library** is distributed with Python and includes `json`, `pathlib`, `csv` and `statistics`; these do not need separate installation. **Third-party packages** are maintained outside the standard library and are normally installed into an environment, often with `pip`. A module name and package distribution name are not always identical. This lesson uses the standard library and your own files, so no additional installation is required."
              ],
              [
                "Common import errors and diagnosis",
                "`ModuleNotFoundError` means Python could not find a requested module or dependency. `ImportError` can mean a module was found but the requested name could not be imported. A circular import can also produce partially initialised module errors. Check the traceback, spelling, file and directory names, `__init__.py` placement, launch command, selected interpreter and `sys.path`. Also check whether your own file shadows a standard-library module: naming a file `json.py`, for example, can interfere with importing the real `json` module."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 6 OUTCOME",
                "text": "Move reusable functions into separate Python files, import them through clear module names and create a small package with a predictable entry point."
              },
              {
                "type": "heading",
                "text": "1. A module is a Python file with a namespace"
              },
              {
                "type": "diagram",
                "steps": [
                  "main.py coordinates the application",
                  "main.py imports metrics.py",
                  "metrics.py owns calculation functions",
                  "main.py calls metrics.calculate_average()",
                  "A result returns to the caller"
                ]
              },
              {
                "type": "code",
                "filename": "metrics.py",
                "language": "python",
                "caption": "A module can contain reusable functions",
                "code": "def calculate_average(values):\n    if not values:\n        return None\n    return sum(values) / len(values)\n\n\ndef count_above(values, threshold):\n    return sum(1 for value in values if value > threshold)",
                "explain": "The file defines two related functions. When imported, they become available through the metrics namespace."
              },
              {
                "type": "code",
                "filename": "main.py",
                "language": "python",
                "caption": "Import the module and access a function through its namespace",
                "code": "import metrics\n\nscores = [0.72, 0.88, 0.94]\naverage = metrics.calculate_average(scores)\nabove_threshold = metrics.count_above(scores, 0.80)\n\nprint(f\"Average: {average:.2f}\")\nprint(\"Above threshold:\", above_threshold)",
                "explain": "Place both files in the same project directory for this simple example. The module prefix shows where each function comes from."
              },
              {
                "type": "heading",
                "text": "2. Compare the common import forms"
              },
              {
                "type": "table",
                "headers": [
                  "Syntax",
                  "How you use the name",
                  "Trade-off"
                ],
                "rows": [
                  [
                    "`import metrics`",
                    "`metrics.calculate_average(...)`",
                    "Clear module ownership"
                  ],
                  [
                    "`import metrics as m`",
                    "`m.calculate_average(...)`",
                    "Shorter alias"
                  ],
                  [
                    "`from metrics import calculate_average`",
                    "`calculate_average(...)`",
                    "Concise, origin less visible"
                  ],
                  [
                    "`from metrics import calculate_average as average`",
                    "`average(...)`",
                    "Useful alias; choose a clear name"
                  ],
                  [
                    "`from metrics import *`",
                    "Names appear directly",
                    "Avoid: unclear origin and possible collisions"
                  ]
                ]
              },
              {
                "type": "code",
                "filename": "import_styles.py",
                "language": "python",
                "caption": "These are alternatives; choose one style in a real module",
                "code": "import metrics\nimport metrics as m\nfrom metrics import calculate_average\n\nscores = [0.8, 0.9]\nprint(metrics.calculate_average(scores))\nprint(m.calculate_average(scores))\nprint(calculate_average(scores))",
                "explain": "The example compares syntax. Do not import the same module repeatedly under several styles in normal application code."
              },
              {
                "type": "note",
                "label": "Readable ownership",
                "text": "For a beginner project, `import metrics` followed by `metrics.calculate_average(...)` is a strong default. The call tells a reader which module owns the function."
              },
              {
                "type": "heading",
                "text": "3. A two-file project"
              },
              {
                "type": "code",
                "filename": "Project Explorer",
                "language": "text",
                "caption": "A simple sibling-module layout",
                "code": "day_06_project/\n├── main.py\n└── metrics.py",
                "explain": "main.py is the entry point; metrics.py contains reusable calculations."
              },
              {
                "type": "heading",
                "text": "4. Understand the main guard"
              },
              {
                "type": "code",
                "filename": "runner.py",
                "language": "python",
                "caption": "Direct execution and importing have different __name__ values",
                "code": "def main():\n    print(\"Application started\")\n\n\nif __name__ == \"__main__\":\n    main()",
                "explain": "Running `python runner.py` sets __name__ to __main__, so main() runs. Importing runner sets its name to runner, so the guarded call does not run."
              },
              {
                "type": "code",
                "filename": "inspect_name.py",
                "language": "python",
                "caption": "Inspect the module identity",
                "code": "print(\"Module name:\", __name__)\n\nif __name__ == \"__main__\":\n    print(\"This file was run directly\")\nelse:\n    print(\"This file was imported\")",
                "explain": "The same source file can be executed directly or imported. The special name tells the file which situation applies."
              },
              {
                "type": "heading",
                "text": "5. Create a package"
              },
              {
                "type": "code",
                "filename": "Project Explorer",
                "language": "text",
                "caption": "A small package with separate responsibilities",
                "code": "day_06_project/\n├── main.py\n└── batch_tools/\n    ├── __init__.py\n    ├── metrics.py\n    └── selection.py",
                "explain": "batch_tools is a package directory. The empty __init__.py marks it as a regular package."
              },
              {
                "type": "code",
                "filename": "batch_tools/metrics.py",
                "language": "python",
                "caption": "Keep metric calculations in one module",
                "code": "def calculate_average(records):\n    if not records:\n        return None\n    total = sum(record[\"score\"] for record in records)\n    return total / len(records)",
                "explain": "This module returns a value and does not print or ask for input."
              },
              {
                "type": "code",
                "filename": "batch_tools/selection.py",
                "language": "python",
                "caption": "Keep record selection in another module",
                "code": "def find_review_items(records):\n    review_ids = []\n    for record in records:\n        if record[\"status\"] == \"review\":\n            review_ids.append(record[\"clip_id\"])\n    return review_ids",
                "explain": "The selection rule is independent of average calculation, so it has a separate module."
              },
              {
                "type": "code",
                "filename": "main.py",
                "language": "python",
                "caption": "Import modules from the package",
                "code": "from batch_tools import metrics, selection\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n        {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n        {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n    ]\n    average = metrics.calculate_average(records)\n    review_ids = selection.find_review_items(records)\n    print(\"Average:\", average)\n    print(\"Review IDs:\", review_ids)\n\n\nif __name__ == \"__main__\":\n    main()",
                "explain": "The main module imports two modules from batch_tools and coordinates them. The package modules do not import main, so the dependency direction remains simple."
              },
              {
                "type": "heading",
                "text": "6. How Python searches for imports"
              },
              {
                "type": "code",
                "filename": "inspect_path.py",
                "language": "python",
                "caption": "Inspect the active module search path",
                "code": "import sys\n\nfor location in sys.path:\n    print(location)",
                "explain": "sys.path lists locations used by the standard import machinery. Its contents depend on the interpreter, environment and how the program was launched. You generally should not edit it to fix an ordinary project-layout mistake."
              },
              {
                "type": "table",
                "headers": [
                  "Symptom",
                  "First checks"
                ],
                "rows": [
                  [
                    "A sibling module is not found",
                    "Confirm both files are in the expected directory; run the intended entry point."
                  ],
                  [
                    "A package cannot be imported",
                    "Check folder spelling, `__init__.py` and the project root."
                  ],
                  [
                    "The wrong module loads",
                    "Check for a local file with the same name as a standard-library module."
                  ],
                  [
                    "Works in editor, fails in terminal",
                    "Check the interpreter and launch command."
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "7. Module caching and import side effects"
              },
              {
                "type": "code",
                "filename": "import_demo.py",
                "language": "python",
                "caption": "Top-level statements execute when first imported",
                "code": "print(\"Loading helper module\")\n\n\ndef double(value):\n    return value * 2",
                "explain": "The message runs when the module is first imported in an interpreter session. Avoid prompts, long-running jobs or application startup at module level."
              },
              {
                "type": "note",
                "label": "Keep imports safe",
                "text": "An imported module should normally define functions, classes and constants—not immediately prompt for input, start a server or process a dataset. Put application execution behind a main() function and main guard."
              },
              {
                "type": "heading",
                "text": "8. Avoid circular imports"
              },
              {
                "type": "diagram",
                "steps": [
                  "main.py imports reports.py",
                  "reports.py imports metrics.py",
                  "metrics.py does not import reports.py",
                  "Dependencies flow in one direction"
                ]
              },
              {
                "type": "callout",
                "label": "DESIGN WARNING",
                "text": "If module A imports B and B imports A, one may access the other before it has finished initialising. Break the cycle by moving shared logic to a lower-level module or passing needed values into the caller."
              },
              {
                "type": "heading",
                "text": "9. Built-in, standard-library and third-party code"
              },
              {
                "type": "table",
                "headers": [
                  "Kind",
                  "Examples",
                  "How it becomes available"
                ],
                "rows": [
                  [
                    "Built-in modules",
                    "`sys`",
                    "Provided by the interpreter"
                  ],
                  [
                    "Standard library",
                    "`json`, `pathlib`, `csv`, `statistics`",
                    "Distributed with Python"
                  ],
                  [
                    "Your project modules",
                    "`batch_tools.metrics`",
                    "Created in your project and found through the import path"
                  ],
                  [
                    "Third-party packages",
                    "`requests`, `pytest`",
                    "Installed into the active Python environment"
                  ]
                ]
              },
              {
                "type": "note",
                "label": "No installation needed",
                "text": "The package you create is your own project code. `sys` is built in, and the other standard-library examples ship with Python. Third-party package installation and virtual environments are covered later."
              },
              {
                "type": "heading",
                "text": "10. Import errors: a diagnostic checklist"
              },
              {
                "type": "table",
                "headers": [
                  "Error or symptom",
                  "Likely cause",
                  "What to inspect"
                ],
                "rows": [
                  [
                    "`ModuleNotFoundError`",
                    "Module or dependency cannot be located",
                    "Name, file location, interpreter and `sys.path`"
                  ],
                  [
                    "`ImportError`",
                    "Requested name is not available",
                    "Spelling, definition and exact traceback"
                  ],
                  [
                    "Partially initialised module",
                    "Possible circular import",
                    "Which modules import each other"
                  ],
                  [
                    "Unexpected standard-library behaviour",
                    "A local file shadows a module",
                    "Rename files such as `json.py` or `statistics.py`"
                  ],
                  [
                    "Runs only from one folder",
                    "Launch context changes import resolution",
                    "Document and repeat the intended command"
                  ]
                ]
              },
              {
                "type": "callout",
                "label": "REMEMBER THIS MODEL",
                "text": "Functions organise behaviour inside a file. Modules organise related definitions across files. Packages organise related modules under a shared namespace. Imports connect those pieces; keep the dependency direction simple."
              }
            ],
            "checkpoints": [
              {
                "prompt": "Why might `import metrics` be clearer than `from metrics import *`?",
                "answer": "The module-qualified call makes the origin visible, such as metrics.calculate_average(). A star import can introduce many names and make collisions or ownership unclear."
              },
              {
                "prompt": "What does the main guard protect against?",
                "answer": "It prevents the application's main() function from running merely because another file imports the module. The guarded code runs when the file is executed directly as __main__."
              },
              {
                "prompt": "A file named metrics.py exists, but import metrics fails. What should you inspect?",
                "answer": "Check its project location, spelling, intended interpreter and entry-point command, and whether its directory is available on sys.path."
              },
              {
                "prompt": "Why should an imported module avoid prompting the user at top level?",
                "answer": "Top-level statements execute when the module is first imported. A prompt would happen unexpectedly for any importer. Put such behaviour in main() behind a main guard."
              }
            ],
            "takeaways": [
              "A module is a Python file that provides a namespace for related definitions.",
              "Importing a module makes its names available to another module.",
              "Module-qualified imports make ownership visible and help avoid name collisions.",
              "Python searches its import path; a file's existence alone does not guarantee it can be imported.",
              "The __name__ variable distinguishes direct execution from importing.",
              "A package groups related modules under a namespace; a conventional beginner package contains __init__.py.",
              "Keep top-level module code lightweight and safe to import.",
              "Avoid circular dependencies by keeping module responsibilities and import direction clear."
            ]
          },
          "application": {
            "scenario": "Refactor the Day 5 batch analyser into a multi-file project. Move average calculation and review selection into a package named batch_tools, then keep main.py responsible for coordinating the run and presenting results.",
            "setup": [
              "Open the applied-ai-labs folder in VS Code.",
              "Create a folder named day_06_project inside the workspace.",
              "Inside it, create main.py and a folder named batch_tools.",
              "Inside batch_tools, create an empty __init__.py, plus metrics.py and selection.py.",
              "Use the Explorer to confirm the filenames match the project tree."
            ],
            "steps": [
              [
                "Create the package structure",
                "Create batch_tools and its empty __init__.py. This gives the project a regular package named batch_tools."
              ],
              [
                "Move the calculation responsibility",
                "In batch_tools/metrics.py, define calculate_average(records). Return None for empty input and otherwise return the mean of the score values."
              ],
              [
                "Move the selection responsibility",
                "In batch_tools/selection.py, define find_review_items(records). Return a new list of identifiers whose status is review."
              ],
              [
                "Write the entry point",
                "In main.py, import the modules using `from batch_tools import metrics, selection`. Put sample records and calls inside main()."
              ],
              [
                "Add the main guard",
                "At the bottom of main.py, call main() only inside `if __name__ == \"__main__\":`."
              ],
              [
                "Run from the project root",
                "In PowerShell, change into day_06_project and run `python main.py` or `py main.py`."
              ],
              [
                "Inspect and checkpoint",
                "Import main from a separate scratch file and confirm the workflow does not start. Remove the scratch file, rerun and commit."
              ]
            ],
            "code": "from batch_tools import metrics, selection\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C101\", \"status\": \"ready\", \"score\": 0.94},\n        {\"clip_id\": \"C102\", \"status\": \"review\", \"score\": 0.78},\n        {\"clip_id\": \"C103\", \"status\": \"ready\", \"score\": 0.91},\n        {\"clip_id\": \"C104\", \"status\": \"review\", \"score\": 0.72},\n    ]\n    average = metrics.calculate_average(records)\n    review_ids = selection.find_review_items(records)\n    print(f\"Total records: {len(records)}\")\n    print(\"Review IDs:\", review_ids)\n    if average is None:\n        print(\"Average score: unavailable\")\n    else:\n        print(f\"Average score: {average:.2f}\")\n\n\nif __name__ == \"__main__\":\n    main()",
            "output": "Total records: 4\nReview IDs: ['C102', 'C104']\nAverage score: 0.84",
            "explanation": "main.py imports two modules from batch_tools. metrics owns the average calculation; selection owns the review-selection rule. main() coordinates them and presents the result. The main guard prevents the workflow from running when main.py is imported. The package's __init__.py is intentionally empty because no package-level initialisation is needed.",
            "codeWalkthrough": [
              [
                "`from batch_tools import metrics, selection`",
                "Imports the two named modules from the batch_tools package. Their functions remain accessible through their module namespaces."
              ],
              [
                "`def main():`",
                "Defines the application workflow. It does not run until called."
              ],
              [
                "`metrics.calculate_average(records)`",
                "Calls the calculation function from metrics.py and receives its return value."
              ],
              [
                "`selection.find_review_items(records)`",
                "Calls the selection function from selection.py and receives a new list of identifiers."
              ],
              [
                "`if __name__ == \"__main__\":`",
                "Checks whether main.py is the directly executed entry point rather than an imported module."
              ],
              [
                "`main()`",
                "Starts the application only after the guard confirms direct execution."
              ]
            ],
            "commands": "cd day_06_project\npython main.py\npython -c \"import main; print('Import completed without starting the report')\"\ngit status\ngit add day_06_project\ngit commit -m \"Organise batch analyser into a Python package\"",
            "troubleshooting": [
              [
                "ModuleNotFoundError: No module named 'batch_tools'",
                "Make sure the terminal is in day_06_project and batch_tools is directly inside it. Confirm main.py is at the same level as the package directory."
              ],
              [
                "ModuleNotFoundError: No module named 'batch_tools.metrics'",
                "Check that metrics.py is inside batch_tools and the spelling and file extension are correct."
              ],
              [
                "ImportError: cannot import name 'metrics'",
                "Check the package and module names and inspect the full traceback. Confirm batch_tools is the intended directory and not a conflicting file."
              ],
              [
                "The report runs when main.py is imported",
                "Move the application call into main() and protect it with the `if __name__ == \"__main__\":` guard."
              ],
              [
                "A helper module asks for input during import",
                "Move the prompt into a function and call it from the entry-point workflow. Keep module-level execution lightweight."
              ],
              [
                "A circular import or partially initialised module error appears",
                "Inspect the import graph. Remove the reverse dependency, move shared definitions into a lower-level module or pass required values as arguments."
              ],
              [
                "The wrong Python interpreter runs the project",
                "Check `python --version` and `where.exe python` in PowerShell. Use the same interpreter consistently in VS Code and the terminal."
              ]
            ],
            "experiments": [
              "Import the same module twice in one interpreter session and observe that its top-level message normally appears only on the first import. Explain the role of sys.modules.",
              "Create a scratch file that imports main. Confirm that the report does not run, then remove the scratch file.",
              "Change the package import to `import batch_tools.metrics` and `import batch_tools.selection`. Update the calls and compare readability.",
              "Temporarily rename metrics.py to metric.py without changing the import. Observe the error, then restore the filename.",
              "Draw dependency arrows for main.py, metrics.py and selection.py. Add a hypothetical import from metrics.py back to main.py and explain why that would be an undesirable cycle."
            ],
            "fileName": "main.py",
            "projectFolder": "day_06_project",
            "projectTree": [
              "day_06_project/",
              "├── main.py",
              "└── batch_tools/",
              "    ├── __init__.py",
              "    ├── metrics.py",
              "    └── selection.py"
            ],
            "labTitle": "Organise the batch analyser into a Python package",
            "resultDescription": "A multi-file Python project with reusable package modules and a safe entry point.",
            "runCommand": "python main.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Create and import a helper module",
              "problem": "Create a folder containing main.py and text_tools.py. Define clean_label(text) in text_tools.py so it strips surrounding whitespace and returns lowercase text. Import the module from main.py and call the function with three sample strings.",
              "objective": "Practise creating a module, importing it and using its namespace.",
              "requirements": [
                "Place both files in the same project directory.",
                "Define clean_label(text) in text_tools.py.",
                "Return the transformed string; do not print inside the helper.",
                "Use `import text_tools` in main.py.",
                "Print returned values from main.py."
              ],
              "expected": "The main script prints three cleaned labels, each trimmed and lowercased.",
              "evaluation": [
                "The module imports from the intended entry point.",
                "The function returns a string.",
                "The caller accesses it through the module namespace.",
                "The helper module does not run the application on import."
              ],
              "hint": "Keep the transformation inside clean_label(). In main.py, call `text_tools.clean_label(...)` and print the result.",
              "solution": "# text_tools.py\ndef clean_label(text):\n    return text.strip().lower()\n\n# main.py\nimport text_tools\n\nprint(text_tools.clean_label(\"  Ready \"))\nprint(text_tools.clean_label(\" REVIEW\"))\nprint(text_tools.clean_label(\"Complete  \"))",
              "explanation": "text_tools.py owns a reusable transformation. main.py imports the module and calls the function through its namespace. The function returns data; the caller decides how to display it."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Compare import styles and the main guard",
              "problem": "Create helpers.py with format_count(count). Create runner.py that imports and uses the function. Add main() and a main guard. Then create a temporary file that imports runner and verify that application output does not appear merely because runner was imported.",
              "objective": "Understand direct imports, function reuse and safe module import behaviour.",
              "requirements": [
                "Define format_count(count) in helpers.py and return a formatted string.",
                "Use `from helpers import format_count` in runner.py.",
                "Put application output inside main().",
                "Use the `if __name__ == \"__main__\":` guard.",
                "Import runner from a temporary third file and inspect the result."
              ],
              "expected": "Running runner.py displays the formatted count. Importing runner defines its functions without starting the workflow.",
              "evaluation": [
                "The import resolves correctly.",
                "The helper returns a string.",
                "The main guard is correctly indented and spelled.",
                "Importing runner does not trigger application output."
              ],
              "hint": "The main guard belongs in runner.py, not helpers.py.",
              "solution": "# helpers.py\ndef format_count(count):\n    return f\"Processed records: {count}\"\n\n# runner.py\nfrom helpers import format_count\n\n\ndef main():\n    print(format_count(12))\n\n\nif __name__ == \"__main__\":\n    main()\n\n# inspect_import.py\nimport runner\nprint(\"Runner imported safely\")",
              "explanation": "Running runner.py sets its __name__ to __main__, so main() executes. Importing it sets its name to runner, so the guarded call is skipped."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Split a batch analyser into a package",
              "problem": "Create a package named record_tools with metrics.py and selection.py. Put calculate_average(records) in metrics.py and find_review_items(records) in selection.py. Import both modules from a root-level main.py and print a report.",
              "objective": "Organise related modules into a package and make responsibilities explicit.",
              "requirements": [
                "Create record_tools/__init__.py.",
                "Store metric calculation in metrics.py.",
                "Store review selection in selection.py.",
                "Import modules using `from record_tools import metrics, selection`.",
                "Use a list of dictionaries with clip_id, status and score fields.",
                "Keep presentation in main.py."
              ],
              "expected": "A working multi-file program that prints an average and review identifiers.",
              "evaluation": [
                "The folder structure matches the package name.",
                "Each module owns one responsibility.",
                "The import path works from the project root.",
                "main.py coordinates rather than duplicating helper logic."
              ],
              "hint": "Run root-level main.py from the directory containing record_tools.",
              "solution": "# record_tools/metrics.py\ndef calculate_average(records):\n    if not records:\n        return None\n    return sum(record[\"score\"] for record in records) / len(records)\n\n# record_tools/selection.py\ndef find_review_items(records):\n    return [record[\"clip_id\"] for record in records if record[\"status\"] == \"review\"]\n\n# main.py\nfrom record_tools import metrics, selection\n\nrecords = [\n    {\"clip_id\": \"C501\", \"status\": \"ready\", \"score\": 0.90},\n    {\"clip_id\": \"C502\", \"status\": \"review\", \"score\": 0.75},\n]\nprint(\"Average:\", metrics.calculate_average(records))\nprint(\"Review IDs:\", selection.find_review_items(records))",
              "explanation": "The package namespace keeps related modules together. Each helper module exposes a focused function, and main.py imports both to coordinate the report."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Design a clean module dependency graph",
              "problem": "Design a package named quality_app with modules for validation, metrics and reporting, plus a root-level main.py. Implement at least one function in each module. The reporting module may depend on validation and metrics, but neither lower-level module may import reporting or main. Document the dependency direction and demonstrate that importing main does not execute the application.",
              "objective": "Apply cohesion, import direction and the main guard to a small multi-module application.",
              "requirements": [
                "Create quality_app/__init__.py, validation.py, metrics.py and reporting.py.",
                "Implement validate_records(records) in validation.py.",
                "Implement calculate_average(records) in metrics.py.",
                "Implement build_report(records) in reporting.py; it should use validation and metrics.",
                "Create main.py to coordinate the workflow.",
                "Do not create circular imports.",
                "Protect the main workflow with a main guard.",
                "Add a short text diagram of dependency direction."
              ],
              "expected": "A working package where the root entry point coordinates modules and imports do not unexpectedly run the application.",
              "evaluation": [
                "Each module has a coherent responsibility.",
                "Dependencies point from reporting to lower-level helpers, not back to main.",
                "Invalid data is handled before calculations.",
                "The main guard prevents startup during import.",
                "The dependency diagram matches actual imports."
              ],
              "hint": "A useful direction is `main.py → reporting.py → validation.py and metrics.py`.",
              "solution": "# quality_app/validation.py\ndef validate_records(records):\n    if not isinstance(records, list):\n        return False\n    required = {\"clip_id\", \"status\", \"score\"}\n    for record in records:\n        if not isinstance(record, dict) or not required.issubset(record):\n            return False\n        score = record[\"score\"]\n        if not isinstance(score, (int, float)) or isinstance(score, bool):\n            return False\n    return True\n\n# quality_app/metrics.py\ndef calculate_average(records):\n    if not records:\n        return None\n    return sum(record[\"score\"] for record in records) / len(records)\n\n# quality_app/reporting.py\nfrom quality_app.validation import validate_records\nfrom quality_app.metrics import calculate_average\n\n\ndef build_report(records):\n    if not validate_records(records):\n        return {\"ok\": False, \"error\": \"Invalid record data\"}\n    review_ids = [r[\"clip_id\"] for r in records if r[\"status\"] == \"review\"]\n    return {\"ok\": True, \"total\": len(records), \"average\": calculate_average(records), \"review_ids\": review_ids}\n\n# main.py\nfrom quality_app.reporting import build_report\n\n\ndef main():\n    records = [\n        {\"clip_id\": \"C601\", \"status\": \"ready\", \"score\": 0.92},\n        {\"clip_id\": \"C602\", \"status\": \"review\", \"score\": 0.76},\n    ]\n    print(build_report(records))\n\n\nif __name__ == \"__main__\":\n    main()\n\n# Dependency direction:\n# main.py -> quality_app.reporting\n# reporting.py -> validation.py and metrics.py\n# validation.py and metrics.py -> no application modules",
              "explanation": "The root entry point depends on reporting. Reporting uses lower-level validation and calculation modules. The lower-level modules do not import upward into reporting or main, so there is no circular dependency."
            }
          ],
          "quiz": [
            {
              "q": "What is a Python module in the usual beginner project model?",
              "options": [
                "A folder that must contain many packages",
                "A Python file that provides a namespace for definitions",
                "A command entered in PowerShell",
                "A special kind of list"
              ],
              "answer": 1,
              "why": "A module is commonly a .py file containing definitions and statements. Importing it makes its namespace available to another module."
            },
            {
              "q": "What is the main benefit of `import metrics` followed by `metrics.calculate_average(...)`?",
              "options": [
                "It automatically installs metrics",
                "It makes the function run faster",
                "It makes the source module visible",
                "It prevents all runtime errors"
              ],
              "answer": 2,
              "why": "The module-qualified call shows where the function comes from and helps avoid ambiguous names."
            },
            {
              "q": "What does `from metrics import calculate_average` do?",
              "options": [
                "Imports the entire project directory",
                "Binds calculate_average directly in the current module",
                "Runs the function immediately",
                "Converts metrics.py into a package"
              ],
              "answer": 1,
              "why": "The named object is bound in the importing module's namespace, so it can be called without the metrics prefix."
            },
            {
              "q": "When is a module's top-level code normally executed during an interpreter session?",
              "options": [
                "Every time any function is called",
                "When the module is first imported or executed",
                "Only after a Git commit",
                "Only when a class is defined"
              ],
              "answer": 1,
              "why": "The import system executes a module when it is first loaded in that interpreter session. Later imports normally reuse the cached module."
            },
            {
              "q": "What is __name__ set to when a file is run directly as the program?",
              "options": [
                "The filename including .py",
                "None",
                "__main__",
                "python"
              ],
              "answer": 2,
              "why": "Direct execution sets the special module variable __name__ to __main__. Imported modules receive their import name."
            },
            {
              "q": "What is the purpose of `if __name__ == \"__main__\":`?",
              "options": [
                "To install dependencies",
                "To stop Python from importing the file",
                "To run the entry-point workflow only during direct execution",
                "To make every function global"
              ],
              "answer": 2,
              "why": "The guard prevents the main workflow from running just because another module imports the file."
            },
            {
              "q": "What is a circular import?",
              "options": [
                "Importing the same module twice in a session",
                "Two modules depending on each other in a cycle",
                "Importing a standard-library module",
                "Importing a function with a keyword argument"
              ],
              "answer": 1,
              "why": "A circular dependency can expose a partially initialised module and make imports difficult to reason about."
            },
            {
              "q": "Which module is part of Python's standard library?",
              "options": [
                "json",
                "requests",
                "pytest",
                "A package you just created"
              ],
              "answer": 0,
              "why": "json ships with Python's standard library. requests and pytest are third-party packages, while project packages are created in the application."
            }
          ],
          "competency": "Create modules and packages, select clear import styles, explain the main guard and module search path, and organise a small application with cohesive responsibilities and one-direction dependencies."
        },
        {
          "day": 7,
          "title": "Working with files and paths",
          "subtitle": "Read and write data safely using pathlib and context managers.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain how programs use files to retain information after a process ends.",
            "Distinguish a file path from the file's contents and understand relative versus absolute paths.",
            "Use pathlib.Path to build, inspect and combine paths without hardcoding platform-specific separators.",
            "Read and write text files with explicit UTF-8 encoding.",
            "Use a with statement to manage file resources safely.",
            "Choose between read, write and append modes and predict how each affects existing content.",
            "Handle common filesystem errors and validate file operations without hiding failures.",
            "Build a small file-based report workflow using functions and modules from earlier lessons."
          ],
          "prerequisites": [
            "Days 1–6: Python environment, variables and types, control flow, collections, functions, imports and basic project structure.",
            "You should be comfortable reading a list of dictionaries, defining helper functions and importing a local module.",
            "You should be able to run a Python script from its project directory in PowerShell."
          ],
          "concept": {
            "intro": "So far, the programs you have written have mostly received data from variables and kept their results in memory. That is useful while a program is running, but the values disappear when the process ends unless you deliberately store them somewhere. Files provide a simple bridge between one run and the next. A program can read a text file, transform its contents and write a result that another run—or another program—can use. This lesson introduces paths, text-file operations, resource management and safe handling of common filesystem problems. You will build on the batch-analysis work from Days 5 and 6, but give the workflow a durable input file and a generated report.",
            "sections": [
              [
                "Why programs need files",
                "A variable stores a value in the running Python process. When the process exits, that in-memory value is normally gone. A file is a named sequence of bytes stored by the operating system, usually on a disk or another storage device. Files let programs preserve configuration, logs, input records and generated reports between runs. Python does not need to know how a storage device physically works: it asks the operating system to open a path, read or write bytes, and close the resource. A text file adds an interpretation layer: bytes are decoded into characters using a character encoding such as UTF-8."
              ],
              [
                "A path identifies a location; it is not the file itself",
                "A **path** describes where a file or directory is located in a filesystem. A path such as `data/records.txt` identifies a location relative to a starting directory. It does not contain the file's text. This distinction matters when debugging: a correct filename can still fail if the program is looking from a different directory. A **relative path** is interpreted from the process's current working directory. An **absolute path** identifies a location from the filesystem root (or drive root on Windows). Prefer project-relative paths for portable exercises instead of embedding a particular user's home directory."
              ],
              [
                "Use pathlib to work with paths",
                "Python's `pathlib` module provides the `Path` class for representing filesystem paths. Create a path with `Path(\"data\") / \"records.txt\"`; the `/` operator joins path components using the correct separator for the current operating system. `Path.cwd()` reports the current working directory. `Path(__file__).resolve().parent` identifies the directory containing the current Python file. `exists()`, `is_file()`, `is_dir()` and `mkdir()` help inspect or create filesystem locations. A `Path` object is not a file handle: it describes a location and provides methods that ask the operating system to perform operations there."
              ],
              [
                "Read text files and understand encoding",
                "Use `Path.open()` or the built-in `open()` to open a text file. Specify `encoding=\"utf-8\"` so the program's interpretation of bytes is explicit and consistent across machines. The `read_text()` convenience method reads an entire text file and returns one string. `read_text()` is suitable for small files; for large files, reading the whole content at once can consume substantial memory. A file object can be iterated line by line when a file may be large. Text files often include a newline at the end of each line, so `line.strip()` is commonly used when the surrounding whitespace is not part of the data."
              ],
              [
                "Write, overwrite and append",
                "File modes define what happens when a file is opened. Mode `\"r\"` reads an existing file. ==Mode `\"w\"` truncates an existing file before writing, so its previous contents are lost.== Mode `\"a\"` writes at the end, creating the file if it does not exist. Mode `\"x\"` creates a new file but fails if the path already exists. The `\"+\"` modifier enables both reading and writing, but it is not needed for this lesson. Choose the mode deliberately: a typo that changes `\"a\"` to `\"w\"` can erase a report. `Path.write_text()` is a concise way to write an entire string and also replaces existing content."
              ],
              [
                "Context managers: let Python close the file",
                "Opening a file asks the operating system for a resource. The program should release that resource when it has finished, including when an error occurs. A **context manager** is an object used with the `with` statement to manage setup and cleanup around a block. ==A `with` block ensures the file is closed when the block exits, even if an exception interrupts the operation.== Closing flushes buffered output and releases the handle. Do not rely on the program ending or Python's garbage collector to close files at a particular time."
              ],
              [
                "Paths anchored to the project, not the terminal",
                "The current working directory is chosen when the process starts; it is not automatically the folder containing every Python file. If `Path(\"data/input.txt\")` is used, Python resolves it from the current working directory. That can change depending on how you launch the script—from VS Code, PowerShell, a scheduled task or another program. For a small script that needs a stable project-relative location, derive the base directory from `__file__`, then join the desired folder and filename. This makes the file location independent of the terminal's starting folder, as long as the project structure remains intact."
              ],
              [
                "Filesystem errors are part of normal program behaviour",
                "A path may not exist, may refer to a directory instead of a file, or may be inaccessible because of permissions. ==A file can disappear between checking and opening it, so an `exists()` check cannot replace handling the actual operation.== These are not necessarily programming mistakes; they are conditions a robust application must handle. Python reports many filesystem failures through `OSError` subclasses such as `FileNotFoundError`, `PermissionError` and `IsADirectoryError`. Catch a specific exception when the program can respond meaningfully. Do not catch every exception and continue as if the operation succeeded: that hides defects and can create misleading output."
              ],
              [
                "Choose the right reading strategy",
                "`read_text()` is convenient for small configuration files and reports. `read_text().splitlines()` produces a list of lines without their line-ending characters. Iterating over an open file processes one line at a time and is more memory-efficient for large text files. A line-by-line approach also makes it possible to validate and process records incrementally. The right choice depends on file size, processing needs and whether the program needs random access to the full content. This lesson uses a small text file so the full-content approach is easy to inspect; later lessons introduce structured formats such as JSON and CSV."
              ],
              [
                "A reliable file workflow",
                "A dependable file workflow separates locating a file, reading it, validating its contents, transforming data and writing the result. Reuse functions from Day 5 to keep each responsibility clear, and modules from Day 6 to keep the project organised. Do not mix path construction, parsing, business rules and presentation into one long block. Decide what should happen when the input is missing or empty before writing the program. When a report is important, consider whether overwriting is appropriate, whether a backup is needed and how partial writes should be handled. The guided lab uses a simple report file and makes the overwrite decision explicit."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 7 OUTCOME",
                "text": "Build a small Python workflow that locates a project file reliably, reads it safely, processes its contents and writes a report with explicit encoding and predictable resource cleanup."
              },
              {
                "type": "heading",
                "text": "A path and a file handle are different things"
              },
              {
                "type": "diagram",
                "steps": [
                  "Path object identifies a filesystem location",
                  "open() asks the operating system for access",
                  "File object provides read/write operations",
                  "with block exits and closes the file",
                  "Program continues with the resource released"
                ]
              },
              {
                "type": "code",
                "filename": "path_basics.py",
                "language": "python",
                "caption": "Build a path from components with pathlib",
                "code": "from pathlib import Path\n\nproject_dir = Path.cwd()\ndata_dir = project_dir / \"data\"\ninput_file = data_dir / \"records.txt\"\n\nprint(\"Working directory:\", project_dir)\nprint(\"Input path:\", input_file)\nprint(\"Exists:\", input_file.exists())",
                "explain": "Path.cwd() describes the process working directory. The / operator combines path components without manually inserting slash or backslash characters. The final path still needs to be opened before its contents can be read."
              },
              {
                "type": "table",
                "headers": [
                  "Mode",
                  "Purpose",
                  "What happens if the file exists?",
                  "What if it does not exist?"
                ],
                "rows": [
                  [
                    "r",
                    "Read",
                    "Reads existing content",
                    "Raises FileNotFoundError"
                  ],
                  [
                    "w",
                    "Write",
                    "Existing content is truncated",
                    "Creates the file"
                  ],
                  [
                    "a",
                    "Append",
                    "New content is added at the end",
                    "Creates the file"
                  ],
                  [
                    "x",
                    "Exclusive create",
                    "Raises FileExistsError",
                    "Creates the file"
                  ]
                ]
              },
              {
                "type": "code",
                "filename": "data/records.txt",
                "language": "text",
                "caption": "Sample input file for the guided application",
                "code": "C101,ready,0.94\nC102,review,0.78\nC103,ready,0.91\nC104,review,0.72",
                "explain": "Each line contains an identifier, a status and a numeric score separated by commas. This controlled format is intentionally simple; the later CSV lesson will introduce a parser that handles quoted fields correctly."
              },
              {
                "type": "code",
                "filename": "read_text.py",
                "language": "python",
                "caption": "Read a small UTF-8 text file",
                "code": "from pathlib import Path\n\ninput_path = Path(\"data\") / \"records.txt\"\ntext = input_path.read_text(encoding=\"utf-8\")\n\nfor line_number, line in enumerate(text.splitlines(), start=1):\n    print(f\"{line_number}: {line}\")",
                "explain": "read_text() opens, reads and closes the file for you. splitlines() separates the text into lines and removes their line-ending characters. This example assumes the current working directory is the project directory and that the file exists."
              },
              {
                "type": "code",
                "filename": "safe_open.py",
                "language": "python",
                "caption": "Use a context manager when working with a file object",
                "code": "from pathlib import Path\n\ninput_path = Path(\"data\") / \"records.txt\"\n\nwith input_path.open(\"r\", encoding=\"utf-8\") as file:\n    first_line = file.readline()\n\nprint(\"First line:\", first_line.rstrip(\"\\n\"))",
                "explain": "The file object is available inside the with block. Python closes it automatically when the block exits, including if an exception interrupts the block."
              },
              {
                "type": "code",
                "filename": "write_report.py",
                "language": "python",
                "caption": "Write a report deliberately",
                "code": "from pathlib import Path\n\noutput_path = Path(\"output\") / \"summary.txt\"\noutput_path.parent.mkdir(parents=True, exist_ok=True)\n\nreport = \"Batch summary\\nRecords processed: 4\\nReview items: 2\\n\"\noutput_path.write_text(report, encoding=\"utf-8\")\nprint(f\"Wrote report to {output_path}\")",
                "explain": "mkdir(parents=True, exist_ok=True) creates the output directory and any missing parent directories. write_text() uses write mode, so an existing summary.txt is replaced. Use it only when replacing the previous report is intended."
              },
              {
                "type": "note",
                "text": "UTF-8 is a character encoding: it defines how Unicode text is represented as bytes. Always specify it for text files you create or read in beginner projects so behaviour does not depend on the machine's default encoding."
              },
              {
                "type": "note",
                "text": "A successful exists() check does not guarantee that a later open() will succeed. The filesystem can change between the two operations, so handle the actual operation's exceptions when reliability matters."
              }
            ],
            "checkpoints": [
              {
                "prompt": "What does `Path(\"data\") / \"records.txt\"` produce, and does it read the file?",
                "answer": "It produces a Path object describing the combined location. It does not read the contents; an operation such as read_text() or open() is still required."
              },
              {
                "prompt": "What is the important difference between `\"w\"` and `\"a\"` modes?",
                "answer": "Write mode truncates existing content before writing. Append mode preserves existing content and writes at the end."
              },
              {
                "prompt": "Why use `with path.open(...) as file:` rather than opening a file and hoping it closes later?",
                "answer": "The context manager closes the file when the block exits, including when an exception occurs, so resource cleanup is predictable."
              },
              {
                "prompt": "Why might `Path(\"data/input.txt\")` work in PowerShell but fail when launched another way?",
                "answer": "A relative path is resolved from the process's current working directory, which can differ depending on how the program was launched."
              }
            ],
            "takeaways": [
              "A path identifies a location; a file object provides access to the resource at that location.",
              "Use pathlib.Path to compose and inspect paths portably.",
              "Make text encoding explicit, normally with UTF-8.",
              "Use a context manager to close file resources reliably.",
              "Understand the destructive effect of write mode before using it.",
              "Handle specific filesystem errors at the boundary where the program can respond meaningfully."
            ]
          },
          "application": {
            "scenario": "Extend the batch-analysis workflow from Days 5 and 6 so it reads simple text records from a project data file and writes a human-readable summary report. Each input line contains a clip identifier, a status and a numeric score separated by commas. The purpose is to practise file and path handling; this deliberately simple format is not a replacement for a real CSV parser, which is covered later.",
            "setup": [
              "Open the Academy practice workspace in VS Code.",
              "Create a folder named day_07_project and open it as the project folder.",
              "Inside it, create main.py and a data folder.",
              "Create data/records.txt with the exact four lines shown in the sample input block.",
              "Use Python 3.11 or later and the standard library only; no third-party package is required."
            ],
            "steps": [
              [
                "Create the project structure",
                "Create main.py and the data folder. The output folder does not need to exist yet; the program will create it."
              ],
              [
                "Add the input data",
                "Enter the four sample lines in data/records.txt. Each line has three comma-separated fields: identifier, status and score. Do not add a header row for this first version."
              ],
              [
                "Build stable project paths",
                "At the top of main.py, derive the project directory from Path(__file__).resolve().parent. Build the input and output paths by joining that directory with data/records.txt and output/summary.txt."
              ],
              [
                "Read and validate the input file",
                "Implement load_records(path). Use a context manager with UTF-8 encoding to read lines. Ignore blank lines, split each remaining line on commas, validate the number of fields and convert the score to float."
              ],
              [
                "Separate parsing from reporting",
                "Implement build_summary(records) to count records and review items and calculate the average score. Keep this function independent of filesystem operations."
              ],
              [
                "Write the report",
                "Implement write_report(path, report_text). Create the parent directory with mkdir(parents=True, exist_ok=True), then write the text with UTF-8 encoding. The report is intentionally replaced each time the script runs."
              ],
              [
                "Coordinate and protect the workflow",
                "Implement main() to call the functions in order and handle expected input failures. Protect the call with the main guard."
              ],
              [
                "Run and inspect",
                "From the day_07_project directory, run python main.py. Open output/summary.txt and compare its content with the expected report."
              ],
              [
                "Test a failure case",
                "Temporarily rename records.txt and run the script again. Observe the FileNotFoundError, restore the filename and then inspect the focused error message."
              ]
            ],
            "code": "from pathlib import Path\n\n\nPROJECT_DIR = Path(__file__).resolve().parent\nINPUT_PATH = PROJECT_DIR / \"data\" / \"records.txt\"\nOUTPUT_PATH = PROJECT_DIR / \"output\" / \"summary.txt\"\n\n\ndef load_records(path):\n    records = []\n\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        for line_number, raw_line in enumerate(file, start=1):\n            line = raw_line.strip()\n            if not line:\n                continue\n\n            fields = [field.strip() for field in line.split(\",\")]\n            if len(fields) != 3:\n                raise ValueError(\n                    f\"Line {line_number}: expected 3 fields, got {len(fields)}\"\n                )\n\n            clip_id, status, score_text = fields\n            try:\n                score = float(score_text)\n            except ValueError as error:\n                raise ValueError(\n                    f\"Line {line_number}: score must be numeric\"\n                ) from error\n\n            records.append({\n                \"clip_id\": clip_id,\n                \"status\": status,\n                \"score\": score,\n            })\n\n    return records\n\n\ndef build_summary(records):\n    review_count = sum(1 for record in records if record[\"status\"] == \"review\")\n    average = (\n        sum(record[\"score\"] for record in records) / len(records)\n        if records else None\n    )\n\n    lines = [\n        \"Batch summary\",\n        f\"Records processed: {len(records)}\",\n        f\"Review items: {review_count}\",\n    ]\n    if average is None:\n        lines.append(\"Average score: unavailable\")\n    else:\n        lines.append(f\"Average score: {average:.2f}\")\n\n    return \"\\n\".join(lines) + \"\\n\"\n\n\ndef write_report(path, report_text):\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_text(report_text, encoding=\"utf-8\")\n\n\ndef main():\n    try:\n        records = load_records(INPUT_PATH)\n    except FileNotFoundError:\n        print(f\"Input file not found: {INPUT_PATH}\")\n        return\n    except ValueError as error:\n        print(f\"Input data error: {error}\")\n        return\n\n    report = build_summary(records)\n    write_report(OUTPUT_PATH, report)\n    print(f\"Processed {len(records)} records.\")\n    print(f\"Report written to: {OUTPUT_PATH}\")\n\n\nif __name__ == \"__main__\":\n    main()",
            "output": "Processed 4 records.\nReport written to: <project-folder>\\output\\summary.txt\n\nContents of output/summary.txt:\nBatch summary\nRecords processed: 4\nReview items: 2\nAverage score: 0.84",
            "explanation": "The project directory is anchored to the location of file_store.py, so the input and output paths do not depend on which directory the terminal happens to start in. load_records() owns file reading and line validation. build_summary() works only with Python data and has no filesystem responsibility. write_report() creates the output directory and deliberately replaces the previous report. main() coordinates the workflow and handles expected input failures at the application boundary. The simple split(',') parser is suitable only for this controlled exercise data; real CSV files can contain quoted commas and newlines, so later lessons will use Python's csv module.",
            "codeWalkthrough": [
              [
                "`Path(__file__).resolve().parent`",
                "Finds the absolute directory containing file_store.py. This gives the project a stable base for its data and output paths."
              ],
              [
                "`PROJECT_DIR / \"data\" / \"records.txt\"`",
                "Combines path components with pathlib instead of manually writing platform-specific separators."
              ],
              [
                "`with path.open(\"r\", encoding=\"utf-8\") as file:`",
                "Opens the file in read mode as UTF-8 text and guarantees that the handle is closed when the block exits."
              ],
              [
                "`enumerate(file, start=1)`",
                "Iterates through the file one line at a time and gives each line a human-friendly line number for error messages."
              ],
              [
                "`line.split(\",\")`",
                "Splits this lesson's deliberately simple comma-separated line. It is not a general CSV parser."
              ],
              [
                "`float(score_text)`",
                "Converts the score text into a numeric value. Invalid numeric text raises ValueError, which is translated into a clearer line-specific message."
              ],
              [
                "`path.parent.mkdir(parents=True, exist_ok=True)`",
                "Creates the output directory if it is missing. Existing directories are accepted."
              ],
              [
                "`path.write_text(..., encoding=\"utf-8\")`",
                "Writes the report as UTF-8 text and replaces any existing report at that path."
              ],
              [
                "`if __name__ == \"__main__\":`",
                "Runs the workflow only when this file is executed directly, not when it is imported by another module."
              ]
            ],
            "commands": "cd day_07_project\npython main.py\nGet-Content .\\output\\summary.txt\npython -c \"from pathlib import Path; print(Path('output/summary.txt').exists())\"\ngit status\ngit add main.py data/records.txt output/summary.txt\ngit commit -m \"Add file-based batch summary report\"",
            "troubleshooting": [
              [
                "FileNotFoundError for records.txt",
                "Check the project tree and spelling. Confirm records.txt is inside data and that the code builds the path from the directory containing file_store.py."
              ],
              [
                "The file exists but the program cannot find it",
                "Print INPUT_PATH and inspect the exact location. If the path was built from Path.cwd(), remember that the current working directory may differ from the script directory."
              ],
              [
                "UnicodeDecodeError while reading",
                "Confirm the file is saved as UTF-8 in VS Code and that the code uses encoding=\"utf-8\". Do not switch to an arbitrary encoding without understanding the source file."
              ],
              [
                "PermissionError while writing the report",
                "Choose a directory where the current user has write permission. Close applications that may be locking the file and inspect the directory permissions."
              ],
              [
                "IsADirectoryError",
                "The path points to a directory when the program expects a file. Inspect the final path component and the project tree."
              ],
              [
                "The old report disappears",
                "That is expected with write mode. Use append mode only if the intended report format should accumulate entries; otherwise keep the explicit overwrite behaviour."
              ],
              [
                "The score conversion fails",
                "Inspect the reported line number and ensure the third field contains a valid number such as 0.94. The parser intentionally rejects malformed records."
              ],
              [
                "The report file is empty",
                "Check that build_summary() returns the report string and that write_report() receives that return value. Printing a value does not automatically write it to a file."
              ]
            ],
            "experiments": [
              "Launch the script from the project folder and then from its parent directory. Confirm the __file__-anchored paths still locate the same input file.",
              "Add a blank line to records.txt. Confirm it is ignored without changing the record count.",
              "Change one score to the word unknown. Read the line-specific error and explain why the program stops rather than silently substituting zero.",
              "Change write_text() to open the report in append mode. Run the program twice, inspect the duplicated output and then restore overwrite mode.",
              "Add a non-ASCII label to a separate text file and read it using UTF-8. Explain why explicit encoding makes the result more predictable.",
              "Create an empty records.txt file. Confirm the report describes zero records and an unavailable average rather than dividing by zero."
            ],
            "fileName": "main.py",
            "projectFolder": "day_07_project",
            "projectTree": [
              "day_07_project/",
              "├── main.py",
              "├── data/",
              "│   └── records.txt",
              "└── output/",
              "    └── summary.txt  (created by the program)"
            ],
            "labTitle": "Build a file-based batch summary report",
            "resultDescription": "A Python script that reads a project-relative text file, validates records and writes a UTF-8 summary report.",
            "runCommand": "python main.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Read a text file and count its lines",
              "problem": "Create a small program that reads notes.txt from a data folder and reports how many non-empty lines it contains.",
              "objective": "Use pathlib, UTF-8 text reading and line processing.",
              "requirements": [
                "Build the path with Path rather than a hardcoded absolute path.",
                "Read the file with UTF-8 encoding.",
                "Count non-empty lines after removing surrounding whitespace.",
                "Print the count from the main script."
              ],
              "expected": "For a file containing two non-empty lines and one blank line, the program reports 2.",
              "evaluation": [
                "The path is represented by a Path object.",
                "The file is opened or read with explicit UTF-8 encoding.",
                "Blank lines are not counted.",
                "The helper returns the count rather than printing it."
              ],
              "hint": "Use read_text(encoding=\"utf-8\") for this small file, then splitlines() and count lines whose stripped value is not empty.",
              "solution": "from pathlib import Path\n\n\ndef count_non_empty_lines(path):\n    text = path.read_text(encoding=\"utf-8\")\n    return sum(1 for line in text.splitlines() if line.strip())\n\n\ninput_path = Path(\"data\") / \"notes.txt\"\nprint(count_non_empty_lines(input_path))",
              "explanation": "read_text() returns the file contents as one string. splitlines() separates it into logical lines, and the generator expression counts only lines that contain non-whitespace characters."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Create a report directory and write a summary",
              "problem": "Write a function that receives a Path and a report string, creates the parent directory if necessary, and writes the report as UTF-8 text.",
              "objective": "Create output directories safely and write a complete text file.",
              "requirements": [
                "Accept the destination as a Path argument.",
                "Create missing parent directories.",
                "Use explicit UTF-8 encoding.",
                "Replace the old report intentionally.",
                "Return no fabricated success value; the caller can print a confirmation after the write completes."
              ],
              "expected": "Running the program creates output/summary.txt containing exactly the supplied report text.",
              "evaluation": [
                "The function uses path.parent.mkdir(parents=True, exist_ok=True).",
                "The file is written with UTF-8 encoding.",
                "The caller controls the success message.",
                "The function does not swallow filesystem errors."
              ],
              "hint": "Path.write_text() is a convenient method for small text reports. Create path.parent before calling it.",
              "solution": "from pathlib import Path\n\n\ndef write_report(path, text):\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_text(text, encoding=\"utf-8\")\n\n\noutput_path = Path(\"output\") / \"summary.txt\"\nwrite_report(output_path, \"Processing complete.\\n\")\nprint(\"Report saved.\")",
              "explanation": "mkdir() creates the parent directory and accepts it if it already exists. write_text() writes the supplied string and replaces existing content, so the overwrite behaviour is deliberate."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Handle a missing or malformed input file",
              "problem": "Adapt a line-processing script so a missing file produces a useful message and a malformed line reports its line number. Do not silently ignore invalid scores.",
              "objective": "Handle expected filesystem and data errors at a meaningful boundary.",
              "requirements": [
                "Catch FileNotFoundError around the file-reading operation.",
                "Validate that each non-empty line contains exactly two comma-separated fields: an identifier and a numeric score.",
                "Raise or report a ValueError with the line number when the score is invalid.",
                "Do not catch every Exception and continue with incomplete results."
              ],
              "expected": "A missing file is reported clearly. A line such as C103,unknown produces a message identifying the invalid score and its line number.",
              "evaluation": [
                "The missing-file case is distinguished from malformed data.",
                "The error message identifies the line number.",
                "Invalid data is not converted to zero or silently discarded.",
                "The exception handler is narrow and does not hide unrelated bugs."
              ],
              "hint": "Use enumerate(file, start=1) inside a with block. Convert the score with float() and translate its ValueError into a line-specific ValueError.",
              "solution": "from pathlib import Path\n\n\ndef read_scores(path):\n    results = []\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        for line_number, raw_line in enumerate(file, start=1):\n            line = raw_line.strip()\n            if not line:\n                continue\n            fields = [part.strip() for part in line.split(\",\")]\n            if len(fields) != 2:\n                raise ValueError(f\"Line {line_number}: expected two fields\")\n            try:\n                score = float(fields[1])\n            except ValueError as error:\n                raise ValueError(f\"Line {line_number}: score must be numeric\") from error\n            results.append((fields[0], score))\n    return results\n\n\npath = Path(\"data\") / \"scores.txt\"\ntry:\n    scores = read_scores(path)\nexcept FileNotFoundError:\n    print(f\"Input file not found: {path}\")\nexcept ValueError as error:\n    print(f\"Invalid input: {error}\")\nelse:\n    print(f\"Loaded {len(scores)} scores\")",
              "explanation": "The function validates file content and reports the location of malformed data. The caller handles the expected failure types separately, while unrelated programming errors remain visible."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Build a repeatable file-processing command",
              "problem": "Extend the guided report workflow into a small, repeatable file-processing tool. It must read a text input, validate each record, create an output directory and write a report. The program should behave predictably when input is empty, missing or malformed.",
              "objective": "Combine path management, context managers, validation, functions and module boundaries into a reliable workflow.",
              "requirements": [
                "Keep path construction, file reading and report generation in separate functions.",
                "Anchor project paths to the script or module location rather than relying on the terminal's current directory.",
                "Use UTF-8 explicitly for both reading and writing.",
                "Ignore blank lines but reject malformed non-empty lines with a line number.",
                "Handle a missing input file at the application boundary.",
                "For an empty file, write a report with zero records and an unavailable average.",
                "Document whether the output is overwritten or appended; choose overwrite for this challenge.",
                "Do not use a third-party package or a general CSV parser; the next lesson covers structured data formats."
              ],
              "expected": "A valid input produces a summary report. Missing input and malformed records produce clear messages without a misleading success confirmation. An empty input produces a valid zero-record report.",
              "evaluation": [
                "Responsibilities are separated into focused functions.",
                "Paths remain stable when launched from another working directory.",
                "File handles are managed with a context manager or a safe convenience method.",
                "Input validation is explicit and line-specific.",
                "Empty input is handled without division by zero.",
                "Output mode and encoding are deliberate.",
                "The solution is readable and can be explained."
              ],
              "hint": "Start with three functions: load_records(path), build_report(records) and write_report(path, text). Then add a main() function that coordinates them and handles expected failures.",
              "solution": "from pathlib import Path\n\nBASE_DIR = Path(__file__).resolve().parent\nINPUT_PATH = BASE_DIR / \"data\" / \"scores.txt\"\nOUTPUT_PATH = BASE_DIR / \"output\" / \"summary.txt\"\n\n\ndef load_records(path):\n    records = []\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        for line_number, raw_line in enumerate(file, start=1):\n            line = raw_line.strip()\n            if not line:\n                continue\n            fields = [part.strip() for part in line.split(\",\")]\n            if len(fields) != 2 or not fields[0]:\n                raise ValueError(f\"Line {line_number}: expected identifier,score\")\n            try:\n                score = float(fields[1])\n            except ValueError as error:\n                raise ValueError(f\"Line {line_number}: invalid score\") from error\n            records.append((fields[0], score))\n    return records\n\n\ndef build_report(records):\n    average = sum(score for _, score in records) / len(records) if records else None\n    lines = [f\"Records processed: {len(records)}\"]\n    lines.append(f\"Average score: {average:.2f}\" if average is not None else \"Average score: unavailable\")\n    return \"\\n\".join(lines) + \"\\n\"\n\n\ndef write_report(path, text):\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_text(text, encoding=\"utf-8\")\n\n\ndef main():\n    try:\n        records = load_records(INPUT_PATH)\n    except (FileNotFoundError, ValueError) as error:\n        print(f\"Cannot create report: {error}\")\n        return\n    write_report(OUTPUT_PATH, build_report(records))\n    print(f\"Report written to {OUTPUT_PATH}\")\n\n\nif __name__ == \"__main__\":\n    main()",
              "explanation": "The project directory is anchored to the script file. File loading, transformation and writing are separate responsibilities. Empty input is valid and produces an unavailable average. Expected input failures are handled at the entry point, while unexpected programming errors are not hidden."
            }
          ],
          "quiz": [
            {
              "q": "What does a pathlib Path object represent?",
              "options": [
                "The text stored inside a file",
                "A location in the filesystem",
                "An already-open file handle",
                "A Python list of file contents"
              ],
              "answer": 1,
              "why": "A Path describes a filesystem location. You still need to open or read it to access the file's contents."
            },
            {
              "q": "A script uses Path(\"data\") / \"input.txt\". What determines where that relative path points?",
              "options": [
                "The directory containing the Python installation",
                "The current working directory of the process",
                "The user's desktop in every operating system",
                "The directory where the file was last edited"
              ],
              "answer": 1,
              "why": "Relative paths are resolved from the process's current working directory. That directory can differ depending on how the script is launched."
            },
            {
              "q": "Why is `Path(__file__).resolve().parent` useful in a script?",
              "options": [
                "It reads the script's source code",
                "It identifies the directory containing the script",
                "It automatically creates the data directory",
                "It changes the process working directory permanently"
              ],
              "answer": 1,
              "why": "__file__ identifies the script file, resolve() makes the path absolute, and parent selects its containing directory. It does not change the working directory."
            },
            {
              "q": "What happens when an existing file is opened in write mode (`\"w\"`)?",
              "options": [
                "New content is always added to the end",
                "The existing content is truncated before writing",
                "Python refuses to open it",
                "The file is opened as read-only"
              ],
              "answer": 1,
              "why": "Write mode replaces the existing content by truncating the file. Append mode is the mode that preserves old content and writes at the end."
            },
            {
              "q": "What is the main benefit of using a file inside a `with` statement?",
              "options": [
                "It makes every file operation succeed",
                "It automatically converts bytes to JSON",
                "It ensures the file is closed when the block exits",
                "It prevents other programs from reading the file forever"
              ],
              "answer": 2,
              "why": "The context manager handles cleanup and closes the file on normal exit or when an exception interrupts the block."
            },
            {
              "q": "Why specify `encoding=\"utf-8\"` when reading and writing text?",
              "options": [
                "It sorts the lines alphabetically",
                "It makes the interpretation of text bytes explicit and portable",
                "It compresses the file automatically",
                "It prevents permission errors"
              ],
              "answer": 1,
              "why": "An explicit encoding avoids relying on machine-specific defaults and makes the conversion between bytes and characters predictable."
            },
            {
              "q": "A program checks `path.exists()` and then opens the file. Why should it still handle FileNotFoundError?",
              "options": [
                "exists() always returns false for text files",
                "The file can change or disappear between the check and the open operation",
                "Path objects cannot be opened",
                "FileNotFoundError only occurs when writing"
              ],
              "answer": 1,
              "why": "The filesystem may change after the check. The open operation itself is the point where the program must be prepared for failure."
            },
            {
              "q": "A large text file must be processed without loading all its contents into memory. Which approach is most suitable?",
              "options": [
                "Call read_text() and keep the entire string",
                "Iterate over the open file object line by line",
                "Convert the file path to a string",
                "Use write mode and inspect the empty file"
              ],
              "answer": 1,
              "why": "Iterating over an open text file processes one line at a time, avoiding the need to hold the entire file contents in memory."
            }
          ],
          "competency": "Build and explain a small file-based Python workflow that uses pathlib for stable project paths, reads and writes UTF-8 text, manages file resources safely, validates input and handles expected filesystem errors without hiding programming defects."
        },
        {
          "day": 8,
          "title": "Exceptions and defensive programming",
          "subtitle": "Handle expected failures and make program behaviour predictable.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain what an exception is and how Python reports a failed operation.",
            "Read a traceback to identify the exception type, message and relevant line.",
            "Use try, except, else and finally to handle expected failures deliberately.",
            "Catch specific exception types and avoid hiding unrelated programming defects.",
            "Raise clear exceptions when a function receives invalid data or cannot complete its contract.",
            "Preserve useful diagnostic context when translating or re-raising an exception.",
            "Separate input validation, domain rules and application-boundary error handling.",
            "Build a file-processing workflow that fails clearly and predictably."
          ],
          "prerequisites": [
            "Days 5–7: functions, modules, file paths, reading and writing text files, and basic input validation.",
            "Comfort with calling functions, return values, if statements and reading a Python traceback."
          ],
          "concept": {
            "intro": "In Day 7, you built a file-processing workflow and saw that files can be missing, inaccessible or malformed. Those conditions are not unusual surprises: they are part of the environment in which software operates. A reliable program does not pretend failures cannot happen. It recognises expected failure conditions, responds at the right boundary and preserves enough information to diagnose problems. Python's exception system is the mechanism that lets one part of a program report a failure while another part decides what to do about it.",
            "sections": [
              [
                "A failure is different from an ordinary result",
                "A function normally returns a value when it completes its job. Sometimes it cannot do so: a file is missing, text cannot be converted to a number, or a requested key does not exist. Python represents these events as **exceptions**. An exception interrupts the ordinary sequence of statements and starts a search for code that can handle the failure. This is different from returning `None` or `False`: those are ordinary values and only communicate failure if the function's contract explicitly defines them that way. Use a return value for an expected outcome that is part of normal operation; use an exception when the operation cannot fulfil its contract in the current circumstances."
              ],
              [
                "How an exception travels through a program",
                "When Python encounters a failing operation, it creates or raises an exception object. Execution of the current block stops at that point. Python looks outward for a matching `except` handler: first in the current function, then in the function that called it, and so on up the call stack. This process is called **exception propagation**. If a matching handler is found, its block runs. If no handler is found, the program terminates that execution path and prints a traceback. A traceback is a diagnostic record showing the chain of calls that led to the unhandled exception. The final line normally gives the exception type and message; the frames above it show where the calls occurred."
              ],
              [
                "Read a traceback instead of guessing",
                "Start at the final line to identify the exception type and message. Then inspect the last relevant frame above it to find the line where the failure occurred. For example, `ValueError: could not convert string to float: 'unknown'` tells you that a conversion received text that is not a valid number. The line number points to the conversion attempt, while earlier frames explain which functions led there. Do not assume the first line of a traceback is the cause. The most useful question is: which operation failed, what input reached it, and which function was responsible for that input?"
              ],
              [
                "Handle a specific expected failure with try and except",
                "A `try` block marks operations that may fail and for which the program has a recovery path. An `except` block handles a matching exception type. For example, opening a missing file raises `FileNotFoundError`; if the application can ask for another file or report a clear message, it can catch that type. The handler should respond to the failure, not merely suppress it. Keep the `try` block as small as practical so the handler is associated with the operation you intend to protect. If unrelated code is placed in the same block, a matching exception from that code may be mistaken for the file-opening failure."
              ],
              [
                "Use else and finally for different jobs",
                "The optional `else` block runs only when the `try` block completes without raising an exception. It is useful for success-path work that should not be part of the protected operations. The optional `finally` block runs whether the try block succeeds or fails, including when an exception is propagating. It is intended for cleanup that must happen regardless of outcome. Files are usually better managed with `with`, which already handles closing; `finally` remains useful for other cleanup obligations. The order is `try`, zero or more `except` clauses, optional `else`, then optional `finally`."
              ],
              [
                "Catch the narrowest useful exception",
                "Python has an exception class hierarchy. Many common operational errors inherit from `Exception`, including `ValueError`, `TypeError`, `FileNotFoundError` and `PermissionError`. Catching `Exception` catches a broad range of ordinary application errors, so it should be reserved for a deliberate boundary where the program can log, translate or report an unexpected failure without pretending it was a specific known condition. Avoid catching `BaseException`: it also includes control-flow exceptions such as `KeyboardInterrupt` and `SystemExit`, which normally should be allowed to work. Prefer the specific type that matches the recovery action."
              ],
              [
                "Multiple handlers and exception groups of types",
                "A single `try` block can have several `except` clauses. Python checks them in order and runs the first matching handler. Put more specific exception types before broader parent types; otherwise a broad handler can make a later specific handler unreachable. When different exception types need exactly the same response, one handler can accept a tuple such as `except (FileNotFoundError, PermissionError) as error:`. Do not group exceptions merely because they are convenient to list: group them only when the same recovery action is appropriate."
              ],
              [
                "Raise an exception when a function cannot honour its contract",
                "The `raise` statement signals that a function cannot continue under the supplied conditions. For example, a score parser can raise `ValueError` when a score is outside the allowed range. This makes the contract explicit: valid input produces a result; invalid input raises a meaningful failure. A function should not return a fabricated score such as zero just to avoid an exception, because that converts invalid data into a plausible-looking result. Validate close to the boundary where data enters, and raise an exception when the caller must decide how to respond."
              ],
              [
                "Translate an exception without losing its cause",
                "Sometimes a low-level exception is technically correct but lacks context useful to the caller. A parser may catch the `ValueError` from `float()` and raise a new `ValueError` that includes the record's line number. Use `raise NewError(...) from error` to preserve the original exception as the cause. This is called **exception chaining**. The traceback then shows both the domain-specific explanation and the original conversion failure. Use a bare `raise` inside an `except` block to re-raise the current exception unchanged; avoid `raise error`, which can alter traceback details."
              ],
              [
                "Validation, exceptions and application boundaries",
                "Validation checks whether input satisfies known rules: a field is present, a score is numeric, or a status belongs to an allowed set. A validation function can return a structured result when invalid input is an expected business outcome, or raise an exception when the function's contract cannot be fulfilled. The application boundary is the outer part of a program that interacts with users, files, APIs or a command line. It is often the right place to turn expected failures into clear messages or exit statuses. Lower-level functions should usually report problems with precise exceptions rather than printing user-facing messages or deciding how the entire application should terminate."
              ],
              [
                "Defensive programming without hiding defects",
                "**Defensive programming** means making assumptions explicit, checking conditions at meaningful boundaries and choosing safe behaviour when external conditions are not as expected. It does not mean wrapping every line in `try/except`. Broad silent catches, empty handlers, fabricated defaults and repeated checks that do not prevent a race condition all make systems harder to trust. Catch an error only when you can recover, add useful context, or report it at an appropriate boundary. If an unexpected defect occurs, allow it to remain visible during development so it can be fixed rather than hidden."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 8 OUTCOME",
                "text": "Design clear failure paths: catch expected exceptions narrowly, raise meaningful errors when contracts are violated, and keep unexpected defects visible."
              },
              {
                "type": "heading",
                "text": "The normal path and the failure path"
              },
              {
                "type": "code",
                "filename": "data/records.txt",
                "language": "text",
                "caption": "Sample input for the guided application",
                "code": "C101,ready,0.94\nC102,review,0.78\nC103,ready,0.91\nC104,review,0.72",
                "explain": "Each non-empty line contains an identifier, a status and a score between 0 and 1. The parser validates all three fields before the report is written."
              },
              {
                "type": "diagram",
                "steps": [
                  "A function attempts an operation",
                  "Operation succeeds → continue with a result",
                  "Operation fails → Python raises an exception",
                  "Python searches outward for a matching handler",
                  "Handler responds, or an unhandled traceback is shown"
                ]
              },
              {
                "type": "code",
                "filename": "convert_score.py",
                "language": "python",
                "caption": "A conversion can succeed or raise ValueError",
                "code": "score_text = \"0.91\"\nscore = float(score_text)\nprint(score)\n\ninvalid_text = \"unknown\"\nscore = float(invalid_text)  # raises ValueError\nprint(\"This line is not reached\")",
                "explain": "The first conversion returns a float. The second cannot interpret the text as a number, so Python raises ValueError and stops the current sequence before the final print."
              },
              {
                "type": "code",
                "filename": "read_input.py",
                "language": "python",
                "caption": "Handle the expected missing-file case",
                "code": "from pathlib import Path\n\ninput_path = Path(\"data\") / \"records.txt\"\n\ntry:\n    text = input_path.read_text(encoding=\"utf-8\")\nexcept FileNotFoundError:\n    print(f\"Input file was not found: {input_path}\")\nelse:\n    print(f\"Loaded {len(text)} characters\")",
                "explain": "Only the file read is protected. If it succeeds, the else block runs. A different error, such as PermissionError, is not silently treated as a missing file."
              },
              {
                "type": "table",
                "headers": [
                  "Clause",
                  "When it runs",
                  "Typical responsibility"
                ],
                "rows": [
                  [
                    "try",
                    "Always entered first",
                    "Perform the operation that may fail"
                  ],
                  [
                    "except",
                    "When a matching exception is raised",
                    "Recover, translate or report the failure"
                  ],
                  [
                    "else",
                    "Only if try completes without an exception",
                    "Continue the success path"
                  ],
                  [
                    "finally",
                    "When leaving the construct, success or failure",
                    "Perform cleanup that must always happen"
                  ]
                ]
              },
              {
                "type": "code",
                "filename": "try_else_finally.py",
                "language": "python",
                "caption": "See the order of the four clauses",
                "code": "def inspect_score(text):\n    try:\n        score = float(text)\n    except ValueError:\n        print(\"The score is not numeric\")\n    else:\n        print(\"Valid score:\", score)\n    finally:\n        print(\"Score inspection finished\")\n\n\ninspect_score(\"0.88\")\ninspect_score(\"unknown\")",
                "explain": "The else block runs only for the valid conversion. The finally block runs after both calls. In a real file workflow, use with for file cleanup rather than manually closing a file in finally."
              },
              {
                "type": "code",
                "filename": "specific_handlers.py",
                "language": "python",
                "caption": "Handle different failures with different responses",
                "code": "from pathlib import Path\n\npath = Path(\"data\") / \"records.txt\"\n\ntry:\n    content = path.read_text(encoding=\"utf-8\")\nexcept FileNotFoundError:\n    print(\"Create or select the input file.\")\nexcept PermissionError:\n    print(\"Choose a location you can read.\")\nelse:\n    print(f\"Read {len(content)} characters.\")",
                "explain": "The exception type determines the recovery message. The program does not claim that a permission problem means the file is missing."
              },
              {
                "type": "code",
                "filename": "raise_with_context.py",
                "language": "python",
                "caption": "Add a record number while preserving the original cause",
                "code": "def parse_score(text, line_number):\n    try:\n        return float(text)\n    except ValueError as error:\n        raise ValueError(\n            f\"Line {line_number}: score must be numeric\"\n        ) from error\n\n\nprint(parse_score(\"0.93\", 1))\nprint(parse_score(\"unknown\", 2))",
                "explain": "The new message explains which record failed. The from error clause preserves the original conversion exception as the cause, so a traceback retains both layers of context."
              },
              {
                "type": "note",
                "text": "A handler that only says pass discards the failure. Unless ignoring the condition is an explicit, safe part of the design, a silent handler makes debugging and operational reporting harder."
              },
              {
                "type": "note",
                "text": "Do not catch BaseException for ordinary application recovery. KeyboardInterrupt and SystemExit are control-flow signals that should normally remain effective."
              }
            ],
            "checkpoints": [
              {
                "prompt": "A file is missing. Which part of the program should decide whether to show a message, retry or stop?",
                "answer": "Usually the application boundary, because it knows the user's context and can choose an appropriate recovery action. The file-reading function should report the precise failure rather than print a message and decide the whole application's behaviour."
              },
              {
                "prompt": "Why is catching Exception around an entire program risky?",
                "answer": "It can catch unrelated defects and make them look like ordinary input problems. A broad handler is justified only at a deliberate boundary with a meaningful logging or reporting policy."
              },
              {
                "prompt": "What is the difference between else and finally?",
                "answer": "else runs only if the try block succeeds. finally runs when the construct is exited, whether it succeeds or an exception is propagating."
              },
              {
                "prompt": "Why use raise ValueError(...) from error when parsing a record?",
                "answer": "It adds domain context such as a line number while preserving the original conversion error as the cause in the traceback."
              }
            ],
            "takeaways": [
              "An exception interrupts normal execution and propagates until a matching handler is found.",
              "Read a traceback from the final exception message back through the relevant call frames.",
              "Catch specific exception types when you know how to respond.",
              "Use else for the success path and finally for unconditional cleanup.",
              "Raise an exception when a function cannot fulfil its stated contract.",
              "Use exception chaining to add context without discarding the original cause.",
              "Handle user-facing recovery at the application boundary and keep unexpected defects visible."
            ]
          },
          "application": {
            "scenario": "A small batch-review tool reads text records, converts each score and writes a summary. Day 7 established safe paths and file access. Now harden the workflow so missing files, malformed records and invalid scores produce precise failures without hiding programming mistakes.",
            "setup": [
              "Use Python 3.10 or later and the standard library only.",
              "Create a folder named day_08_project with main.py and a data folder.",
              "Save the sample records exactly as shown in the teaching block. The program creates output/summary.txt when it succeeds."
            ],
            "steps": [
              [
                "Create the project structure",
                "Create day_08_project/data. Add records.txt with four comma-separated fields per record: identifier, status and score. The input format is intentionally simple and is not a general CSV format."
              ],
              [
                "Add the complete program",
                "Create main.py using the code panel. The program keeps parsing and report creation separate, adds line context to invalid values, and catches expected failures in main()."
              ],
              [
                "Run the valid case",
                "Open a terminal in day_08_project and run `python main.py`. Compare the report with the expected output."
              ],
              [
                "Test a missing file",
                "Temporarily rename data/records.txt and run again. Observe the clear missing-file message. Restore the filename before the next test."
              ],
              [
                "Test malformed data",
                "Change one score to `unknown`. The program should report the record line and must not write a success report."
              ],
              [
                "Test the success path again",
                "Restore the valid score and rerun. Confirm that the report is written and that the previous report is intentionally overwritten."
              ]
            ],
            "code": "from pathlib import Path\n\nPROJECT_DIR = Path(__file__).resolve().parent\nINPUT_PATH = PROJECT_DIR / \"data\" / \"records.txt\"\nOUTPUT_PATH = PROJECT_DIR / \"output\" / \"summary.txt\"\n\n\nclass RecordFormatError(ValueError):\n    \"\"\"Raised when an input record does not match the expected format.\"\"\"\n\n\ndef load_records(path):\n    records = []\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        for line_number, raw_line in enumerate(file, start=1):\n            line = raw_line.strip()\n            if not line:\n                continue\n            fields = [part.strip() for part in line.split(\",\")]\n            if len(fields) != 3 or not fields[0] or not fields[1]:\n                raise RecordFormatError(\n                    f\"Line {line_number}: expected identifier,status,score\"\n                )\n            try:\n                score = float(fields[2])\n            except ValueError as error:\n                raise RecordFormatError(\n                    f\"Line {line_number}: score must be numeric\"\n                ) from error\n            if not 0 <= score <= 1:\n                raise RecordFormatError(\n                    f\"Line {line_number}: score must be between 0 and 1\"\n                )\n            records.append({\n                \"record_id\": fields[0],\n                \"status\": fields[1],\n                \"score\": score,\n            })\n    return records\n\n\ndef build_report(records):\n    review_count = sum(record[\"status\"] == \"review\" for record in records)\n    average = (\n        sum(record[\"score\"] for record in records) / len(records)\n        if records else None\n    )\n    lines = [\n        \"Batch review summary\",\n        f\"Records processed: {len(records)}\",\n        f\"Review items: {review_count}\",\n        f\"Average score: {average:.2f}\" if average is not None\n        else \"Average score: unavailable\",\n    ]\n    return \"\\n\".join(lines) + \"\\n\"\n\n\ndef write_report(path, report_text):\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_text(report_text, encoding=\"utf-8\")\n\n\ndef main():\n    try:\n        records = load_records(INPUT_PATH)\n        report = build_report(records)\n        write_report(OUTPUT_PATH, report)\n    except FileNotFoundError:\n        print(f\"Input file not found: {INPUT_PATH}\")\n    except PermissionError:\n        print(\"Permission denied while accessing an input or output file.\")\n    except RecordFormatError as error:\n        print(f\"Invalid input: {error}\")\n    else:\n        print(f\"Report written to {OUTPUT_PATH}\")\n\n\nif __name__ == \"__main__\":\n    main()",
            "output": "Report written to <project>/output/summary.txt\n\nContents of summary.txt:\nBatch review summary\nRecords processed: 4\nReview items: 2\nAverage score: 0.84",
            "explanation": "load_records() owns file access and validation. It raises RecordFormatError, a specific ValueError subclass, when a record violates the format. A failed float conversion is translated with raise ... from error, preserving its cause. build_report() handles empty input without dividing by zero. write_report() deliberately overwrites the report. main() handles only the expected file and record failures; unexpected defects such as a misspelled function remain visible instead of being hidden by a broad except.",
            "codeWalkthrough": [
              [
                "RecordFormatError(ValueError)",
                "A custom exception gives record-format failures a meaningful name while remaining compatible with code that catches ValueError."
              ],
              [
                "enumerate(file, start=1)",
                "Processes the input one line at a time and provides a human-friendly line number."
              ],
              [
                "raise RecordFormatError(...)",
                "Stops processing when a record cannot satisfy the input contract. The error message identifies the line and the expected format."
              ],
              [
                "raise ... from error",
                "Adds the record-specific explanation while retaining the original conversion error as the cause."
              ],
              [
                "build_report(records)",
                "Calculates the report using Python data only. Empty input produces an unavailable average rather than a division-by-zero error."
              ],
              [
                "except FileNotFoundError / PermissionError / RecordFormatError",
                "Handles known failures separately because each has a different useful response."
              ],
              [
                "else",
                "Prints success only when loading, report generation and writing all complete without a handled exception."
              ],
              [
                "`if __name__ == \"__main__\":`",
                "Keeps the workflow from running when this module is imported."
              ]
            ],
            "commands": "python main.py",
            "troubleshooting": [
              [
                "The program reports a missing input file",
                "Check that data/records.txt exists and that its spelling and extension are exact. The path is anchored to main.py, not the terminal's current directory."
              ],
              [
                "A record format error appears",
                "Check the line number and ensure the row has exactly three comma-separated fields: identifier,status,score. Blank lines are ignored."
              ],
              [
                "The score is outside the allowed range",
                "This exercise defines scores from 0 through 1 inclusive. Correct the source value rather than clipping it silently."
              ],
              [
                "Permission denied appears",
                "Choose a project folder where the current account can read data and create or replace files in output."
              ],
              [
                "No success message appears",
                "The success message is in the try statement's else clause. It appears only after the report has been written successfully."
              ],
              [
                "An unexpected traceback still appears",
                "That is intentional for programming defects the program does not know how to recover from. Read the final exception type and message, then inspect the relevant traceback frame."
              ]
            ],
            "experiments": [
              "Remove the output folder before running. Confirm that write_report() recreates it.",
              "Make the input file empty. Confirm that the program writes a zero-record report and an unavailable average.",
              "Change a score to 1.2 and then to -0.1. Confirm that both are rejected.",
              "Introduce a programming typo in a function name in a temporary copy. Observe that it is not disguised as an input error."
            ],
            "fileName": "main.py",
            "projectFolder": "day_08_project",
            "projectTree": [
              "day_08_project/",
              "├── main.py",
              "├── data/",
              "│   └── records.txt",
              "└── output/",
              "    └── summary.txt  (created by the program)"
            ],
            "labTitle": "Harden a file-based batch review tool",
            "resultDescription": "A file-processing script that validates records, raises contextual errors and reports expected failures without swallowing programming defects.",
            "runCommand": "python main.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Handle a missing configuration file",
              "problem": "A small script reads settings.txt. If the file is missing, print a clear message and continue with an explicitly documented default setting. Other filesystem errors must remain visible.",
              "objective": "Use a specific exception handler for a known failure and keep the protected block narrow.",
              "requirements": [
                "Use Path.read_text(encoding=\"utf-8\").",
                "Catch FileNotFoundError only around the read operation.",
                "Assign the default value only in the missing-file case.",
                "Print the loaded or default setting after the read attempt."
              ],
              "expected": "When the file exists, its contents are used. When it is missing, the documented default is used. Permission and decoding errors are not mislabeled as missing-file cases.",
              "evaluation": [
                "The handler catches FileNotFoundError, not Exception.",
                "The fallback is explicit and documented.",
                "The read operation is the only protected statement."
              ],
              "hint": "Put the read_text() call in try. Assign the fallback in except FileNotFoundError, and use else only if you want to handle the successful read separately.",
              "solution": "from pathlib import Path\n\nsettings_path = Path(\"settings.txt\")\n\ntry:\n    settings = settings_path.read_text(encoding=\"utf-8\")\nexcept FileNotFoundError:\n    settings = \"mode=review\\n\"  # documented fallback\nelse:\n    print(\"Loaded settings file.\")\n\nprint(settings)",
              "explanation": "The missing-file condition is an expected case with an explicit fallback. Other exceptions are not swallowed, so the program does not silently treat permission or encoding problems as an absent file."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Validate a score and raise a meaningful error",
              "problem": "Write a function that converts a text score to a float and rejects values outside the inclusive range 0 to 1.",
              "objective": "Raise exceptions when a function cannot satisfy its input contract.",
              "requirements": [
                "Define parse_score(text).",
                "Convert text using float().",
                "Raise ValueError with a useful message for non-numeric input or values outside 0 to 1.",
                "Return the numeric score only when valid."
              ],
              "expected": "parse_score(\"0.75\") returns 0.75. parse_score(\"unknown\"), parse_score(\"1.4\") and parse_score(\"-0.2\") raise ValueError.",
              "evaluation": [
                "Valid values are returned as floats.",
                "Invalid numeric text is not converted to a fabricated default.",
                "Range validation occurs after conversion."
              ],
              "hint": "Convert first, then compare the numeric value with the allowed inclusive range. The built-in float() already raises ValueError for non-numeric text.",
              "solution": "def parse_score(text):\n    score = float(text)\n    if not 0 <= score <= 1:\n        raise ValueError(\"score must be between 0 and 1\")\n    return score\n\n\nprint(parse_score(\"0.75\"))",
              "explanation": "The conversion raises ValueError for non-numeric text. The explicit range check raises the same exception type for a numeric value that violates the function's contract."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Preserve the cause while adding a line number",
              "problem": "A file contains one score per line. Build a parser that reports which line contains invalid numeric text while preserving the original conversion error.",
              "objective": "Use exception chaining to add domain context without discarding diagnostic information.",
              "requirements": [
                "Iterate through the file with enumerate(..., start=1).",
                "Skip blank lines.",
                "Convert each non-empty line with float().",
                "Catch the conversion's ValueError and raise a new ValueError containing the line number using from error.",
                "Return a list of valid floats."
              ],
              "expected": "For lines 0.8, unknown, 0.9, the error identifies line 2 and the traceback retains the original conversion error as its cause.",
              "evaluation": [
                "Line numbering starts at 1.",
                "The parser does not silently skip invalid numeric input.",
                "The new exception is chained with from error."
              ],
              "hint": "Wrap only float(raw_line) in try/except. Inside the handler, raise ValueError(f\"Line {line_number}: invalid score\") from error.",
              "solution": "def read_scores(file):\n    scores = []\n    for line_number, raw_line in enumerate(file, start=1):\n        text = raw_line.strip()\n        if not text:\n            continue\n        try:\n            score = float(text)\n        except ValueError as error:\n            raise ValueError(f\"Line {line_number}: invalid score\") from error\n        scores.append(score)\n    return scores",
              "explanation": "The parser knows the record location, while float() knows only that the text is not numeric. Chaining preserves both pieces of information for debugging."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Design a clear failure policy for a batch processor",
              "problem": "Design a small processor that reads a file, validates each line as identifier,score, and writes a summary. Decide which failures should be exceptions, which should be handled at the application boundary, and which conditions should be ordinary results.",
              "objective": "Combine narrow exception handling, validation, exception translation and explicit application-level recovery.",
              "requirements": [
                "Use a function to load and validate records.",
                "Raise a specific ValueError subclass for malformed records and include line numbers.",
                "Catch FileNotFoundError and the custom validation exception separately in main().",
                "Do not catch Exception around the whole program.",
                "For an empty file, produce a valid report with zero records and an unavailable average.",
                "Write the report only after all records have been validated."
              ],
              "expected": "Valid input creates a report. Missing input and malformed records produce different actionable messages and no success message. Empty input creates a zero-record report.",
              "evaluation": [
                "The function boundaries reflect separate responsibilities.",
                "Malformed data is rejected with a line number.",
                "Expected errors have distinct handlers.",
                "No partial success report is written for invalid input.",
                "Unexpected programming defects remain visible."
              ],
              "hint": "First define the record contract. Then implement load_records(), build_report(), write_report() and main(). Keep the file and parsing errors in load_records; let main decide how to report expected failures.",
              "solution": "from pathlib import Path\n\n\nclass RecordError(ValueError):\n    pass\n\n\ndef load_records(path):\n    records = []\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        for line_number, raw_line in enumerate(file, start=1):\n            line = raw_line.strip()\n            if not line:\n                continue\n            fields = [part.strip() for part in line.split(\",\")]\n            if len(fields) != 2 or not fields[0]:\n                raise RecordError(f\"Line {line_number}: expected identifier,score\")\n            try:\n                score = float(fields[1])\n            except ValueError as error:\n                raise RecordError(f\"Line {line_number}: invalid score\") from error\n            records.append((fields[0], score))\n    return records\n\n\ndef build_report(records):\n    average = sum(score for _, score in records) / len(records) if records else None\n    average_text = f\"{average:.2f}\" if average is not None else \"unavailable\"\n    return f\"Records: {len(records)}\\nAverage: {average_text}\\n\"\n\n\ndef write_report(path, text):\n    path.parent.mkdir(parents=True, exist_ok=True)\n    path.write_text(text, encoding=\"utf-8\")\n\n\ndef main():\n    input_path = Path(\"data\") / \"records.txt\"\n    output_path = Path(\"output\") / \"summary.txt\"\n    try:\n        records = load_records(input_path)\n        report = build_report(records)\n        write_report(output_path, report)\n    except FileNotFoundError:\n        print(f\"Input file not found: {input_path}\")\n    except RecordError as error:\n        print(f\"Invalid input: {error}\")\n    else:\n        print(\"Report written.\")\n\n\nif __name__ == \"__main__\":\n    main()",
              "explanation": "The parser reports malformed records with a domain-specific exception. The application boundary distinguishes missing files from invalid content. The report is written only after validation succeeds, and empty input is a valid zero-record case. No broad handler conceals unrelated defects."
            }
          ],
          "quiz": [
            {
              "q": "What happens when Python raises an exception and no matching handler exists?",
              "options": [
                "Python silently converts it to None",
                "The current function restarts automatically",
                "The execution path terminates and Python displays a traceback",
                "The exception is always written to a log file"
              ],
              "answer": 2,
              "why": "An unhandled exception terminates the current execution path and produces a traceback. Python does not automatically retry, convert the error to None or create a log file."
            },
            {
              "q": "Which part of a traceback is usually the best starting point when identifying the failure?",
              "options": [
                "The final exception type and message",
                "The first line of the source file",
                "The name of the operating system",
                "The oldest function call only"
              ],
              "answer": 0,
              "why": "The final line identifies the exception type and message. The relevant frame above it points to the operation that failed; earlier frames show how execution reached it."
            },
            {
              "q": "A file read should display a special message only when the file is missing. Which handler is the best fit?",
              "options": [
                "except BaseException:",
                "except Exception:",
                "except FileNotFoundError:",
                "except ValueError:"
              ],
              "answer": 2,
              "why": "FileNotFoundError expresses the precise condition that the application knows how to handle. Broad handlers can misclassify unrelated failures."
            },
            {
              "q": "When does the else block of a try statement run?",
              "options": [
                "Whenever an exception occurs",
                "Only when the try block completes without an exception",
                "Before the try block",
                "Only when finally is absent"
              ],
              "answer": 1,
              "why": "else is the success path. It runs only when the try suite completes without raising an exception."
            },
            {
              "q": "Which statement about finally is correct?",
              "options": [
                "It runs only after an exception",
                "It runs only when the try block succeeds",
                "It runs when the try construct is exited, whether successful or failing",
                "It catches every exception automatically"
              ],
              "answer": 2,
              "why": "finally is for actions that must happen as the construct is exited. It does not itself catch or suppress exceptions."
            },
            {
              "q": "Why is catching BaseException usually inappropriate for ordinary application recovery?",
              "options": [
                "It cannot catch ValueError",
                "It also catches control-flow signals such as KeyboardInterrupt and SystemExit",
                "It catches only filesystem errors",
                "It is a syntax error"
              ],
              "answer": 1,
              "why": "BaseException is above Exception in the hierarchy and includes control-flow exceptions that normally should remain effective. Catch specific application failures instead."
            },
            {
              "q": "What does `raise ValueError(\"Line 4: invalid score\") from error` achieve?",
              "options": [
                "It discards the original error completely",
                "It retries the conversion",
                "It adds a contextual exception while preserving the original as its cause",
                "It turns the error into a warning"
              ],
              "answer": 2,
              "why": "The from clause explicitly chains the original exception as the cause, preserving diagnostic information while adding useful record context."
            },
            {
              "q": "A function receives invalid data and cannot fulfil its documented contract. What is generally preferable?",
              "options": [
                "Return a fabricated value that looks valid",
                "Print a message and return None without documenting it",
                "Raise a meaningful exception for the caller to handle",
                "Catch every possible exception and ignore it"
              ],
              "answer": 2,
              "why": "A meaningful exception makes the failed contract explicit and lets the caller choose an appropriate response. Fabricated values and silent handlers conceal invalid state."
            },
            {
              "q": "Why should a file-processing application catch expected errors near its outer boundary?",
              "options": [
                "Only the outer boundary can read files",
                "The boundary can choose a user-facing response while lower-level functions report precise failures",
                "It makes all functions exception-free",
                "It prevents tracebacks from existing"
              ],
              "answer": 1,
              "why": "The application boundary has the context to report, retry or stop. Lower-level functions can remain reusable by raising precise exceptions rather than printing or terminating the whole program."
            }
          ],
          "competency": "Build a file-processing program that validates external data, raises contextual exceptions, handles expected failures at the application boundary and allows unexpected programming defects to remain visible."
        },
        {
          "day": 9,
          "title": "Data formats: JSON and CSV",
          "subtitle": "Exchange structured data with common application formats.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain why applications use standard formats to exchange and persist structured data.",
            "Distinguish JSON objects, arrays, strings, numbers, booleans and null from Python data types.",
            "Read and write JSON using the standard-library json module.",
            "Explain how JSON keys, values and nesting map to Python dictionaries and lists.",
            "Read and write CSV records using the csv module and correctly handle headers and quoting.",
            "Choose between JSON and CSV based on data shape, interoperability and downstream use.",
            "Validate parsed data before relying on its structure or values.",
            "Build a small file-based workflow that imports structured records and exports a summary in both formats."
          ],
          "prerequisites": [
            "Days 4 and 7: dictionaries, lists, strings, loops, pathlib and reading/writing text files.",
            "Day 8: exceptions, validation and handling expected file or data failures.",
            "Basic comfort with Python functions and running a script from PowerShell."
          ],
          "concept": {
            "intro": "Until now, most of the records in our examples have lived inside Python lists and dictionaries or in a simple text file with commas between fields. Real applications rarely keep all their data in one place. They exchange information with APIs, spreadsheets, databases, command-line tools and other services. Those systems need an agreed way to represent data so that one program can write it and another can interpret it. JSON and CSV are two common formats for that purpose. They solve related but different problems: JSON represents nested structured data, while CSV represents rows and columns.",
            "sections": [
              [
                "Why data formats matter",
                "A data format is an agreed textual or binary representation of information. A Python dictionary exists as an in-memory object; another program written in JavaScript, Java or Go cannot directly receive that Python object. It needs a representation both sides understand. **Serialization** converts an in-memory value into a format that can be stored or transmitted. **Deserialization** reads that representation and reconstructs a usable value. JSON and CSV are text formats, so they can be inspected with a text editor, transferred between systems and stored as files. A format is a contract: producers and consumers must agree on field names, types, missing values and structure."
              ],
              [
                "JSON represents structured values",
                "**JSON** stands for JavaScript Object Notation. Despite its name, it is language-independent and widely used by APIs and configuration files. A JSON object is a collection of key-value pairs enclosed in braces. A JSON array is an ordered sequence enclosed in square brackets. Values can be strings, numbers, booleans, null, objects or arrays. JSON strings use double quotes; object keys must also be strings. JSON does not support Python comments, tuples, sets, dates or arbitrary Python objects. A nested JSON object can represent a record with an address object or a list of tags, which is difficult to express cleanly in a flat table."
              ],
              [
                "JSON values and Python values",
                "The standard-library `json` module converts between compatible JSON values and Python values. A JSON object becomes a Python `dict`; a JSON array becomes a `list`; a JSON string becomes `str`; a JSON number becomes `int` or `float`; `true` and `false` become `True` and `False`; and `null` becomes `None`. The conversion is not a byte-for-byte copy of Python syntax. For example, Python dictionaries use `True`, while JSON uses `true`. Python's `None` is written as JSON `null`. These differences matter when you inspect files manually or build a parser."
              ],
              [
                "Serialize and deserialize JSON",
                "Use `json.dumps(value)` to create a JSON string and `json.loads(text)` to parse a JSON string. For files, use `json.dump(value, file)` and `json.load(file)`. The file functions work with an already-open text file; they do not create paths or directories for you. Use `encoding=\"utf-8\"` when opening text files. For readable output, `indent=2` adds indentation and `ensure_ascii=False` keeps non-ASCII characters readable. `sort_keys=True` can make output more stable for review, though it is not required by JSON. Use `dump` and `load` when the source or destination is a file; use `dumps` and `loads` when the value is already a string."
              ],
              [
                "JSON syntax errors and structural validation",
                "Valid JSON syntax does not guarantee valid application data. `json.loads()` can raise `json.JSONDecodeError` when the text is malformed, such as a missing comma, an unquoted key or a trailing comma. After parsing, the result may still be the wrong shape: a list when your code expects an object, a missing field, or a string where a number is required. Parsing checks syntax; validation checks your application's contract. Check types and required keys before accessing nested values. Avoid assuming that a successful parse means the data is trustworthy or complete."
              ],
              [
                "CSV represents rows and columns",
                "**CSV** means comma-separated values. It is a simple tabular format in which each record is represented by a row and fields are separated by a delimiter, commonly a comma. The first row often contains column names, called a header. CSV is a good fit for flat records with a consistent set of fields, such as identifier, status and score. It is less suitable for nested structures like a list of tags or an object containing address details. CSV cells are text when read; a value such as `0.91` must be converted to a float if calculations require a number. Do not assume that CSV automatically preserves Python types."
              ],
              [
                "Why use the csv module instead of split",
                "Do not parse CSV by calling `line.split(\",\")`. A field can contain a comma inside quotes, a quote can be escaped, and a field can span multiple lines. The `csv` module handles these rules. `csv.reader()` returns rows as lists of strings. `csv.DictReader()` uses the header to return each row as a dictionary, which makes field access more descriptive. When opening CSV files, use `newline=\"\"` so the module can manage newline handling consistently. Specify `encoding=\"utf-8\"` to make the text encoding explicit."
              ],
              [
                "Write CSV with a writer or DictWriter",
                "Use `csv.writer()` to write rows as sequences, or `csv.DictWriter()` when each record is a dictionary. With `DictWriter`, declare `fieldnames` to define the output column order, then call `writeheader()` and `writerow()` or `writerows()`. The writer handles quoting when a value contains a comma, quote or newline. This is safer than joining strings with commas yourself. CSV output is still a table: if each record contains a nested list or dictionary, decide on a separate representation or use JSON instead of silently flattening it."
              ],
              [
                "Choose JSON or CSV based on the data",
                "Choose JSON when the structure is nested, when field values have meaningful types, or when exchanging data with a web API. Choose CSV when records are flat and tabular, when people need to inspect or open the data in spreadsheet software, or when a downstream analysis tool expects rows and columns. Neither format is universally better. JSON can be more verbose and may need schema validation; CSV is compact and convenient but does not natively preserve types or nested relationships. The shape and consumers of the data should determine the format."
              ],
              [
                "Treat external data as untrusted input",
                "Files can be malformed, unexpectedly large, encoded differently or contain fields your application did not expect. Validate required columns, missing values, data types and allowed ranges before using records. Catch `JSONDecodeError` for malformed JSON and appropriate file exceptions at the application boundary. CSV parsing can also raise errors, and values can fail during conversion. Do not replace invalid scores with zero or silently discard malformed rows unless that behaviour is an explicit, documented policy. Preserve row or record context so a user can locate the problem."
              ],
              [
                "A reliable import-transform-export workflow",
                "A common engineering pattern is to load external data, validate its structure, transform it into a consistent internal representation, calculate or enrich the records, then export the result in a format suited to the next consumer. Keep these responsibilities separate. The loader handles format-specific parsing; validation checks the contract; transformation operates on ordinary Python data; and export code serializes the result. This separation makes it possible to change the input format without rewriting business calculations. It also gives each stage a clear place to report errors."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "DAY 9 OUTCOME",
                "text": "Read and write JSON and CSV deliberately, validate the data you receive, and choose a format that matches the structure and consumer."
              },
              {
                "type": "heading",
                "text": "The same record in Python, JSON and CSV"
              },
              {
                "type": "code",
                "filename": "one_record.json",
                "language": "json",
                "caption": "A JSON object can contain typed and nested values",
                "code": "{\n  \"record_id\": \"R101\",\n  \"status\": \"ready\",\n  \"score\": 0.94,\n  \"tags\": [\"reviewed\", \"priority\"],\n  \"metadata\": {\n    \"source\": \"batch_import\",\n    \"verified\": true\n  }\n}",
                "explain": "The record contains strings, a number, an array, a nested object and a Boolean. This structure maps naturally to a Python dictionary containing a list and another dictionary."
              },
              {
                "type": "code",
                "filename": "equivalent_python.py",
                "language": "python",
                "caption": "The Python in-memory representation",
                "code": "record = {\n    \"record_id\": \"R101\",\n    \"status\": \"ready\",\n    \"score\": 0.94,\n    \"tags\": [\"reviewed\", \"priority\"],\n    \"metadata\": {\n        \"source\": \"batch_import\",\n        \"verified\": True,\n    },\n}",
                "explain": "JSON true becomes Python True. The data is represented by ordinary Python dictionaries, lists, strings, numbers and booleans after parsing."
              },
              {
                "type": "table",
                "headers": [
                  "JSON value",
                  "Python value",
                  "Example"
                ],
                "rows": [
                  [
                    "object",
                    "dict",
                    "{\"status\": \"ready\"}"
                  ],
                  [
                    "array",
                    "list",
                    "[\"a\", \"b\"]"
                  ],
                  [
                    "string",
                    "str",
                    "\"ready\""
                  ],
                  [
                    "number",
                    "int or float",
                    "12 or 0.94"
                  ],
                  [
                    "true / false",
                    "bool",
                    "True / False"
                  ],
                  [
                    "null",
                    "None",
                    "None"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "JSON file operations"
              },
              {
                "type": "code",
                "filename": "json_round_trip.py",
                "language": "python",
                "caption": "Write a Python value to JSON and read it back",
                "code": "import json\nfrom pathlib import Path\n\npath = Path(\"record.json\")\nrecord = {\"record_id\": \"R101\", \"score\": 0.94, \"active\": True}\n\nwith path.open(\"w\", encoding=\"utf-8\") as file:\n    json.dump(record, file, indent=2)\n\nwith path.open(\"r\", encoding=\"utf-8\") as file:\n    loaded = json.load(file)\n\nprint(loaded[\"record_id\"])\nprint(type(loaded[\"score\"]).__name__)\nprint(loaded[\"active\"])",
                "explain": "dump() serializes a Python value directly into an open file. load() parses the file and returns Python values. The file is closed reliably by each with block."
              },
              {
                "type": "code",
                "filename": "json_error.py",
                "language": "python",
                "caption": "Malformed JSON is a parsing failure",
                "code": "import json\n\ntext = '{\"record_id\": \"R101\", \"score\": 0.94,}'\n\ntry:\n    record = json.loads(text)\nexcept json.JSONDecodeError as error:\n    print(f\"Invalid JSON at line {error.lineno}, column {error.colno}\")",
                "explain": "The trailing comma is not valid JSON. JSONDecodeError includes location information that helps identify the syntax problem."
              },
              {
                "type": "heading",
                "text": "CSV needs a real parser"
              },
              {
                "type": "code",
                "filename": "records.csv",
                "language": "csv",
                "caption": "A header and three flat records",
                "code": "record_id,status,score,note\nR101,ready,0.94,Reviewed\nR102,review,0.78,\"Needs second, independent check\"\nR103,ready,0.91,Reviewed",
                "explain": "The second row contains a comma inside a quoted field. A simple split(',') would incorrectly treat that comma as a new column."
              },
              {
                "type": "code",
                "filename": "read_csv.py",
                "language": "python",
                "caption": "Use DictReader for named fields",
                "code": "import csv\nfrom pathlib import Path\n\npath = Path(\"records.csv\")\n\nwith path.open(\"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n    for row in reader:\n        score = float(row[\"score\"])\n        print(row[\"record_id\"], row[\"status\"], score)",
                "explain": "DictReader uses the header row as dictionary keys. Values initially arrive as strings, so score is converted explicitly before numeric use."
              },
              {
                "type": "code",
                "filename": "write_csv.py",
                "language": "python",
                "caption": "Write dictionaries with a declared column order",
                "code": "import csv\nfrom pathlib import Path\n\nrows = [\n    {\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.94},\n    {\"record_id\": \"R102\", \"status\": \"review\", \"score\": 0.78},\n]\n\npath = Path(\"summary.csv\")\nwith path.open(\"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(\n        file, fieldnames=[\"record_id\", \"status\", \"score\"]\n    )\n    writer.writeheader()\n    writer.writerows(rows)",
                "explain": "DictWriter writes the header and maps each dictionary to the declared columns. It handles CSV quoting rather than requiring manual string joining."
              },
              {
                "type": "diagram",
                "steps": [
                  "External JSON or CSV file",
                  "Format-specific parser: json.load() or csv.DictReader()",
                  "Validate required keys, columns and value types",
                  "Convert to a consistent Python data model",
                  "Transform or calculate results",
                  "Serialize output as JSON or CSV"
                ]
              },
              {
                "type": "note",
                "text": "JSON parsing validates JSON syntax, not your business rules. A syntactically valid object can still be missing required keys or contain values outside the allowed range."
              },
              {
                "type": "note",
                "text": "CSV files are text tables, not typed databases. Convert values deliberately and define how blank cells, invalid numbers and missing columns should be handled."
              }
            ],
            "checkpoints": [
              {
                "prompt": "Why can another language consume JSON but not directly consume a Python dictionary object?",
                "answer": "JSON is a shared text representation with defined syntax and value types. A Python dictionary is a runtime object specific to Python; it must be serialized into a shared format before another program can interpret it."
              },
              {
                "prompt": "What Python type does a JSON array become after json.load()?",
                "answer": "A Python list. JSON objects become dictionaries."
              },
              {
                "prompt": "Why should CSV be read with csv.DictReader instead of line.split(',')?",
                "answer": "CSV supports quoted fields containing commas, quotes and newlines. DictReader applies CSV parsing rules and uses the header names as dictionary keys."
              },
              {
                "prompt": "Does successfully parsing JSON prove that the data is valid for your application?",
                "answer": "No. Parsing proves the text follows JSON syntax. The application must still validate required keys, expected types, allowed values and business rules."
              }
            ],
            "takeaways": [
              "Serialization converts in-memory data into a portable representation; deserialization reconstructs values from that representation.",
              "JSON represents nested objects and arrays and maps naturally to Python dictionaries and lists.",
              "Use json.dump/load for files and json.dumps/loads for strings.",
              "JSON syntax validity and application-level data validity are separate checks.",
              "Use the csv module because quoted CSV fields cannot be handled reliably with split(',').",
              "CSV values are read as strings; convert and validate them explicitly.",
              "Choose JSON for nested structured data and CSV for flat tabular records.",
              "Separate parsing, validation, transformation and export so format changes do not spread through application logic."
            ]
          },
          "application": {
            "scenario": "A small review pipeline receives the same batch of records in two common formats. It must read either JSON or CSV, validate each record, calculate a summary, then export the normalized records as JSON and the summary as CSV. The business calculation should not care which input format was used.",
            "setup": [
              "Use Python 3.10 or later. The json, csv and pathlib modules are part of the standard library; no installation is required.",
              "Create day_09_project with main.py and an input folder. Add the two sample files shown below.",
              "Run the program from the project folder with python main.py. It creates an output folder and two export files."
            ],
            "steps": [
              [
                "Create the project structure",
                "Create day_09_project/input. Add records.json and records.csv using the sample data blocks. Both files represent the same three records."
              ],
              [
                "Implement format-specific loaders",
                "Create load_json_records() and load_csv_records(). Each loader parses its own format and returns a list of dictionaries. Do not put score calculations in either loader."
              ],
              [
                "Validate and normalize records",
                "Use validate_records() to require record_id, status and score. Convert the score to a float and enforce the inclusive range from 0 to 1."
              ],
              [
                "Build the shared summary",
                "Pass normalized dictionaries to build_summary(). Count ready and review records and calculate the average score. The function does not know whether the source was JSON or CSV."
              ],
              [
                "Export the results",
                "Write normalized records to output/records.json and the summary rows to output/summary.csv. Use json.dump() and csv.DictWriter()."
              ],
              [
                "Run and compare",
                "Run python main.py. Then change the input selection to csv and rerun. Both input formats should produce the same summary values."
              ]
            ],
            "code": "import csv\nimport json\nfrom pathlib import Path\n\nPROJECT_DIR = Path(__file__).resolve().parent\nINPUT_DIR = PROJECT_DIR / \"input\"\nOUTPUT_DIR = PROJECT_DIR / \"output\"\n\n\nclass RecordDataError(ValueError):\n    \"\"\"Raised when a parsed record violates the batch data contract.\"\"\"\n\n\ndef load_json_records(path):\n    with path.open(\"r\", encoding=\"utf-8\") as file:\n        data = json.load(file)\n    if not isinstance(data, list):\n        raise RecordDataError(\"JSON root must be an array of records\")\n    return data\n\n\ndef load_csv_records(path):\n    with path.open(\"r\", encoding=\"utf-8\", newline=\"\") as file:\n        reader = csv.DictReader(file)\n        required = {\"record_id\", \"status\", \"score\"}\n        if reader.fieldnames is None or not required.issubset(reader.fieldnames):\n            raise RecordDataError(\"CSV header must include record_id, status and score\")\n        return list(reader)\n\n\ndef validate_records(records):\n    normalized = []\n    required = {\"record_id\", \"status\", \"score\"}\n\n    for row_number, record in enumerate(records, start=1):\n        if not isinstance(record, dict) or not required.issubset(record):\n            raise RecordDataError(f\"Record {row_number}: missing required fields\")\n        record_id = record[\"record_id\"]\n        status = record[\"status\"]\n        if not isinstance(record_id, str) or not record_id.strip():\n            raise RecordDataError(f\"Record {row_number}: record_id must be non-empty text\")\n        if status not in {\"ready\", \"review\"}:\n            raise RecordDataError(f\"Record {row_number}: status must be ready or review\")\n        try:\n            score = float(record[\"score\"])\n        except (TypeError, ValueError) as error:\n            raise RecordDataError(f\"Record {row_number}: score must be numeric\") from error\n        if not 0 <= score <= 1:\n            raise RecordDataError(f\"Record {row_number}: score must be between 0 and 1\")\n        normalized.append({\n            \"record_id\": record_id.strip(),\n            \"status\": status,\n            \"score\": score,\n        })\n    return normalized\n\n\ndef build_summary(records):\n    ready_count = sum(record[\"status\"] == \"ready\" for record in records)\n    review_count = sum(record[\"status\"] == \"review\" for record in records)\n    average = sum(record[\"score\"] for record in records) / len(records) if records else None\n    return {\n        \"total_records\": len(records),\n        \"ready_records\": ready_count,\n        \"review_records\": review_count,\n        \"average_score\": average,\n    }\n\n\ndef export_results(records, summary):\n    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)\n    with (OUTPUT_DIR / \"records.json\").open(\"w\", encoding=\"utf-8\") as file:\n        json.dump(records, file, indent=2)\n\n    summary_rows = [\n        {\"metric\": \"total_records\", \"value\": summary[\"total_records\"]},\n        {\"metric\": \"ready_records\", \"value\": summary[\"ready_records\"]},\n        {\"metric\": \"review_records\", \"value\": summary[\"review_records\"]},\n        {\"metric\": \"average_score\", \"value\": (\n            f\"{summary['average_score']:.2f}\"\n            if summary[\"average_score\"] is not None else \"unavailable\"\n        )},\n    ]\n    with (OUTPUT_DIR / \"summary.csv\").open(\"w\", encoding=\"utf-8\", newline=\"\") as file:\n        writer = csv.DictWriter(file, fieldnames=[\"metric\", \"value\"])\n        writer.writeheader()\n        writer.writerows(summary_rows)\n\n\ndef main():\n    input_format = \"json\"  # Change to \"csv\" to use the other loader.\n    input_path = INPUT_DIR / f\"records.{input_format}\"\n\n    try:\n        if input_format == \"json\":\n            raw_records = load_json_records(input_path)\n        elif input_format == \"csv\":\n            raw_records = load_csv_records(input_path)\n        else:\n            raise ValueError(\"input_format must be json or csv\")\n\n        records = validate_records(raw_records)\n        summary = build_summary(records)\n        export_results(records, summary)\n    except FileNotFoundError:\n        print(f\"Input file not found: {input_path}\")\n    except json.JSONDecodeError as error:\n        print(f\"Invalid JSON at line {error.lineno}, column {error.colno}\")\n    except (RecordDataError, csv.Error) as error:\n        print(f\"Invalid input data: {error}\")\n    else:\n        print(f\"Processed {summary['total_records']} records.\")\n        print(f\"Ready: {summary['ready_records']}; review: {summary['review_records']}\")\n        print(f\"Average score: {summary['average_score']:.2f}\" if summary[\"average_score\"] is not None else \"Average score: unavailable\")\n        print(f\"Exports written to: {OUTPUT_DIR}\")\n\n\nif __name__ == \"__main__\":\n    main()",
            "output": "Processed 3 records.\nReady: 2; review: 1\nAverage score: 0.88\nExports written to: <project>/output",
            "explanation": "The two loaders handle format-specific parsing and return the same internal shape. validate_records() checks keys, types, allowed status values and score range, then creates normalized dictionaries. build_summary() contains no JSON or CSV code; it operates only on Python data. export_results() serializes normalized records to JSON and summary metrics to CSV. main() selects the input format and handles expected file, syntax and data-contract failures at the application boundary.",
            "codeWalkthrough": [
              [
                "json.load(file)",
                "Reads JSON from an open text file and returns Python values. The root is checked because the rest of the pipeline expects a list of record objects."
              ],
              [
                "csv.DictReader(file)",
                "Uses the first CSV row as field names and returns each following row as a dictionary of strings."
              ],
              [
                "validate_records(records)",
                "Checks the shape and domain rules, converts score to float and returns a clean internal representation. This is the boundary between external data and application logic."
              ],
              [
                "raise RecordDataError(...) from error",
                "Adds a record number and domain context while preserving the original numeric conversion error."
              ],
              [
                "build_summary(records)",
                "Calculates counts and average without knowing whether the records came from JSON or CSV. This is the key separation between format handling and business logic."
              ],
              [
                "json.dump(records, file, indent=2)",
                "Writes normalized records as readable JSON. The output is valid JSON rather than Python's repr() string."
              ],
              [
                "csv.DictWriter(...)",
                "Defines the summary's tabular schema and writes a header plus metric rows. newline=\"\" is used when opening the CSV file."
              ],
              [
                "except JSONDecodeError and RecordDataError",
                "Handles malformed JSON separately from data-contract violations. Unexpected programming errors are not swallowed."
              ]
            ],
            "commands": "python main.py",
            "troubleshooting": [
              [
                "JSONDecodeError appears",
                "Open input/records.json and check double quotes, commas, braces and brackets. JSON does not allow trailing commas or Python-style True and None."
              ],
              [
                "The JSON root must be an array",
                "Wrap the record objects in square brackets. The loader expects a list of records, not a single object."
              ],
              [
                "CSV header validation fails",
                "Check exact column names: record_id, status and score. Extra columns are acceptable, but required names must be present."
              ],
              [
                "A score must be numeric",
                "CSV values are strings. Check the score cell and ensure it can be converted with float()."
              ],
              [
                "A score is outside the allowed range",
                "The lab contract accepts scores from 0 through 1 inclusive. Correct the source value instead of clipping it."
              ],
              [
                "The output directory is missing",
                "export_results() creates output with parents=True before writing files."
              ],
              [
                "The JSON and CSV results differ",
                "Confirm both input files contain the same records and that the input_format variable selects the intended file."
              ]
            ],
            "experiments": [
              "Change input_format from json to csv and compare the summary values.",
              "Add a CSV note field containing a comma inside quotes. Confirm DictReader reads it as one field even though the loader does not use that optional column.",
              "Remove a required JSON key and observe the validation error.",
              "Set a score to 1.2 and then to unknown in each format. Compare the resulting messages.",
              "Make the input file an empty list or header-only CSV. Confirm the summary reports zero records and an unavailable average."
            ],
            "fileName": "main.py",
            "projectFolder": "day_09_project",
            "projectTree": [
              "day_09_project/",
              "├── main.py",
              "├── input/",
              "│   ├── records.json",
              "│   └── records.csv",
              "└── output/",
              "    ├── records.json  (created by the program)",
              "    └── summary.csv   (created by the program)"
            ],
            "labTitle": "Import and export a batch in JSON and CSV",
            "resultDescription": "A format-independent processing pipeline that loads JSON or CSV, validates and normalizes records, calculates a summary, and exports JSON plus CSV.",
            "runCommand": "python main.py"
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Round-trip a JSON configuration",
              "problem": "Create a Python dictionary containing an application name, a retry count and an enabled flag. Save it to settings.json and read it back.",
              "objective": "Use json.dump() and json.load() with UTF-8 file handling.",
              "requirements": [
                "Import json and Path.",
                "Write the dictionary using json.dump(..., indent=2).",
                "Read the file using json.load().",
                "Print the name, retry count and enabled flag from the loaded dictionary."
              ],
              "expected": "The saved file contains valid, readable JSON. The loaded values have Python types str, int and bool.",
              "evaluation": [
                "The standard json module is used.",
                "The file is opened with encoding=\"utf-8\" and a context manager.",
                "The program reads the parsed dictionary rather than manually parsing text."
              ],
              "hint": "Use one with block in write mode and another in read mode. dump writes a Python value; load reconstructs it.",
              "solution": "import json\nfrom pathlib import Path\n\npath = Path(\"settings.json\")\nsettings = {\"app_name\": \"Review Desk\", \"retries\": 3, \"enabled\": True}\n\nwith path.open(\"w\", encoding=\"utf-8\") as file:\n    json.dump(settings, file, indent=2)\n\nwith path.open(\"r\", encoding=\"utf-8\") as file:\n    loaded = json.load(file)\n\nprint(loaded[\"app_name\"])\nprint(type(loaded[\"retries\"]).__name__)\nprint(loaded[\"enabled\"])",
              "explanation": "JSON serialization writes a portable representation. Parsing it returns a Python dictionary, preserving compatible scalar types."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Read a CSV file with headers",
              "problem": "Read a CSV containing record_id,status,score and print the identifier and numeric score for every row. A quoted note field may contain commas.",
              "objective": "Use DictReader and convert text fields deliberately.",
              "requirements": [
                "Open with encoding=\"utf-8\" and newline=\"\".",
                "Use csv.DictReader().",
                "Convert score to float.",
                "Print each identifier and score."
              ],
              "expected": "Every row is read with its header names, and a comma inside a quoted optional field does not shift the columns.",
              "evaluation": [
                "The csv module is used instead of split(',').",
                "The score is converted before numeric use.",
                "The file is closed with a context manager."
              ],
              "hint": "Create the reader from the open file and loop over its dictionary rows. Access row[\"score\"] and convert it with float().",
              "solution": "import csv\nfrom pathlib import Path\n\npath = Path(\"records.csv\")\nwith path.open(\"r\", encoding=\"utf-8\", newline=\"\") as file:\n    for row in csv.DictReader(file):\n        print(row[\"record_id\"], float(row[\"score\"]))",
              "explanation": "DictReader handles quoted CSV fields and exposes each row by column name. Conversion is explicit because CSV cells are read as strings."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Validate an imported JSON structure",
              "problem": "A JSON file is expected to contain an array of records. Each record must have an identifier and a score between 0 and 1. Reject a non-array root, missing keys and invalid scores with a useful error.",
              "objective": "Separate JSON syntax parsing from application-level validation.",
              "requirements": [
                "Catch json.JSONDecodeError for malformed JSON.",
                "Check that the root value is a list.",
                "Check each record is a dictionary with record_id and score.",
                "Convert score to float and validate its range.",
                "Include the record position in validation errors."
              ],
              "expected": "Malformed JSON and structurally invalid but syntactically valid JSON produce distinguishable errors. Valid records are returned in normalized form.",
              "evaluation": [
                "Syntax and schema errors are not conflated.",
                "The root type is checked before iteration.",
                "Every record is validated before being used."
              ],
              "hint": "First call json.load(). Then check isinstance(data, list). Within the loop, validate each dictionary and convert its score in a narrow try/except.",
              "solution": "import json\nfrom pathlib import Path\n\n\ndef load_valid_records(path):\n    with Path(path).open(\"r\", encoding=\"utf-8\") as file:\n        data = json.load(file)\n    if not isinstance(data, list):\n        raise ValueError(\"root must be a list\")\n    result = []\n    for position, row in enumerate(data, start=1):\n        if not isinstance(row, dict) or not {\"record_id\", \"score\"}.issubset(row):\n            raise ValueError(f\"Record {position}: missing required fields\")\n        try:\n            score = float(row[\"score\"])\n        except (TypeError, ValueError) as error:\n            raise ValueError(f\"Record {position}: score must be numeric\") from error\n        if not 0 <= score <= 1:\n            raise ValueError(f\"Record {position}: score out of range\")\n        result.append({\"record_id\": str(row[\"record_id\"]), \"score\": score})\n    return result",
              "explanation": "JSON parsing validates syntax only. The function separately checks the root, each record's shape and the score contract, preserving context when conversion fails."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Build a format adapter for a shared processor",
              "problem": "Design a small application that accepts either JSON or CSV records, normalizes both into the same Python dictionary structure, calculates a summary and exports a JSON archive plus CSV metrics.",
              "objective": "Design format adapters around a stable internal data contract.",
              "requirements": [
                "Implement separate JSON and CSV loaders.",
                "Validate required fields and score range in a shared function.",
                "Keep summary calculations independent of input format.",
                "Export normalized records as JSON and summary metrics as CSV.",
                "Handle malformed JSON and expected file/data failures clearly.",
                "Do not use manual comma splitting."
              ],
              "expected": "Changing the selected input format does not change the summary calculation or export schema. Invalid input does not produce a success message.",
              "evaluation": [
                "Each loader returns the same internal record shape.",
                "Validation is shared rather than duplicated.",
                "Business calculations do not depend on JSON or CSV APIs.",
                "Writers use standard-library serialization.",
                "Expected failures are handled narrowly."
              ],
              "hint": "Start by defining the normalized record shape. Then write one loader per format, one validator, one summary function and one exporter. Keep main() responsible for choosing the loader and reporting expected failures.",
              "solution": "import csv\nimport json\nfrom pathlib import Path\n\n\ndef load_json(path):\n    with Path(path).open(encoding=\"utf-8\") as file:\n        data = json.load(file)\n    if not isinstance(data, list):\n        raise ValueError(\"JSON root must be an array\")\n    return data\n\n\ndef load_csv(path):\n    with Path(path).open(encoding=\"utf-8\", newline=\"\") as file:\n        reader = csv.DictReader(file)\n        if not {\"record_id\", \"score\"}.issubset(reader.fieldnames or []):\n            raise ValueError(\"CSV requires record_id and score columns\")\n        return list(reader)\n\n\ndef normalize(rows):\n    normalized = []\n    for number, row in enumerate(rows, start=1):\n        if not isinstance(row, dict) or not {\"record_id\", \"score\"}.issubset(row):\n            raise ValueError(f\"Record {number}: required fields are missing\")\n        try:\n            score = float(row[\"score\"])\n        except (TypeError, ValueError) as error:\n            raise ValueError(f\"Record {number}: invalid score\") from error\n        if not 0 <= score <= 1:\n            raise ValueError(f\"Record {number}: score out of range\")\n        normalized.append({\"record_id\": str(row[\"record_id\"]), \"score\": score})\n    return normalized\n\n\ndef main():\n    source = Path(\"records.json\")\n    try:\n        rows = load_json(source)\n        records = normalize(rows)\n    except (FileNotFoundError, json.JSONDecodeError, ValueError) as error:\n        print(f\"Cannot process input: {error}\")\n        return\n\n    average = sum(row[\"score\"] for row in records) / len(records) if records else None\n    result = {\"total\": len(records), \"average\": average}\n    Path(\"summary.json\").write_text(json.dumps(result, indent=2), encoding=\"utf-8\")\n    print(result)\n\n\nif __name__ == \"__main__\":\n    main()",
              "explanation": "The JSON and CSV loaders are adapters: they translate external representations into Python data. The normalizer defines a shared contract, so calculations and exports do not need to know the source format. A complete implementation should add the CSV selection and CSV summary writer using the same pattern."
            }
          ],
          "quiz": [
            {
              "q": "What is serialization?",
              "options": [
                "Sorting a Python list",
                "Converting an in-memory value into a representation that can be stored or transmitted",
                "Checking whether a file exists",
                "Encrypting a password"
              ],
              "answer": 1,
              "why": "Serialization converts data into a defined representation such as JSON. It does not necessarily sort or encrypt the data."
            },
            {
              "q": "What Python type does a JSON object normally become after json.load()?",
              "options": [
                "tuple",
                "set",
                "dict",
                "bytes"
              ],
              "answer": 2,
              "why": "JSON objects are key-value collections and map to Python dictionaries. JSON arrays map to lists."
            },
            {
              "q": "Which JSON value represents Python None?",
              "options": [
                "None",
                "null",
                "nil",
                "false"
              ],
              "answer": 1,
              "why": "JSON uses null. Python's JSON parser converts it to None."
            },
            {
              "q": "When should json.loads() be used instead of json.load()?",
              "options": [
                "When parsing JSON text already held in a string",
                "When writing directly to a file",
                "When reading CSV rows",
                "When validating a dictionary"
              ],
              "answer": 0,
              "why": "loads() parses a string. load() reads JSON from an open file-like object."
            },
            {
              "q": "Why is a successful JSON parse not enough to trust an input record?",
              "options": [
                "JSON cannot contain strings",
                "Parsing checks syntax but not the application's required keys, types or business rules",
                "json.load() always changes numbers to strings",
                "JSON files cannot represent arrays"
              ],
              "answer": 1,
              "why": "A syntactically valid object may still be missing required fields or contain values outside the application's contract. Validate after parsing."
            },
            {
              "q": "Why is line.split(',') an unreliable CSV parser?",
              "options": [
                "It cannot read any text",
                "It changes every number to an integer",
                "Quoted fields can contain commas, quotes or newlines",
                "It requires a database"
              ],
              "answer": 2,
              "why": "CSV has quoting and escaping rules. The csv module handles those rules; splitting on commas does not."
            },
            {
              "q": "What does csv.DictReader use as dictionary keys by default?",
              "options": [
                "The first row's field names",
                "The row numbers",
                "The file name",
                "The Python variable names"
              ],
              "answer": 0,
              "why": "DictReader treats the first row as the header and uses its field names as keys for subsequent rows."
            },
            {
              "q": "Why is newline=\"\" recommended when opening a CSV file for csv module operations?",
              "options": [
                "It disables UTF-8",
                "It lets the csv module handle newline translation consistently",
                "It removes blank cells",
                "It converts all rows to dictionaries"
              ],
              "answer": 1,
              "why": "The csv module performs its own newline handling. Opening with newline=\"\" avoids platform-specific newline translation problems."
            },
            {
              "q": "A dataset contains nested metadata and lists of tags. Which format is generally the more natural fit?",
              "options": [
                "CSV, because it requires every value to be flat",
                "JSON, because objects and arrays can be nested",
                "Plain text with manual comma splitting",
                "A Python repr() string"
              ],
              "answer": 1,
              "why": "JSON directly represents nested objects and arrays. CSV is designed around flat rows and columns."
            }
          ],
          "competency": "Build a format-aware import/export workflow that parses JSON and CSV, validates external records into a shared Python data model, performs format-independent processing and exports reliable results."
        },
        {
          "day": 10,
          "title": "Testing fundamentals with pytest",
          "subtitle": "Turn assumptions into repeatable checks for normal cases, edge cases and failures.",
          "duration": "2–3 hours",
          "level": "Beginner",
          "objectives": [
            "Explain why automated tests reduce risk and how a test differs from manually running a program.",
            "Write clear pytest tests using test discovery, assert statements and useful failure messages.",
            "Test functions that return values, raise exceptions and read files without depending on real project data.",
            "Use fixtures, tmp_path and parametrization to test multiple cases efficiently.",
            "Interpret test failures and organise a small test suite that can be rerun after code changes."
          ],
          "prerequisites": [
            "Days 1–9: Python values, conditions, functions, modules, file paths, exceptions, JSON and CSV.",
            "A working Python 3 installation and VS Code terminal.",
            "Comfort using PowerShell commands to move into a project folder and run Python."
          ],
          "concept": {
            "intro": "In Day 9, you built a pipeline that reads JSON or CSV, validates records, calculates a summary and exports results. You could run it and inspect one output. But a successful run answers only one question: did this particular input produce an output that looked right? It does not tell you whether an empty file, a missing field, an invalid score or a future code change will break the program. Testing gives you a repeatable way to check those behaviours. In this lesson, you will learn to write small, focused tests with pytest, run them from the terminal and use failures as evidence while improving the code.",
            "sections": [
              [
                "Why running a program once is not enough",
                "A program can work for one input and fail for another. A batch processor might correctly handle three valid records but crash when the input list is empty. A score conversion might work for `0.82` but fail for `\"unknown\"`. Manual checking is useful while exploring, but it is easy to forget a case or repeat a check inconsistently. An **automated test** is code that exercises another piece of code and checks whether the observed behaviour matches an expectation. Once written, the same check can be run after every change."
              ],
              [
                "What a test actually does",
                "A test arranges an input, performs an action and checks a result. This is often called **Arrange–Act–Assert**. Arrange means prepare the values or temporary file. Act means call the function being tested. Assert means state what must be true. For example, arrange a list of two records, call `build_summary(records)`, and assert that the returned total is two. If the assertion is false, the test fails and pytest reports the location and values involved. A test is not a second implementation of the function; it is an independent statement of expected behaviour."
              ],
              [
                "A useful boundary: test one responsibility at a time",
                "A **unit test** checks a small unit such as a function, usually without depending on a real network, database or unrelated files. A broader integration test checks whether multiple parts work together. A manual end-to-end check runs the application as a user would. These scopes answer different questions. In this lesson, focus on unit tests for validation and summary functions, plus file tests using temporary files. Later lessons will connect testing to APIs and deployed AI systems. Small tests are usually faster to diagnose because fewer components can be responsible for a failure."
              ],
              [
                "Assertions: expressing the contract",
                "Python's `assert` statement checks a condition. `assert total == 2` passes when the condition is true and raises an `AssertionError` when it is false. In pytest tests, assertions are automatically inspected so the failure report can show the values being compared. Prefer direct, readable assertions such as `assert summary[\"ready\"] == 1` over manually printing values and deciding by eye. Assertions should describe externally meaningful behaviour, not the exact internal steps used to produce it."
              ],
              [
                "Discovering and naming tests",
                "pytest searches for files commonly named `test_*.py` or `*_test.py`, then looks for functions whose names start with `test_`. A file named `tests/test_records.py` and a function named `test_summary_counts_ready_records` follow that convention. The naming rules let pytest discover tests without a separate list. Keep tests in a `tests` folder so they are distinct from application modules. A test name should describe the behaviour and condition, not merely repeat the function name."
              ],
              [
                "Installing pytest in a project environment",
                "`pytest` is an external development dependency; it is not part of Python's standard library. A **virtual environment** gives a project its own interpreter environment and installed packages. From the project folder on Windows, create it with `py -m venv .venv`, activate it in PowerShell with `.\\.venv\\Scripts\\Activate.ps1`, and install pytest using `python -m pip install pytest`. Then run `python -m pytest`. Using `python -m` makes it explicit that pytest is launched through the currently selected Python interpreter. If activation is blocked by a machine policy, you can run `.\\.venv\\Scripts\\python.exe -m pytest` without activating the environment."
              ],
              [
                "Fixtures: preparing reusable test resources",
                "A **fixture** is a function pytest runs to provide a test with a resource or prepared value. Fixtures help tests share setup without hiding the behaviour being checked. pytest provides the `tmp_path` fixture: each test receives its own temporary directory as a `pathlib.Path`. A test can write a small JSON or CSV file there, call the real loader and inspect the result. pytest manages the temporary directory lifecycle. This avoids changing the learner's real input files and prevents tests from depending on a particular folder on the computer."
              ],
              [
                "Testing exceptions and invalid input",
                "A good test suite checks expected failures as well as successful results. `pytest.raises(ValueError)` says that a block is expected to raise `ValueError`. The test fails if the exception is not raised, and it also fails if an unrelated exception type escapes. You can inspect the exception text when the message is part of the function's useful contract. Test invalid input at the boundary where it is rejected: malformed JSON belongs in a loader test, while an out-of-range score belongs in a validation test. This makes the source of a failure easier to identify."
              ],
              [
                "Parametrization: one behaviour, many cases",
                "Sometimes several inputs should follow the same rule. **Parametrization** lets one test function run with multiple sets of input and expected result. With `@pytest.mark.parametrize`, a score test can check `0`, `0.5` and `1` as valid boundary values, and another test can check negative and greater-than-one values as invalid. Each case is reported separately. This reduces copy-paste while keeping the test cases visible. Do not combine unrelated behaviours into one large parametrized test just to reduce the number of functions."
              ],
              [
                "Isolation, determinism and test data",
                "A **deterministic test** gives the same result when run repeatedly under the same conditions. Avoid dependence on the current time, random network responses, personal folders or files left by an earlier run. Use fixed sample values and temporary directories. A test should not rely on another test having run first; pytest does not promise that tests should share mutable state. If one test changes a global list and another test expects its original contents, the suite becomes order-dependent and unreliable. Prefer passing data into functions and returning results rather than relying on hidden global state."
              ],
              [
                "Reading failures as diagnostic evidence",
                "A failed test is not proof that pytest is broken. Read the test name, the assertion line, the expected value and the actual value. A failure such as `assert 0.7 == 0.8` tells you the mismatch; a traceback above it shows how execution reached the assertion. Distinguish a **test failure** (the code ran but an expectation was not met) from a **collection or import error** (pytest could not load the test module) and from an unexpected exception during execution. Fix the underlying cause, then rerun the smallest relevant test before running the full suite."
              ],
              [
                "What tests can and cannot prove",
                "Tests provide evidence about the cases you wrote. Passing tests do not prove that a program has no bugs, that every possible input is safe or that the requirements themselves are correct. **Code coverage** measures which code was executed by tests; high coverage does not guarantee meaningful assertions. A test that calls every line but never checks a useful result can have coverage without much protection. Start with important behaviour, boundaries and failure cases. Add tests when a bug is found so that the same regression is less likely to return."
              ],
              [
                "Where tests fit in an engineering workflow",
                "A practical cycle is: change code, run focused tests, interpret failures, fix the implementation or the test expectation, run the complete suite and record the change with Git. In later phases, the same command can run automatically in continuous integration before code is merged or deployed. For AI applications, tests can protect deterministic parts such as input validation, file handling, prompt construction and output parsing. Model responses may be variable, so their evaluation needs additional techniques; ordinary unit tests remain essential for the surrounding software."
              ]
            ],
            "teaching": [
              {
                "type": "callout",
                "label": "THE DAY 10 PRINCIPLE",
                "text": "A test turns an expectation into a repeatable check. Good tests make important behaviour observable before a change reaches a user."
              },
              {
                "type": "heading",
                "text": "1. The Arrange–Act–Assert pattern"
              },
              {
                "type": "code",
                "filename": "test_summary.py",
                "language": "python",
                "caption": "A small test of a function's returned result",
                "code": "def build_summary(records):\n    return {\"total\": len(records)}\n\n\ndef test_summary_counts_records():\n    # Arrange\n    records = [{\"record_id\": \"R101\"}, {\"record_id\": \"R102\"}]\n\n    # Act\n    summary = build_summary(records)\n\n    # Assert\n    assert summary[\"total\"] == 2",
                "explain": "The test uses a fixed input, calls the function and checks the returned dictionary. The function and test are shown together only to make the pattern visible; in the guided project they will live in separate files."
              },
              {
                "type": "table",
                "headers": [
                  "Scope",
                  "What it checks",
                  "Typical dependency"
                ],
                "rows": [
                  [
                    "Unit",
                    "One function or small component",
                    "Usually none; inputs passed directly"
                  ],
                  [
                    "Integration",
                    "Several components working together",
                    "Temporary files, local services or adapters"
                  ],
                  [
                    "End-to-end",
                    "A complete user-visible workflow",
                    "Application environment and multiple components"
                  ]
                ]
              },
              {
                "type": "heading",
                "text": "2. The pytest discovery convention"
              },
              {
                "type": "code",
                "filename": "Project layout",
                "language": "text",
                "caption": "A small application with a dedicated test directory",
                "code": "day_10_project/\n├── record_tools.py\n└── tests/\n    └── test_record_tools.py",
                "explain": "The test file begins with `test_`, and its test functions also begin with `test_`. The application module is separate, so tests import the public functions rather than copy their implementation."
              },
              {
                "type": "heading",
                "text": "3. Install and run pytest on Windows"
              },
              {
                "type": "code",
                "filename": "PowerShell · from day_10_project",
                "language": "powershell",
                "caption": "Create an isolated environment and install the test runner",
                "code": "py -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1\npython -m pip install pytest\npython -m pytest -q",
                "explain": "Run these commands from the project root. The final command discovers tests in the `tests` folder and prints a concise result. If the `py` launcher is unavailable but `python` works, use `python -m venv .venv` for the first command."
              },
              {
                "type": "note",
                "label": "PowerShell activation alternative",
                "text": "If script activation is blocked by your machine's execution policy, do not change a system-wide security setting just for this exercise. Run the environment's interpreter directly: `.\\.venv\\Scripts\\python.exe -m pip install pytest` and `.\\.venv\\Scripts\\python.exe -m pytest -q`."
              },
              {
                "type": "heading",
                "text": "4. Assertions and failure reports"
              },
              {
                "type": "code",
                "filename": "A failing assertion",
                "language": "python",
                "caption": "The expected value and actual value are visible in the failure",
                "code": "expected_total = 4\nactual_total = 3\nassert actual_total == expected_total",
                "explain": "This intentionally fails with an AssertionError. pytest adds context to the report so you can locate the assertion and compare the two values. It is a teaching fragment, not part of the guided project."
              },
              {
                "type": "heading",
                "text": "5. Fixtures and temporary files"
              },
              {
                "type": "code",
                "filename": "tests/test_loader.py",
                "language": "python",
                "caption": "Use pytest's tmp_path fixture instead of a real project file",
                "code": "import json\n\ndef test_load_json_records(tmp_path):\n    path = tmp_path / \"records.json\"\n    path.write_text(json.dumps([{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.9}]), encoding=\"utf-8\")\n\n    records = load_json_records(path)\n\n    assert records[0][\"record_id\"] == \"R101\"",
                "explain": "pytest supplies a unique temporary directory for the test. The file is created there, passed to the real loader and isolated from the learner's actual project data."
              },
              {
                "type": "heading",
                "text": "6. Test expected exceptions"
              },
              {
                "type": "code",
                "filename": "tests/test_validation.py",
                "language": "python",
                "caption": "Assert that invalid input is rejected for the intended reason",
                "code": "import pytest\n\n\ndef test_rejects_score_above_one():\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 1.2}]\n\n    with pytest.raises(ValueError, match=\"between 0 and 1\"):\n        validate_records(records)",
                "explain": "The test passes only if the call raises ValueError with a message matching the requested text. If the function silently accepts the score, the test fails."
              },
              {
                "type": "heading",
                "text": "7. Run a focused test or the full suite"
              },
              {
                "type": "code",
                "filename": "PowerShell · test commands",
                "language": "powershell",
                "caption": "Narrow the feedback loop while debugging",
                "code": "python -m pytest -q\npython -m pytest -q tests/test_record_tools.py\npython -m pytest -q -k summary\npython -m pytest -v",
                "explain": "The first command runs the suite. The second selects one file. The `-k` option selects tests whose names match an expression. `-v` shows each test name and outcome."
              },
              {
                "type": "note",
                "label": "Do not hide failures",
                "text": "Avoid using `assert` in application code as a substitute for input validation. Python can disable ordinary assert statements when optimizations are enabled. Use explicit `if` checks and raise a suitable exception for application contracts; use assert in tests to verify behaviour."
              },
              {
                "type": "code",
                "filename": "tests/test_record_tools.py",
                "language": "python",
                "caption": "Complete pytest suite for the guided module",
                "code": "import json\n\nimport pytest\n\nfrom record_tools import build_summary, load_csv_records, load_json_records, validate_records\n\n\ndef test_validate_records_normalizes_values():\n    records = [{\"record_id\": \" R101 \", \"status\": \"ready\", \"score\": \"0.9\"}]\n    assert validate_records(records) == [\n        {\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.9}\n    ]\n\n\n@pytest.mark.parametrize(\"score\", [0, 0.5, 1])\ndef test_validate_records_accepts_score_boundaries(score):\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": score}]\n    assert validate_records(records)[0][\"score\"] == float(score)\n\n\n@pytest.mark.parametrize(\"score\", [-0.01, 1.01, \"unknown\"])\ndef test_validate_records_rejects_invalid_scores(score):\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": score}]\n    with pytest.raises(ValueError, match=\"score\"):\n        validate_records(records)\n\n\ndef test_build_summary_counts_records():\n    records = [\n        {\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.9},\n        {\"record_id\": \"R102\", \"status\": \"review\", \"score\": 0.7},\n    ]\n    assert build_summary(records) == {\n        \"total\": 2, \"ready\": 1, \"review\": 1, \"average_score\": 0.8\n    }\n\n\ndef test_build_summary_handles_empty_records():\n    assert build_summary([]) == {\n        \"total\": 0, \"ready\": 0, \"review\": 0, \"average_score\": None\n    }\n\n\ndef test_load_json_records_reads_valid_file(tmp_path):\n    path = tmp_path / \"records.json\"\n    path.write_text(\n        json.dumps([{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.9}]),\n        encoding=\"utf-8\",\n    )\n    assert load_json_records(path)[0][\"score\"] == 0.9\n\n\ndef test_load_json_records_rejects_malformed_json(tmp_path):\n    path = tmp_path / \"broken.json\"\n    path.write_text('[{\"record_id\": ', encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_json_records(path)\n\n\ndef test_load_csv_records_reads_valid_file(tmp_path):\n    path = tmp_path / \"records.csv\"\n    path.write_text(\n        \"record_id,status,score\\nR101,ready,0.9\\n\", encoding=\"utf-8\"\n    )\n    assert load_csv_records(path)[0][\"score\"] == 0.9\n\n\ndef test_load_csv_records_rejects_missing_header(tmp_path):\n    path = tmp_path / \"records.csv\"\n    path.write_text(\"record_id,status\\nR101,ready\\n\", encoding=\"utf-8\")\n    with pytest.raises(ValueError, match=\"requires\"):\n        load_csv_records(path)",
                "explain": "The tests cover normalization, all three accepted score boundaries, invalid values, summary counts, empty input, valid JSON and CSV files, malformed JSON and missing CSV headers. Parametrized cases are reported individually by pytest."
              }
            ],
            "checkpoints": [
              {
                "prompt": "A function works for one manually entered example. What does an automated test add?",
                "answer": "It records the expected behaviour as executable code so the same check can be repeated consistently after changes and across multiple cases."
              },
              {
                "prompt": "Why should a file-loader test use tmp_path instead of the real input folder?",
                "answer": "tmp_path provides an isolated temporary directory, so the test can create controlled files without overwriting project data or depending on a particular computer."
              },
              {
                "prompt": "What is the difference between a failed assertion and a test collection error?",
                "answer": "A failed assertion means the test ran but an expectation was false. A collection error means pytest could not load or discover the test module, often because of a syntax or import problem."
              },
              {
                "prompt": "Why is high code coverage not proof that the software is correct?",
                "answer": "Coverage reports execution, not whether the tests assert meaningful expected behaviour or whether the cases represent the requirements."
              }
            ],
            "takeaways": [
              "Tests are executable statements of expected behaviour, not merely scripts that print results.",
              "Arrange–Act–Assert keeps each test focused and readable.",
              "pytest discovers files and functions through conventional names.",
              "Use a project virtual environment for development dependencies such as pytest.",
              "Use tmp_path to test file handling without touching real project data.",
              "Use pytest.raises to verify expected exceptions.",
              "Use parametrization to check multiple inputs against one rule.",
              "A passing suite is useful evidence, not a mathematical proof of correctness."
            ]
          },
          "application": {
            "scenario": "You will create a small, testable record-processing module inspired by Day 9. The module accepts normalized record dictionaries, validates the record contract, calculates summary metrics and reads JSON/CSV files. You will then write pytest tests for normal values, boundaries, malformed input and file handling. The tests will use temporary files and will not depend on your Day 9 input/output folders.",
            "setup": [
              "Python 3.10 or newer; the examples use standard-library features available in this range.",
              "VS Code with its integrated PowerShell terminal.",
              "pytest installed in a project-local virtual environment; no runtime dependency is required by the module."
            ],
            "steps": [
              [
                "Create the project and test folders",
                "Create a folder named `day_10_project`. Open that folder in VS Code. Inside it, create `record_tools.py` and a folder named `tests`. Inside `tests`, create `test_record_tools.py`. Keep the terminal at the project root."
              ],
              [
                "Create the virtual environment and install pytest",
                "Run `py -m venv .venv`, activate it with `.\\.venv\\Scripts\\Activate.ps1`, then run `python -m pip install pytest`. If activation is blocked, use `.\\.venv\\Scripts\\python.exe -m pip install pytest` and prefix subsequent Python commands with `.\\.venv\\Scripts\\python.exe`."
              ],
              [
                "Implement the application module",
                "Add the complete `record_tools.py` code shown below. It defines a small contract: identifiers are non-empty strings, status is either `ready` or `review`, and score must be numeric and between 0 and 1 inclusive. JSON and CSV loaders return the same validated record structure."
              ],
              [
                "Write the tests",
                "Create `tests/test_record_tools.py` and add the complete test suite. Each test has one clear behaviour to check. `tmp_path` creates test files in a safe temporary location."
              ],
              [
                "Run the test suite",
                "From the project root, run `python -m pytest -q`. A successful run should report the number of passed tests. If it fails, read the first failure, compare expected and actual values, then rerun the relevant test."
              ],
              [
                "Change one behaviour and observe the suite",
                "Temporarily change the validation rule or summary calculation and rerun pytest. Observe which test fails. Restore the correct implementation, rerun the suite and confirm it passes."
              ]
            ],
            "code": "from __future__ import annotations\n\nimport csv\nimport json\nfrom pathlib import Path\nfrom typing import Any\n\n\nVALID_STATUSES = {\"ready\", \"review\"}\n\n\ndef validate_records(records: list[dict[str, Any]]) -> list[dict[str, Any]]:\n    \"\"\"Return records in a consistent shape or raise ValueError.\"\"\"\n    if not isinstance(records, list):\n        raise ValueError(\"records must be a list\")\n\n    normalized = []\n    for position, record in enumerate(records, start=1):\n        if not isinstance(record, dict):\n            raise ValueError(f\"record {position} must be an object\")\n\n        record_id = record.get(\"record_id\")\n        status = record.get(\"status\")\n        raw_score = record.get(\"score\")\n\n        if not isinstance(record_id, str) or not record_id.strip():\n            raise ValueError(f\"record {position}: record_id must be a non-empty string\")\n        if status not in VALID_STATUSES:\n            raise ValueError(f\"record {position}: status must be ready or review\")\n        try:\n            score = float(raw_score)\n        except (TypeError, ValueError) as error:\n            raise ValueError(f\"record {position}: score must be numeric\") from error\n        if not 0 <= score <= 1:\n            raise ValueError(f\"record {position}: score must be between 0 and 1\")\n\n        normalized.append({\"record_id\": record_id.strip(), \"status\": status, \"score\": score})\n\n    return normalized\n\n\ndef build_summary(records: list[dict[str, Any]]) -> dict[str, Any]:\n    \"\"\"Calculate summary metrics from already validated records.\"\"\"\n    total = len(records)\n    ready = sum(record[\"status\"] == \"ready\" for record in records)\n    review = sum(record[\"status\"] == \"review\" for record in records)\n    average = sum(record[\"score\"] for record in records) / total if total else None\n    return {\"total\": total, \"ready\": ready, \"review\": review, \"average_score\": average}\n\n\ndef load_json_records(path: str | Path) -> list[dict[str, Any]]:\n    \"\"\"Read JSON records and validate their application-level structure.\"\"\"\n    with Path(path).open(\"r\", encoding=\"utf-8\") as file:\n        raw_records = json.load(file)\n    return validate_records(raw_records)\n\n\ndef load_csv_records(path: str | Path) -> list[dict[str, Any]]:\n    \"\"\"Read CSV rows and validate their application-level structure.\"\"\"\n    with Path(path).open(\"r\", encoding=\"utf-8\", newline=\"\") as file:\n        reader = csv.DictReader(file)\n        required = {\"record_id\", \"status\", \"score\"}\n        if not required.issubset(reader.fieldnames or []):\n            raise ValueError(\"CSV requires record_id, status and score columns\")\n        raw_records = list(reader)\n    return validate_records(raw_records)\n",
            "output": "13 passed in 0.11s (the exact duration varies by machine).",
            "explanation": "The module is deliberately small and separates three responsibilities: validate the internal record contract, calculate format-independent metrics, and adapt JSON/CSV files into that contract. The test file checks each responsibility independently. The exact duration in pytest output varies by machine; the important result is that all tests are reported as passed.",
            "troubleshooting": [
              [
                "pytest is not recognized",
                "Run `python -m pytest` rather than `pytest`. Confirm that the project environment is active or use its full interpreter path."
              ],
              [
                "No tests ran",
                "Check that the file is named `test_record_tools.py`, that it is inside `tests`, and that each test function begins with `test_`."
              ],
              [
                "ModuleNotFoundError: record_tools",
                "Run pytest from the `day_10_project` root, not from inside the `tests` folder. Confirm `record_tools.py` sits beside the `tests` folder."
              ],
              [
                "PowerShell says scripts are disabled",
                "Use `.\\.venv\\Scripts\\python.exe -m pytest -q` directly. Do not weaken a machine-wide execution policy just to activate this environment."
              ],
              [
                "A JSON test raises JSONDecodeError",
                "That is expected for the malformed JSON test when wrapped in `pytest.raises`. If it happens in a valid-file test, inspect the JSON text written by that test."
              ],
              [
                "A CSV test reports missing columns",
                "Check the first line contains `record_id,status,score`. Header spelling and case are part of the file contract."
              ],
              [
                "The expected count differs",
                "Read the failing test's input and assertion. Confirm that the test is testing the intended rule, then inspect the function. Do not change a correct test merely to make a broken implementation pass."
              ]
            ],
            "experiments": [
              "Add a valid record with score 0 and another with score 1. Confirm both boundary values are accepted.",
              "Add a record with status `pending`. Write a test that expects a ValueError and explains the accepted statuses.",
              "Create a JSON file containing a dictionary instead of an array. Confirm the loader rejects the root type.",
              "Add a CSV note column whose quoted value contains a comma. Confirm DictReader still reads the required columns correctly.",
              "Temporarily change the average calculation to divide by total + 1. Run the tests and identify the assertion that detects the regression."
            ],
            "fileName": "record_tools.py",
            "projectFolder": "day_10_project",
            "projectTree": [
              "day_10_project/",
              "├── record_tools.py",
              "└── tests/",
              "    └── test_record_tools.py",
              "    (pytest creates its temporary test directories outside this project tree)"
            ],
            "labTitle": "Protect a record-processing module with pytest",
            "resultDescription": "A small JSON/CSV record module with a repeatable test suite covering valid records, boundaries, invalid values, summaries and file loading.",
            "runCommand": "python -m pytest -q",
            "codeWalkthrough": [
              [
                "VALID_STATUSES",
                "A set defines the two accepted status values in one place. Validation checks membership instead of repeating string comparisons."
              ],
              [
                "validate_records()",
                "Checks the outer list, each dictionary, required values and score range. It returns new dictionaries with a trimmed identifier and a numeric float score."
              ],
              [
                "raise ValueError(...) from error",
                "Adds record-position context while preserving the original conversion error as the cause."
              ],
              [
                "build_summary()",
                "Works only with validated Python dictionaries. It does not know whether records came from JSON, CSV or a test fixture."
              ],
              [
                "load_json_records()",
                "Uses json.load() to parse a file, then calls the shared validator. Syntax errors such as malformed JSON remain JSONDecodeError, a ValueError subclass."
              ],
              [
                "load_csv_records()",
                "Uses DictReader and newline=\"\". It checks required header names before sending rows through the same validator."
              ]
            ]
          },
          "exercises": [
            {
              "level": "01 · FOUNDATION",
              "title": "Test a score conversion helper",
              "problem": "Write a function named `parse_score(value)` that converts a numeric string to a float and rejects non-numeric input with ValueError. Write tests for one valid value and one invalid value.",
              "objective": "Write a focused pytest test using Arrange–Act–Assert and pytest.raises.",
              "requirements": [
                "Put the function in a Python module and tests in a `tests/test_*.py` file.",
                "Assert that `parse_score(\"0.75\")` returns the float `0.75`.",
                "Assert that `parse_score(\"unknown\")` raises ValueError.",
                "Run the test with `python -m pytest -q`."
              ],
              "expected": "Both tests pass. The invalid value is rejected rather than converted to a default score.",
              "evaluation": [
                "Test file and test function follow pytest discovery naming conventions.",
                "The valid test checks the returned numeric value.",
                "The invalid test checks the intended exception type."
              ],
              "hint": "Start with one test function for the valid conversion. For the invalid input, wrap the function call in `with pytest.raises(ValueError):`.",
              "solution": "# score_tools.py\ndef parse_score(value):\n    try:\n        return float(value)\n    except (TypeError, ValueError) as error:\n        raise ValueError(\"score must be numeric\") from error\n\n# tests/test_score_tools.py\nimport pytest\nfrom score_tools import parse_score\n\n\ndef test_parse_score_converts_numeric_text():\n    assert parse_score(\"0.75\") == 0.75\n\n\ndef test_parse_score_rejects_non_numeric_text():\n    with pytest.raises(ValueError, match=\"score must be numeric\"):\n        parse_score(\"unknown\")",
              "explanation": "The first test checks a normal result. The second checks the failure contract. A test suite should make both expected success and expected rejection explicit."
            },
            {
              "level": "02 · APPLICATION",
              "title": "Test a CSV loader with temporary files",
              "problem": "Write tests for a CSV loader that expects `record_id,status,score` columns. The loader should return numeric scores and reject a file with a missing required header.",
              "objective": "Use tmp_path to create isolated file inputs and test a file adapter.",
              "requirements": [
                "Create the CSV file inside the tmp_path fixture directory.",
                "Use the real CSV loader rather than duplicating parsing logic in the test.",
                "Assert the returned score is a float.",
                "Create a second CSV with the score column missing and assert ValueError."
              ],
              "expected": "The valid file is parsed into records with numeric scores. The invalid header is rejected with a clear ValueError.",
              "evaluation": [
                "The test does not read or modify a permanent project input file.",
                "The loader is called with the temporary path.",
                "The missing-header test asserts the intended error."
              ],
              "hint": "Use `path = tmp_path / \"records.csv\"`, then `path.write_text(..., encoding=\"utf-8\")`. Call the loader with `path`.",
              "solution": "import pytest\nfrom record_tools import load_csv_records\n\n\ndef test_load_csv_records_reads_numeric_scores(tmp_path):\n    path = tmp_path / \"records.csv\"\n    path.write_text(\"record_id,status,score\\nR101,ready,0.9\\n\", encoding=\"utf-8\")\n\n    records = load_csv_records(path)\n\n    assert records == [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.9}]\n\n\ndef test_load_csv_records_rejects_missing_header(tmp_path):\n    path = tmp_path / \"records.csv\"\n    path.write_text(\"record_id,status\\nR101,ready\\n\", encoding=\"utf-8\")\n\n    with pytest.raises(ValueError, match=\"requires\"):\n        load_csv_records(path)",
              "explanation": "Each test receives its own temporary directory. The test checks the loader's observable result and its error contract without depending on a real CSV file in the project."
            },
            {
              "level": "03 · PROBLEM-SOLVING",
              "title": "Cover validation boundaries and malformed input",
              "problem": "Expand the validation tests to cover the exact accepted score boundaries, invalid values and malformed JSON. Ensure the tests distinguish data-contract failures from JSON syntax failures.",
              "objective": "Use parametrization and exception assertions to cover a range of related inputs.",
              "requirements": [
                "Parametrize valid score values 0, 0.5 and 1.",
                "Parametrize invalid numeric values -0.01 and 1.01.",
                "Check that non-numeric text raises ValueError.",
                "Write malformed JSON to a temporary file and assert JSONDecodeError."
              ],
              "expected": "Every valid boundary passes. Every out-of-range or non-numeric score is rejected. Malformed JSON is reported as a JSON syntax error.",
              "evaluation": [
                "Parametrization is used for related cases.",
                "The correct exception class is checked.",
                "The malformed JSON test calls the real JSON loader."
              ],
              "hint": "Use `@pytest.mark.parametrize(\"score\", [0, 0.5, 1])` for accepted values and a separate parametrization for rejected values. Use `json.JSONDecodeError` for malformed JSON.",
              "solution": "import json\nimport pytest\nfrom record_tools import validate_records, load_json_records\n\n\n@pytest.mark.parametrize(\"score\", [0, 0.5, 1])\ndef test_validate_records_accepts_score_boundaries(score):\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": score}]\n    assert validate_records(records)[0][\"score\"] == float(score)\n\n\n@pytest.mark.parametrize(\"score\", [-0.01, 1.01, \"unknown\"])\ndef test_validate_records_rejects_invalid_scores(score):\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": score}]\n    with pytest.raises(ValueError, match=\"score\"):\n        validate_records(records)\n\n\ndef test_load_json_records_rejects_malformed_json(tmp_path):\n    path = tmp_path / \"broken.json\"\n    path.write_text('[{\"record_id\": ', encoding=\"utf-8\")\n\n    with pytest.raises(json.JSONDecodeError):\n        load_json_records(path)",
              "explanation": "The same rule is checked against several inputs without copying the test body. The malformed JSON case checks the parser's syntax exception, while invalid scores check the application's ValueError contract."
            },
            {
              "level": "04 · ENGINEERING CHALLENGE",
              "title": "Design a regression suite for a changed requirement",
              "problem": "The record-processing contract changes: a new optional `source` field is accepted, but when supplied it must be a non-empty string. Existing records without the field must continue to work. Add the implementation and tests without breaking existing behaviour.",
              "objective": "Use regression tests to extend a contract safely while preserving backwards compatibility.",
              "requirements": [
                "Add tests proving that a record without source remains valid.",
                "Add a test proving that a non-empty string source is retained in the normalized result.",
                "Add tests proving that an empty string and a non-string source are rejected.",
                "Update the validator only after writing down the expected behaviour.",
                "Run the complete test suite and retain all earlier passing cases."
              ],
              "expected": "The new optional field is accepted and preserved when valid, while old records remain valid and invalid source values raise ValueError.",
              "evaluation": [
                "Tests cover old and new behaviour.",
                "The implementation does not require source when absent.",
                "Invalid optional values are rejected clearly.",
                "The full regression suite passes."
              ],
              "hint": "Treat this as a contract change, not a quick conditional. First define what 'optional' means. Then write one compatibility test and valid/invalid cases before updating the validator.",
              "solution": "def validate_source(record, position):\n    if \"source\" not in record:\n        return None\n    source = record[\"source\"]\n    if not isinstance(source, str) or not source.strip():\n        raise ValueError(f\"record {position}: source must be a non-empty string\")\n    return source.strip()\n\n# Inside validate_records(), after the other fields are validated:\nsource = validate_source(record, position)\nnormalized_record = {\"record_id\": record_id.strip(), \"status\": status, \"score\": score}\nif source is not None:\n    normalized_record[\"source\"] = source\nnormalized.append(normalized_record)\n\n# Example tests:\ndef test_source_is_optional_for_existing_records():\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.8}]\n    assert validate_records(records)[0][\"record_id\"] == \"R101\"\n\n\ndef test_valid_source_is_trimmed_and_preserved():\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.8, \"source\": \"  import-a  \"}]\n    assert validate_records(records)[0][\"source\"] == \"import-a\"\n\n\n@pytest.mark.parametrize(\"source\", [\"\", \"   \", 42, None])\ndef test_invalid_source_is_rejected(source):\n    records = [{\"record_id\": \"R101\", \"status\": \"ready\", \"score\": 0.8, \"source\": source}]\n    with pytest.raises(ValueError, match=\"source\"):\n        validate_records(records)",
              "explanation": "The engineering challenge adds an optional field without invalidating existing records. The helper isolates the new rule, and regression tests preserve both backward compatibility and the new validation contract. The helper and integration fragment are intended to be incorporated into the existing module rather than pasted as a separate replacement implementation."
            }
          ],
          "quiz": [
            {
              "q": "What is the main purpose of an automated test?",
              "options": [
                "To replace the application code",
                "To record an expected behaviour as a repeatable check",
                "To make every program run faster",
                "To print the program's internal variables"
              ],
              "answer": 1,
              "why": "A test runs code against an expectation and reports whether the behaviour matches. It does not replace the implementation or automatically improve performance."
            },
            {
              "q": "In Arrange–Act–Assert, what happens during the Act step?",
              "options": [
                "Prepare test data",
                "Call the behaviour being tested",
                "Check the expected result",
                "Install pytest"
              ],
              "answer": 1,
              "why": "Arrange prepares the input, Act invokes the function or operation, and Assert checks the observed result."
            },
            {
              "q": "Which name follows pytest's common test discovery convention?",
              "options": [
                "records.py with function check_summary",
                "test_records.py with function test_summary_counts_records",
                "summary_test_data.py with function summary",
                "pytest_records.py with function run"
              ],
              "answer": 1,
              "why": "pytest commonly discovers files named test_*.py and functions named test_*. Other names may not be collected by the default conventions."
            },
            {
              "q": "Why should a test use tmp_path when testing a file loader?",
              "options": [
                "It makes the file permanently available",
                "It avoids creating files",
                "It provides an isolated temporary directory for controlled test files",
                "It converts JSON to CSV automatically"
              ],
              "answer": 2,
              "why": "tmp_path gives each test a temporary Path location. The test can create its own input without overwriting real project data or depending on a local folder."
            },
            {
              "q": "What does pytest.raises(ValueError) verify?",
              "options": [
                "The function returns None",
                "The function raises the expected ValueError within the block",
                "Any exception is acceptable",
                "The test is skipped when the value is invalid"
              ],
              "answer": 1,
              "why": "The context manager passes only when the expected exception type is raised. An unrelated exception does not satisfy the expectation."
            },
            {
              "q": "When is parametrization especially useful?",
              "options": [
                "When several inputs should be checked against the same behaviour",
                "When tests need to share mutable global state",
                "When a test has no expected result",
                "When the application must connect to a network"
              ],
              "answer": 0,
              "why": "Parametrization runs one test structure with multiple input/expected-value combinations. It is useful for boundary values and similar cases."
            },
            {
              "q": "A test runs and reports that expected 2 but received 1. What kind of problem is this?",
              "options": [
                "A collection error",
                "A failed assertion showing a behaviour mismatch",
                "Proof that pytest is not installed",
                "A Python syntax error in every test"
              ],
              "answer": 1,
              "why": "The test was collected and executed; its assertion found that the observed value did not match the expectation. Inspect the input, requirement and implementation."
            },
            {
              "q": "Why does high code coverage not guarantee correctness?",
              "options": [
                "Coverage counts only comments",
                "Coverage proves every requirement is met",
                "Coverage measures execution, not whether assertions meaningfully check requirements",
                "Coverage prevents all future regressions"
              ],
              "answer": 2,
              "why": "A line can execute without the test checking its result. Meaningful cases and assertions matter more than a coverage percentage alone."
            },
            {
              "q": "Why should unit tests avoid depending on the order in which other tests run?",
              "options": [
                "pytest always runs tests in alphabetical order",
                "Order dependence creates hidden shared state and inconsistent results",
                "Tests cannot import the same module",
                "Temporary files are never cleaned up"
              ],
              "answer": 1,
              "why": "Tests should be independently repeatable. Hidden shared mutable state makes results depend on earlier tests and weakens trust in the suite."
            }
          ],
          "competency": "Design and run a focused pytest suite for a Python module, covering normal behaviour, boundaries, expected exceptions and file-based inputs with isolated temporary data; interpret failures and use tests to protect later changes."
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
      "Absolute path",
      "A file path that identifies a location from the filesystem's root, rather than depending on the current working directory."
    ],
    [
      "Argument",
      "A value supplied to a function when it is called. The function's parameter receives that value."
    ],
    [
      "Assignment",
      "The operation that binds a name to an object or value, commonly written with the `=` operator in Python."
    ],
    [
      "Attribute",
      "A named value or behaviour accessed through an object, using dot notation such as `record.name`."
    ],
    [
      "Boolean",
      "A data type with exactly two values: `True` and `False`."
    ],
    [
      "Branch",
      "One possible path through a program, selected by a condition such as an `if` statement."
    ],
    [
      "Built-in function",
      "A function provided by Python and available without importing a module, such as `len()` or `print()`."
    ],
    [
      "Call (function call)",
      "An instruction that runs a function, optionally passing arguments to it."
    ],
    [
      "CLI (command-line interface)",
      "A way to interact with a program by entering text commands and arguments in a terminal."
    ],
    [
      "Collection",
      "A data structure that stores or organises multiple values, such as a list, tuple or dictionary."
    ],
    [
      "Command-line argument",
      "A value supplied after a program's command when it is launched from a terminal."
    ],
    [
      "Commit",
      "A recorded checkpoint in a Git repository's history."
    ],
    [
      "Condition",
      "An expression evaluated as true or false to control which instructions a program executes."
    ],
    [
      "Context manager",
      "An object used with `with` to manage setup and cleanup around a block of code, such as safely closing a file."
    ],
    [
      "CSV (comma-separated values)",
      "A text format for tabular data. Each record is represented as a row, with fields separated by a delimiter such as a comma."
    ],
    [
      "Current working directory",
      "The directory from which a process resolves relative file paths."
    ],
    [
      "Data type",
      "A classification that determines what kind of value something is and which operations are valid for it."
    ],
    [
      "Debugging",
      "The systematic process of finding, understanding and correcting defects in a program."
    ],
    [
      "Delimiter",
      "A character or sequence used to separate fields or values in structured text, such as a comma in a CSV file."
    ],
    [
      "Dependency",
      "An external package or component that a project relies on."
    ],
    [
      "Deserialization",
      "Converting stored or transmitted data, such as JSON text, into in-memory objects a program can use."
    ],
    [
      "Dictionary",
      "A Python collection that stores values associated with unique keys."
    ],
    [
      "Docstring",
      "A string placed at the beginning of a module, class or function to document its purpose; tools can expose it through documentation features."
    ],
    [
      "Encoding",
      "A rule for representing text as bytes so it can be stored or transmitted."
    ],
    [
      "Exception",
      "An event represented by a Python object that interrupts the normal flow of a program when an operation cannot proceed normally."
    ],
    [
      "Expression",
      "A combination of values, names and operators that Python evaluates to produce a value."
    ],
    [
      "File mode",
      "The option passed when opening a file that determines how it can be used, such as read (`r`), write (`w`) or append (`a`)."
    ],
    [
      "File object",
      "The object returned by `open()` that provides methods for reading from or writing to an opened file."
    ],
    [
      "File path",
      "A description of the location of a file or directory in a filesystem."
    ],
    [
      "Float",
      "Python's built-in numeric type for representing numbers with a fractional component, such as `3.14`."
    ],
    [
      "Function",
      "A named, reusable unit of code that can accept inputs, perform work and return a result."
    ],
    [
      "IDE (integrated development environment)",
      "An application that brings together tools for writing, running and inspecting code; Visual Studio Code can provide IDE-like features through extensions."
    ],
    [
      "Immutable",
      "Describes an object whose value or contents cannot be changed after it is created."
    ],
    [
      "Index",
      "A position used to access an item in an ordered sequence; Python sequence indexes start at zero."
    ],
    [
      "Integer",
      "Python's built-in numeric type for whole numbers, such as `-2`, `0` or `17`."
    ],
    [
      "Iterable",
      "An object that can provide its members one at a time, allowing it to be used in a `for` loop."
    ],
    [
      "JSON (JavaScript Object Notation)",
      "A text format for representing structured data using objects, arrays and values such as strings, numbers, booleans and null."
    ],
    [
      "Key-value pair",
      "A dictionary entry that associates a unique key with a value."
    ],
    [
      "Keyword",
      "A reserved word in Python's grammar, such as `if`, `for`, `def` or `return`, with a special syntactic meaning."
    ],
    [
      "Keyword argument",
      "An argument passed to a function by explicitly naming the parameter it should be assigned to."
    ],
    [
      "List",
      "An ordered, mutable Python collection that can contain multiple values."
    ],
    [
      "Loop",
      "A control-flow structure that repeats a block of instructions."
    ],
    [
      "Main guard",
      "The `if __name__ == \"__main__\":` condition that runs entry-point code when a module is executed directly, but not when it is imported."
    ],
    [
      "Module",
      "A Python file containing code that can be imported and reused by other code."
    ],
    [
      "Mutable",
      "Describes an object whose contents can be changed after it is created."
    ],
    [
      "Namespace",
      "A mapping between names and the objects they refer to; modules provide namespaces that help organise code."
    ],
    [
      "None",
      "Python's singleton value used to represent the absence of a value or a result that was not provided."
    ],
    [
      "Object",
      "A value in Python that has an identity, a type and associated data or behaviour."
    ],
    [
      "Operator",
      "A symbol or keyword that performs an operation on values, such as arithmetic, comparison or boolean combination."
    ],
    [
      "Package",
      "A way to organise related Python modules under a shared import namespace."
    ],
    [
      "Parameter",
      "A named variable in a function definition that receives an argument when the function is called."
    ],
    [
      "PATH",
      "An operating-system environment variable containing directories searched when a command is entered without its full executable path."
    ],
    [
      "Relative path",
      "A file path interpreted from a reference location, commonly the process's current working directory."
    ],
    [
      "Repository",
      "A project directory whose history and changes are tracked by Git."
    ],
    [
      "Return value",
      "The result a function sends back to the code that called it, using `return`."
    ],
    [
      "Scope",
      "The region of a program in which a name can be accessed."
    ],
    [
      "Serialization",
      "Converting an in-memory data structure into a format that can be stored or transmitted."
    ],
    [
      "Side effect",
      "A change a function makes outside its returned value, such as writing a file or modifying shared state."
    ],
    [
      "Slice",
      "A way to select a range of items from a sequence using start, stop and optional step positions."
    ],
    [
      "Source code",
      "Human-readable instructions written in a programming language and saved in source files."
    ],
    [
      "Staging area",
      "The Git area that holds selected changes for the next commit."
    ],
    [
      "Standard library",
      "Modules distributed with Python, available without separately installing third-party packages."
    ],
    [
      "String",
      "An immutable Python sequence of Unicode characters, written as text inside quotes."
    ],
    [
      "Syntax error",
      "An error raised when Python cannot parse code because it violates the language's grammar."
    ],
    [
      "Terminal",
      "A text-based interface for entering commands and interacting with the operating system."
    ],
    [
      "Traceback",
      "Python's report of the call path and locations involved when an exception was not handled."
    ],
    [
      "Truthiness",
      "The rule by which Python treats a value as true or false when it is used in a condition."
    ],
    [
      "Tuple",
      "An ordered Python collection that cannot have its elements reassigned after creation."
    ],
    [
      "Tuple unpacking",
      "Assigning the elements of an iterable to multiple names in one statement, such as `first, second = pair`."
    ],
    [
      "UTF-8",
      "A widely used variable-length encoding for representing Unicode text as bytes."
    ],
    [
      "Validation",
      "Checking that input data satisfies expected rules before a program relies on it."
    ],
    [
      "Variable",
      "A name that refers to an object or value in a program."
    ],
    [
      "Version control",
      "A system for recording and inspecting changes to files over time; Git is a distributed version-control system."
    ],
    [
      "Working tree",
      "The checked-out files in a Git repository, including the changes currently present in the working directory."
    ]
  ]
};
