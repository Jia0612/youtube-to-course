# youtube-to-course

A [Claude Code](https://claude.com/claude-code) skill that turns **one YouTube lecture video** into a beautiful, interactive single-page HTML course — for learners with **zero background** in the topic.

Sibling of [codebase-to-course](https://github.com/zarazhangrui/codebase-to-course) / blog-to-course / pdf-to-course: same design language (scroll-based modules, animated SVG diagrams, code↔plain-language translation blocks, embedded quizzes, glossary tooltips), different source material.

## What it does

Give it a YouTube link. It will:

1. **Pull chapters + full timed transcript** using only the built-in browser (zero installs), with mandatory completeness checks — first/last timestamp, monotonicity, gap detection, per-chapter coverage
2. **Cross-check every code snippet** against the video's official companion materials (notebooks/repos from the description), pinned to commit SHAs, with per-snippet stage labels (`as typed in the video` / `notebook final` / `repo version`)
3. **Map every video chapter to a course module** in a coverage table — nothing ships while any row is unverified
4. **Build a 5–8 module interactive course** in your language, following a strict zero-background teaching rule: *deed first, name second* — every concept is explained by what it does (metaphor/scenario) before its technical name appears
5. **Verify itself**: per-module claim checks against transcript evidence, a static check script (placeholders, duplicate ids, quiz integrity, source-ref timestamps), and a real browser run

The output is a static folder — open `index.html`, no build step, no server, no dependencies beyond optional Google Fonts.

## Install

Copy this folder to `~/.claude/skills/youtube-to-course/` (keep `SKILL.md` + `references/`), then ask Claude Code:

```
把这个视频做成课程 https://www.youtube.com/watch?v=...
```

or

```
youtube to course: https://youtu.be/...
```

## Layout

```
SKILL.md                      the full pipeline (sourcing → coverage → build → verify)
references/
  youtube-sourcing.md         battle-tested transcript/screenshot playbook (what works, what's a dead end)
  content-philosophy.md       teaching rules incl. the zero-background first-screen rule
  interactive-elements.md     markup for quizzes, flow/group-chat animations, translation blocks
  design-system.md            tokens, palette, typography
  gotchas.md                  failure checklist
  module-brief-template.md    per-module brief for parallel writing agents
  styles.css / main.js        pre-built shell (never regenerated)
  _base.html / _footer.html / build.sh
```

## Honest limitations

- Transcript sourcing relies on third-party transcript sites (YouTube's own endpoints reject unauthenticated embedded sessions); if none work, the skill stops rather than inventing content
- Video-frame screenshots are usually blocked — diagrams are redrawn from transcript + companion code instead (labeled when they go beyond the video)
- One video = one course; playlists are done one video at a time

## Credits

Course template and design system descend from [zarazhangrui/codebase-to-course](https://github.com/zarazhangrui/codebase-to-course). Generated courses credit their video authors prominently and label anything beyond the video as a course supplement.
