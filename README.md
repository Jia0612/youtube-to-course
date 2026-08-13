# YouTube to Course

**Turn one YouTube lecture into an interactive course for learners with zero background.**

## The Problem

Long lectures are hard to learn from actively. Important ideas are buried across the timeline, unfamiliar terms arrive too quickly, and code in auto-generated captions is often wrong. A short AI summary is easier to read, but it can miss the teaching sequence or add ideas the video never covered.

## The Solution

YouTube to Course is a [Claude Code](https://claude.com/claude-code) skill that reads a video’s chapters and full timed transcript, checks official companion code, and turns the lecture into a 5–8 module interactive HTML course.

The course teaches in your language with plain explanations, timestamped source links, animated diagrams, code walkthroughs, and quizzes. If a complete transcript cannot be found, it stops instead of inventing missing content.

![Claude Code](https://img.shields.io/badge/Claude_Code-Skill-D97757?logo=anthropic&logoColor=white) ![YouTube](https://img.shields.io/badge/Input-YouTube_Lecture-FF0000?logo=youtube&logoColor=white) ![HTML](https://img.shields.io/badge/Output-Interactive_HTML-E34F26?logo=html5&logoColor=white) ![Source Checked](https://img.shields.io/badge/Content-Source_Checked-2E8B57)

[![YouTube to Course demo](docs/youtube-to-course-demo.gif)](docs/youtube-to-course-demo.mp4)

[Watch the full demo video](docs/youtube-to-course-demo.mp4)

---

## Features

- **Complete transcript coverage** — checks the full timeline and every video chapter
- **Official code checks** — verifies snippets against notebooks or repositories linked by the author
- **Zero-background teaching** — explains what a concept does before introducing its technical name
- **Course in your language** — follows the language you use with Claude Code
- **Interactive modules** — combines diagrams, code ↔ plain-language blocks, tooltips, and quizzes
- **Timestamped sources** — links important claims back to the exact point in the video

---

## How It Works

```text
Give it one YouTube lecture
              ↓
Read chapters and the full timed transcript
              ↓
Check official notebooks and companion code
              ↓
Map the lecture into 5–8 learning modules
              ↓
Build and verify the interactive HTML course
```

---

## Quick Start

### Paste into a skills-compatible agent

```text
Install and use the Agent Skill from https://github.com/Jia0612/youtube-to-course
```

This requires an Agent Skills-compatible client with GitHub and filesystem access. Otherwise clone the repository and run `./install.sh` with `codex`, `claude`, `gemini`, `cursor`, `copilot`, or `opencode`.

### 1. Install manually

```bash
git clone https://github.com/Jia0612/youtube-to-course.git ~/.claude/skills/youtube-to-course
```

### 2. Give Claude Code a video

```text
Turn this video into a course:
https://www.youtube.com/watch?v=...
```

Or in Chinese:

```text
把这个视频做成课程：https://www.youtube.com/watch?v=...
```

### 3. Open the result

Open the generated `index.html` directly in your browser.

---

## Project Structure

```text
├── SKILL.md                      # Sourcing, course-building, and verification workflow
├── references/
│   ├── youtube-sourcing.md       # Transcript and companion-material sourcing
│   ├── content-philosophy.md     # Zero-background teaching rules
│   ├── interactive-elements.md   # Diagrams, quizzes, and code walkthroughs
│   └── styles.css / main.js      # Interactive course shell
└── docs/
    ├── youtube-to-course-demo.gif
    └── youtube-to-course-demo.mp4
```

---

The visual system descends from [zarazhangrui/codebase-to-course](https://github.com/zarazhangrui/codebase-to-course).

Built by [Riley Xiong](https://github.com/Jia0612)
