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
                "A **string** is text enclosed in quotes. Single and double quotes both create strings, and an **f-string** such as f\"Files: {file_count}\" inserts evaluated expressions into text. A **boolean** has exactly two values: True and False. Comparison operators such as ==, !=, <, <=, > and >= produce booleans. Do not confuse = (assignment) with == (comparison). Python is case-sensitive: True is a boolean literal, while true is treated as a name and will fail unless you defined it. Comparisons are the foundation for later conditions and input validation."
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
                "prompt": "What is the difference between = and == in Python?",
                "answer": "= assigns a value to a name. == compares two values and produces a boolean result."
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
            ]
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
              "q": "What is the difference between = and ==?",
              "options": [
                "They both assign values",
                "One assigns; the other compares",
                "One is for strings only",
                "There is no difference"
              ],
              "answer": 1,
              "why": "= is the assignment operator. == compares two values and produces a boolean."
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
                "A `for` loop takes each item from an iterable, one at a time, and runs the indented block for that item. A string provides characters; a list provides its elements; `range()` provides a sequence of integers. In `for attempt in range(3):`, the loop variable is assigned 0, then 1, then 2. ==The stop value is excluded.== A `for` loop is a good choice when you have a collection to process or a known sequence of items. It avoids manually maintaining a counter for many common tasks."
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
                    "4 == 4",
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
                "if score == 0: ... break",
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
            ]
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
