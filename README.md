# Java Monkey

Learn Java in small steps. Each lesson shows one idea at a time, gives you a visible code reference while you type, and ends with a short exercise.

[![Live demo](https://img.shields.io/badge/demo-live-2ea44f)](https://wellm3id08.github.io/java-monkey/)
[![License: MIT](https://img.shields.io/github/license/wellm3id08/java-monkey)](LICENSE)
![No build step](https://img.shields.io/badge/build%20step-none-lightgrey)

[Open the website](https://wellm3id08.github.io/java-monkey/)

![Java Monkey home screen: "Learn Java, one small step at a time."](docs/screenshot.jpg)

> [!IMPORTANT]
> Your progress and saved code stay in your browser. Java exercises are compiled and executed locally in a Web Worker; the page only downloads the Java runtime from the CheerpJ CDN.

## How it works

- **Menu:** continue where you left off, review what is due, or pick any topic.
- **Lesson flow:** one idea per screen, a worked example, then guided typing with the target snippet visible as a reference. Memory-only typing is reserved for the separate review and mixed-practice modes.
- **Fair grading:** spacing, comments, variable names and literal values are free (`final double rate = 23;` counts for `final double PI = 3.14159;`), and `x++`, `x += 1` and `x = x + 1` are equivalent. Wrong answers get a specific hint: a missing `;`, a wrong capital letter, a typo in a method name, an unclosed bracket or quote.
- **Spaced review:** every snippet you type goes into a Leitner box. Snippets you struggled with come back sooner in the dedicated review mode; starting a new lesson no longer repeats a card from the previous lesson.
- **Mixed practice:** rounds that shuffle snippets and full exercises from finished lessons only. Weaker snippets come up more often and two steps from the same lesson never follow each other.
- **Practice:** a responsive split workspace with scrollable instructions on the left and a full-height code editor on the right (stacked on narrow screens); a full editor with auto-closing brackets and quotes, auto-indent and tabs. A minimal Java 21 runner compiles and executes the current code in the browser, with optional `Scanner` input and real compiler/runtime output. Plan, hints, expected output and solution are one key away. Download your code as a `.java` file.
- **Templates:** Eclipse-style templates (`imprimir`, `leerint`, `para`, `menu`…). Type a name and press Tab, or Ctrl+Space for the list. Linked placeholders change together, Tab jumps between them, and imports such as `java.util.Scanner` are added for you. Turn packs or single templates on and off at any time, import your own Eclipse `.xml`, and open the cheat sheet with K.
- **Notes:** a drawer peeks from the bottom of every lesson for writing down doubts; after each lesson a prompt asks if anything is unclear. All notes live in the Notes page, searchable, with a Google search button for each one.
- **Sync:** connect a GitHub token with only the `gist` scope and your progress, notes and settings are kept in a private gist, merged across devices. You can also export and import a file.
- **Plan:** `#/plan` is a dated day-by-day route (data in `data/plan.js`): basics needed for OOP first, then Unit 3 (OOP) before the exam after Christmas, then a June block for the unit 1 and 2 retake. Each day has short videos, the teacher's statements and solutions, and one exercise to do without help; a day is done when its lessons are done and that exercise is ticked.
- **Predict the output:** most lessons include short programs whose output you write before running anything (`predict` in `data/course.js`), with a line-by-line trace as the answer. This trains reading code, which is where logic starts.
- **Code in my IDE:** a setting (and a link in every exercise) that replaces the web editor with copy and download buttons, so the site sits next to VS Code as a tutor. `templates/java-daw.code-snippets` has the same templates as VS Code snippets (`node scripts/build-vscode-snippets.js` rebuilds it).
- **Objects (Unit 3):** nine lessons in `data/oop.js` based on the course's OOP unit: classes, constructor and `this`, encapsulation, methods that change state, arrays of objects, `static`, packages and visibility, and two exam-style problems.
- **Think like a programmer:** five short lessons (`data/thinking.js`) that teach how to read a long statement, map its words to Java, test by hand with a trace table, build in layers and recover when stuck.
- **Real exams:** six exam problems (`data/exams.js`, section "Real exams") with plan, hints and a tested solution you can run in the browser runner.
- **Keyboard first:** Enter and arrows move through lessons, Esc leaves the editor or closes things, N notes, K templates, T topics, R review, M mixed practice, H home, `,` settings, `?` lists every shortcut.
- **Appearance:** light, dark or automatic theme; six accent colours; English and Spanish.

53 lessons, ordered for the course: data and input, decisions, reading statements, loops, menus, methods, arrays and text, objects, and a June block (more loops and text, recursion, 2D arrays, problems, real exams).

## Running the project

Plain HTML, CSS and JavaScript. No deployment build step. The Java runner needs HTTP Range requests, so test it through a compatible local server instead of opening `index.html` directly:

```bash
npx http-server -p 8080
```

GitHub Pages can host the project as static files. The runner resolves its JAR from the current project path, so it also works when the site is published under `username.github.io/repository/`.

To compile a downloaded exercise, install [JDK 21 or newer](https://adoptium.net/):

```bash
javac Exercise01.java
java Exercise01
```

## Browser Java runner

The practice screen uses CheerpJ 5.0 with Java 21 inside `js/java-worker.js`. The worker keeps compilation away from the UI thread and is terminated if a program runs for more than six seconds, so an accidental infinite loop does not lock the page.

`runtime/java-monkey-runner.jar` contains the small bridge that invokes the standard Java compiler, captures `System.out`/`System.err`, feeds optional input into `System.in`, and runs the compiled `main` method. Its source is in `runtime/src/`. Rebuild the JAR with JDK 21 after changing that source:

```bash
./scripts/build-runtime.sh
```

CheerpJ is loaded from its official CDN and has its own licensing terms. The visible “Built with CheerpJ” credit in the runner is intentional.

## Content

Lessons live in `data/en.js` and `data/es.js`. After editing them, `node scripts/generate-exercises.js` regenerates the starter files in `exercises/`.

Built-in templates live in `templates/` as Eclipse XML. After editing them, run `node scripts/build-templates.js` to rebuild `js/templates-data.js`.

## Why sync uses a token

GitHub Pages only serves static files, so there is no server to complete a "Sign in with GitHub" (OAuth needs a secret that cannot live in the browser). A personal token with only the `gist` scope lets the page talk to the GitHub API directly. A one-click sign-in would need a small backend, such as a serverless function, to exchange the OAuth code.

## License

[MIT](LICENSE)

## Curriculum coverage

The 44 lessons are available in English and Spanish. The supplied course materials are covered as follows:

| Course material | Lessons |
| --- | --- |
| Basic concepts and programming languages | `fundamentals`, `programming-languages` |
| Pseudocode, decisions, loops and matrices | `fundamentals`, `programming-languages`, `if-conditionals`, `switch-selection`, `while-loop`, `do-while-loop`, `for-loop`, `two-dimensional-arrays` |
| Java setup, syntax, variables, input and casting | `first-program`, `variables-constants`, `data-types`, `arithmetic-operators`, `scanner-input` |
| If, else, switch and ternary | `comparisons`, `logical-operators`, `if-conditionals`, `switch-selection`, `advanced-control` |
| While, do-while, for, break, continue and labels | `while-loop`, `do-while-loop`, `for-loop`, `loop-control`, `advanced-control` |
| One- and two-dimensional arrays | `one-dimensional-arrays`, `two-dimensional-arrays` |
| Strings, immutability, conversions and regex | `text-and-letters`, `string-methods`, `string-conversion` |
| Methods, parameters, return values and recursion | `java-methods`, `method-returns`, `recursion` |

The lessons teach the relevant programming concepts, not a replacement for the complete reference PDFs or an Eclipse installation guide.
