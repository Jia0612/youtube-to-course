---
name: youtube-to-course
description: "Turn one YouTube lecture/tutorial video into a beautiful, interactive single-page HTML course in the learner's language. Use this skill whenever someone gives a YouTube link and wants to learn it interactively. Trigger on 'youtube to course,' 'turn this video into a course,' '把这个视频做成课程,' 'teach me this youtube video,' or a youtube.com/youtu.be link plus any course/teaching request. Zero-install sourcing: transcript + chapters via the built-in browser, official companion code as ground truth, screenshots fully degradable. Produces a self-contained HTML course with scroll-based navigation, redrawn animated diagrams, embedded quizzes, and code-with-plain-language side-by-side translations — same look and feel as codebase/text/pdf-to-course."
license: MIT
metadata:
  author: Jia0612
  version: "1.0"
---

# YouTube-to-Course

Requirements: filesystem, browser, and network access. Transcript availability varies by video and environment.

Transform one YouTube teaching video into a stunning, interactive course. The output is a **directory** containing a pre-built `styles.css`, `main.js`, per-module HTML files, and an assembled `index.html` — open it directly in the browser with no setup (only external dependency: Google Fonts, with local font fallback).

**Scope: one video = one course.** A playlist is N courses, one at a time. A 2–4 hour lecture becomes one course with 5–8 modules.

## First-Run Welcome

When the skill is first triggered and the user hasn't specified a video yet:

> **I can turn any YouTube lecture into an interactive course — no background knowledge required.**
>
> Just give me a YouTube link (e.g., "turn https://www.youtube.com/watch?v=... into a course").
> I'll read the video's chapters and transcript, cross-check any companion code the author published, and build a single-page HTML course with animated diagrams, plain-language code walkthroughs, and interactive quizzes. Everything runs locally in your browser.

## Who This Is For

The target learner has **zero background** in the video's field. The tone is a smart friend explaining things, not a professor lecturing.

**The zero-background first-screen rule (non-negotiable, learned the hard way):**
- **Deed first, name second.** Explain what a thing *does* with a metaphor or scenario BEFORE giving its technical name. Never open any module — including module 1 — with an unexplained term. "It's a blame-tracing machine: when the result is wrong, it walks the computation backwards and hands every number a note saying 'nudge up / nudge down / you didn't matter'. The formal name for this is backpropagation."
- **One new term per screen.** Sequence the vocabulary: a term used by module N must not be casually pre-spent in module N-2. If a later-module term must appear early, attach a one-line plain-language gloss in parentheses on the spot.
- **Tooltips are for review, not first teaching.** If a learner must hover five tooltips to parse one sentence, that sentence has failed. Rewrite it.
- **Module 1 gets metaphors too.** "Module 1 = factual orientation, no metaphor" is a known root cause of jargon bombardment — do not follow it. Module 1 states facts (author, source, promise, course map) but its concept preview uses the same deed-first style.
- Course-map / nav-dot labels are plain-language first ("How blame flows backwards"), with the technical name secondary in the module header ("How blame flows backwards — the chain rule").

## Language

Write the course in **the user's language** (follow the conversation language). Direct quotes from the video show the original sentence with a translation underneath. Everything else is retold.

## Fidelity Rules (non-negotiable)

Three sources, strict priority ladder:

