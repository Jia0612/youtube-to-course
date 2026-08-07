# YouTube to Course

**Turn one YouTube lecture into an interactive course—built for learners with zero background.**

## The Problem

Watching a long lecture is passive. Important ideas are buried across hours of video, unfamiliar terms appear before you understand why they matter, and finding one explanation again means scrubbing through the timeline. Code-heavy videos are even harder: captions mangle syntax, the final notebook may differ from what the instructor typed, and a chatbot summary can quietly add ideas the video never taught.

## The Solution

YouTube to Course is a [Claude Code](https://claude.com/claude-code) skill that turns one lecture or tutorial into a 5–8 module interactive HTML course. It reads the video’s chapters and full timed transcript, checks official companion notebooks or repositories, and maps every chapter into a verified coverage table before writing the course.

The course teaches in your language and assumes no prior knowledge. Each concept begins with what it does, then introduces its technical name. Animated diagrams, code ↔ plain-language explanations, timestamped source links, and quizzes turn a video you watch into a course you can work through.

![Claude Code](https://img.shields.io/badge/Claude_Code-Skill-D97757?logo=anthropic&logoColor=white) ![YouTube](https://img.shields.io/badge/Input-YouTube_Lecture-FF0000?logo=youtube&logoColor=white) ![HTML](https://img.shields.io/badge/Output-Interactive_HTML-E34F26?logo=html5&logoColor=white) ![Source Checked](https://img.shields.io/badge/Content-Source_Checked-2E8B57)

[![YouTube to Course demo](docs/youtube-to-course-demo.gif)](docs/youtube-to-course-demo.mp4)

[Watch the full demo video](docs/youtube-to-course-demo.mp4)

---

## Features

- **One video, one complete course** — turns a single lecture or tutorial into 5–8 focused learning modules
- **Full transcript coverage** — checks the first and last timestamps, timeline order, large gaps, and coverage for every video chapter
- **Official code as ground truth** — verifies code against notebooks and repositories linked by the video author, pinned to commit SHAs
- **Honest code-stage labels** — distinguishes `as typed in the video`, `notebook final`, `repo version`, and `trimmed for display`
- **Zero-background teaching** — explains what a concept does before introducing its technical name
- **Course in your language** — follows the language you use with Claude Code while preserving and translating short original quotes
- **Timestamped evidence** — links key claims back to the exact moment in the source video
- **Interactive explanations** — uses animated diagrams, flow visualizations, concept conversations, glossary tooltips, and code ↔ plain-language blocks
- **Built-in practice** — adds a quiz to every module, plus a final quiz and knowledge-map recap
- **Complete chapter map** — tracks every video chapter as verified, merged, or honestly skipped with a reason
- **Clear source boundaries** — labels author background, modern API notes, and other material beyond the video as course supplements
- **Static output** — produces a self-contained course that opens directly in the browser

---

## How It Works

### User Flow

```text
Give YouTube to Course one lecture video
                    ↓
     Read chapters + full timed transcript
                    ↓
 Check official notebooks, repos, and source code
                    ↓
 Map every chapter into a coverage table
                    ↓
 Build 5–8 zero-background learning modules
                    ↓
 Verify claims, links, quizzes, and interactions
                    ↓
          Open index.html and learn
```

### The Course Pipeline

| Phase | What It Does |
|---|---|
| **1 — Source** | Collects the chapter timeline and full timed transcript, then checks that the evidence covers the complete video. |
| **2 — Verify** | Finds official companion materials, pins repository versions, and uses them to proofread code and formulas. |
| **3 — Map** | Creates a coverage table connecting every video chapter to a course module and proof source. |
| **4 — Teach** | Builds 5–8 modules in the learner’s language using deed-first explanations, visuals, code walkthroughs, and quizzes. |
| **5 — Check** | Verifies key claims, source timestamps, code-stage labels, links, IDs, navigation, quiz wiring, and browser behavior. |

---

## Quick Start

### 1. Install the skill

Clone this repository into your Claude Code skills directory:

```bash
git clone https://github.com/Jia0612/youtube-to-course.git ~/.claude/skills/youtube-to-course
```

### 2. Give Claude Code a YouTube lecture

```text
Turn this video into a course:
https://www.youtube.com/watch?v=...
```

You can also ask in Chinese:

```text
把这个视频做成课程：https://www.youtube.com/watch?v=...
```

### 3. Open the result

When the build and verification steps finish, open the generated `index.html` directly in your browser. No server, package installation, or build command is required.

---

## What the Generated Course Contains

```text
<course-name>/
├── index.html                 # Complete interactive course
├── styles.css                 # Shared visual system
├── main.js                    # Navigation, quizzes, and animations
├── source-notes.md            # Chapter summaries and timestamped evidence
├── sources.md                 # Video, caption, notebook, repo, and SHA records
├── coverage.md                # Every chapter mapped to a module and source
├── check-course.sh            # Course-specific verification checks
├── briefs/                    # Source-grounded module plans
└── modules/
    ├── 01-<topic>.html
    ├── 02-<topic>.html
    └── ...
```

---

## Source Rules

YouTube to Course follows a strict evidence order:

1. **Video transcript and chapters** decide what the course teaches and when.
2. **Official companion materials** verify code, formulas, and implementation details.
3. **Domain knowledge** may simplify an explanation, but it cannot add unsupported claims.

Every generated course also follows these rules:

- If the complete transcript cannot be obtained, the course stops instead of filling gaps from memory.
- Every video chapter must appear in the coverage table.
- Direct quotes stay short, include timestamps, and credit the speaker.
- Code blocks identify which source stage they represent.
- Anything beyond the video is labeled as a course supplement.
- The video author and original lecture are credited prominently.

---

## Teaching Philosophy

### Deed first, name second

A learner should understand what something does before seeing the formal term. Instead of opening with “backpropagation,” the course first explains the action: when a result is wrong, the system walks backward through the calculation and tells each number how it contributed. Then it gives the idea its name.

### One new term at a time

New vocabulary is introduced only when the learner needs it. Tooltips help with review; they do not replace the first explanation.

### Source before summary

The course follows the lecture rather than replacing it with a generic explanation of the topic. Every core claim stays connected to transcript evidence or official companion material.

---

## Verification

A course is not finished when the HTML looks complete. Before delivery, YouTube to Course checks that:

- the transcript begins near the start and reaches the end of the video
- timestamps are ordered and suspicious gaps are flagged
- every chapter has a final coverage status
- every module contains timestamped source references
- important claims match transcript evidence
- code and formulas match their labeled official sources
- all navigation targets, local files, IDs, tooltips, and quizzes are valid
- no placeholders or unlabeled supplements remain
- the course runs in a real browser with working navigation, quizzes, tooltips, animations, and dark mode

---

## Honest Limits

- **One video = one course.** A playlist is processed one video at a time.
- Transcript access depends on available third-party transcript sources; if none provide a complete transcript, the skill stops.
- YouTube often blocks reliable frame capture, so diagrams are redrawn from transcript evidence and companion code instead of copied from the video.
- Auto-generated captions are not trusted for source code or formulas.
- The generated course follows what the video teaches; additional context must be labeled as a supplement.
- Generated pages work offline except for optional Google Fonts.

---

## Project Structure

```text
├── SKILL.md                         # Complete sourcing, build, and verification workflow
├── references/
│   ├── youtube-sourcing.md          # Transcript routes, evidence checks, and known dead ends
│   ├── content-philosophy.md        # Zero-background teaching rules
│   ├── interactive-elements.md      # Quizzes, flows, conversations, and translation blocks
│   ├── design-system.md             # Visual tokens, typography, and layout
│   ├── gotchas.md                   # Known failure modes
│   ├── module-brief-template.md     # Source-grounded module plan
│   ├── build.sh                     # Assembles the final course
│   └── styles.css / main.js         # Prebuilt interactive course shell
└── docs/
    ├── youtube-to-course-demo.gif
    └── youtube-to-course-demo.mp4
```

---

## Credits

The course template and visual system descend from [zarazhangrui/codebase-to-course](https://github.com/zarazhangrui/codebase-to-course).

Built by [Riley Xiong](https://github.com/Jia0612)