1. **Video transcript + chapters** — decides WHAT is taught and WHEN. The content boundary: teach only what the video teaches.
2. **Official companion materials** (the video author's notebooks / repo, if any — check the video description) — the primary proofreading source for every code snippet and formula. Auto-generated captions cannot reliably carry code; never reconstruct code from spoken words alone.
3. **Domain knowledge** — only for plain-language explanation and visual translation. It must never add claims the sources can't confirm. Anything beyond the video (author bio, modern-API notes, errata) goes in a visibly labeled **"course supplement"** callout.

Additional rules:
- Pin companion repos to a **commit SHA** in `sources.md`; the author's repo may have drifted from what the video shows. Label every code block with its stage: `as typed in the video` / `notebook final` / `repo version` / `trimmed for display`. Never present two different stages as one "official version", and never require a snippet to match two stages at once.
- Direct quotes: ≤2 sentences each, attributed with a timestamp. Auto-captions have no punctuation and mangle names — fix obvious mis-transcriptions and note the fix (e.g., "jaxx" → JAX).
- Module 1 credits the author prominently and links the video. Reordering content across modules is allowed but must be labeled as pedagogical regrouping ("in the video this section appears at 1:57:56"), never implying the author taught in that order.
- **If you cannot obtain a complete transcript, stop and say so.** Never fill gaps from memory.

## The Process

### Phase 0: Setup checks
- Confirm the output directory is writable; if not, output to a writable workspace and tell the user to move/authorize.
- No tool installs. Everything below uses the built-in browser and plain HTTP fetches only.

### Phase 1: Chapters + transcript (zero-install), with completeness checks

1. Open the video page in the built-in browser. Expand the description and pull the **chapter timeline** (`#description-inline-expander` innerText after clicking expand). Chapters are the first-cut module skeleton. Also note video length, author, and companion-material links.
2. Get the full timed transcript. Known-good route (as of 2026-08): `youtubetotranscript.com/transcript?v=<id>` — segments are `span.transcript-segment[data-start]`, extract all via one JS pass. **Do NOT waste time on YouTube's own endpoints**: the `get_transcript` API returns 400 for unauthenticated embedded sessions and `timedtext` returns an empty body. If the third-party page fails, try another transcript site; if all fail, stop and tell the user.
3. Read the transcript in chapter-sized chunks (don't trust one `get_page_text` — panels and pages can be virtualized) and produce **`source-notes.md`**, an evidence index — NOT a verbatim dump:
   - chapters with time ranges; a summary of each segment in the course language
   - evidence timestamps for every key claim; short quotes (≤2 sentences) worth using
   - transcript gaps / uncertain hearings; source URL, fetch date, caption language
4. **Completeness checks (mandatory, on the evidence timeline):** first timestamp ≈ 0:00; last ≈ video end; timestamps monotonically increasing; no suspicious gaps (flag > 2 min); every chapter has a covered segment. A long-looking page is not proof of completeness.

### Phase 2: Official materials + `sources.md`

If the description links notebooks/repos: fetch them raw (curl/WebFetch), record commit SHAs, and keep them as the code-proofreading base. Build **`sources.md`**: video URL, fetch date, caption language, chapter list, each companion file + SHA, which module uses which source, and the running list of "course supplement" items.

### Phase 3: Key-frame screenshots (fully degradable)

Screenshots of the video at key moments help redraw diagrams accurately, but **YouTube blocks seeking in the embedded browser** (URL `&t=`, `video.currentTime`, and `player.seekTo` all get reset). Try briefly; on any failure **abandon the entire step immediately** and redraw from transcript + companion code instead. Screenshots are an input for your understanding only — the course always uses redrawn CSS/SVG visuals, never video frames.

### Phase 4: Coverage table (before writing any module)

Produce **`coverage.md`**: one row per video chapter —

| time range | concept/code | module | treatment | proof source | status |

Status ∈ `verified / pending / source-differs / skipped(+reason)`. Every chapter must appear (merging into a module or skipping with a reason both count). **No module writing starts while any row is `pending`.**

### Phase 5: Curriculum + module briefs + parallel build

Design 5–8 modules following the video's arc (label any regrouping). Then follow the same build pipeline as text-to-course:

- Write one brief per module (`briefs/0N-slug.md`, template in `references/module-brief-template.md`) — pre-extract all source material (claims with timestamps, code with stage labels, quotes with translations) so writing agents never re-fetch anything.
- Copy `references/styles.css`, `main.js`, `_footer.html`, `build.sh` verbatim; customize `_base.html` (title, one accent palette, nav dots, `lang`).
- Dispatch module-writing agents in batches of ≤3. Each gets: its brief, `references/content-philosophy.md`, `references/gotchas.md`, and the named sections of `references/interactive-elements.md` / `design-system.md`. Module files contain only `<section class="module" id="module-N">` — no boilerplate, no inline JS/style.
- If an agent dies or stalls mid-write, **spawn a fresh agent with the same brief** — briefs are self-contained; resuming a broken agent tends to stall again.
- Every module needs: at least one interactive/visual element *matched to its learning goal* (don't force the full kit into every module), per-module quiz, timestamp links (`class="source-ref"`, `href=...&t=<sec>s`) at the header and at key claims, glossary tooltips per the first-screen rule.
- Course-wide: ≥1 group-chat animation, ≥1 flow animation, a final cross-module quiz with a pre-declared coverage list (every core concept gets ≥1 question), and a knowledge-map recap.
- Assemble with `build.sh`.

### Phase 6: Verification (definition of done)

Content verification against `source-notes.md` + companion code:
- every module: ≥1 key claim checked against transcript evidence
- every core code block checked against its labeled stage source; all formulas/diagrams checked
- `coverage.md` has no `pending` rows left

Static checks — write a small `check-course.sh` for THIS course (don't reuse another course's script; they hardcode course-specific structures). Check at minimum: no leftover placeholders; no duplicate ids (parallel agents love copying the same example ids — main.js selects by class, but duplicate ids are still invalid); nav-dots == module count and anchors exist; local resources exist; no empty tooltip definitions; every quiz question has a correct answer and non-empty feedback; every module has ≥1 well-formed `source-ref`; every supplement is labeled.

Real run: open `index.html` in the built-in browser — console clean, scroll nav / quizzes / tooltips / animations work, dark mode OK. Screenshot proof for the user. Note: the embedded browser's screenshot goes blank when scrolled deep into a long page — use body `translateY` + a tall viewport (resize to ~2000px), or verify via DOM checks; page state is fine, only the screenshot pipeline fails.

### Phase 7: Handoff

Walk the user through the course (what each module teaches, where the tracked sources live) and ask for feedback with a zero-background eye: any first screen that requires a dictionary is a bug — fix it, don't defend it.

---

## Design Identity

Identical to codebase-to-course: warm off-white backgrounds, one confident accent color, Bricolage Grotesque-style display font, generous whitespace, dark IDE-style blocks for quoted code/quotes. Read `references/design-system.md`.

## Reference Files

- **`references/content-philosophy.md`** — visual density, metaphor rules, the zero-background first-screen rule, quiz design, tooltip rules. Read at Phase 5.
- **`references/gotchas.md`** — failure-point checklist. Read at Phases 5–6.
- **`references/module-brief-template.md`** — brief template for parallel writing.
- **`references/design-system.md`** — tokens, palette, typography.
- **`references/interactive-elements.md`** — markup for every interactive element (quiz, flow animation, group chat, code↔plain-language translation blocks, tooltips).
- **`references/youtube-sourcing.md`** — the battle-tested sourcing playbook: transcript routes that work vs. dead ends, completeness checks, the source priority ladder, screenshot degradation, embedded-browser screenshot workarounds.
