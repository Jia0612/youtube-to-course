# YouTube Sourcing Playbook

> **When to read this:** Phases 1–3 (getting chapters, transcript, companion code, screenshots). Everything here was verified in practice (2026-08); route availability may drift — re-verify with the completeness checks, not by eyeballing page length.

## Chapters & metadata (built-in browser)

1. Navigate to the watch page. YouTube is an SPA: `read_page` often returns empty — use `javascript_tool` instead.
2. Click the description expander, then read `ytd-watch-metadata #description-inline-expander` innerText. Karpathy-style videos list a full `Chapters:` timeline plus companion links (notebooks, repos, exercises) — capture all of it.
3. Record: video title, author, length, upload age, URL.

## Transcript routes

**Dead ends (tested — do not retry):**
- `youtubei/v1/get_transcript` → HTTP 400 for unauthenticated embedded sessions (the transcript panel spinner never resolves).
- `api/timedtext` baseUrl from `ytInitialPlayerResponse.captions` → HTTP 200 with empty body.

**Working route:** `https://youtubetotranscript.com/transcript?v=<id>`
- Wait through the interstitial (~5s). Segments: `span.transcript-segment[data-start]` — typically thousands for a long lecture.
- Extract in ONE JS pass into `window.__tx = [{t, txt}]`, then read it out in chapter-sized chunks (a 30–45s timestamp marker every chunk keeps evidence timestamps precise).
- Alternative sites exist (kome.ai, notegpt, youtube-transcript.io) — apply the SAME completeness checks to any of them.

## Completeness checks (mandatory before trusting any transcript)

```
first segment t ≈ 0
last segment t ≈ video length (within ~30s)
zero non-monotonic timestamps
max gap between segments: flag anything > 2 minutes
every description chapter falls inside covered time
record: source site, fetch date, caption language (usually en auto-generated)
```

Auto-captions have no punctuation and garble proper nouns ("micrograph/micro crab" = micrograd, "10h" = tanh, "jaxx" = JAX, "kapedia" = Wikipedia). Fix by context in your evidence notes and flag the fix. Numbers spoken aloud are lossy ("6.88 etc") — take exact constants from the companion notebook, never from captions.

## Companion materials

- Fetch raw files with curl (`raw.githubusercontent.com/...`), not WebFetch summaries — you need exact code.
- Record commit SHAs via the GitHub API (`/repos/<o>/<r>/commits?path=...&per_page=1`). The repo's master may postdate the video by years — that's why the stage labels exist (`as typed in the video` / `notebook final` / `repo version` / `trimmed for display`).
- Notebooks: extract code cells with a 10-line python json pass; cell order ≈ video order and is the ground truth for "what the final teaching code looks like". Authors sometimes leave errata notes in notebooks ("NOTE: in the video I incorrectly used...") — these are gold; surface them as labeled course supplements.

## Screenshots (fully degradable — never block on this)

Seeking is blocked in the embedded browser: `&t=` URL param is swallowed by SPA navigation, setting `video.currentTime` gets reset, `movie_player.seekTo()` gets reset. Try once cheaply; on failure abandon the WHOLE step and redraw visuals from transcript + companion code. Never embed video frames in the course anyway — all course visuals are redrawn inline SVG/CSS.

## Embedded-browser verification quirks

- Screenshot of a long page goes blank once scrolled past roughly one viewport (DOM is fine — `elementFromPoint` proves it). Workarounds: resize viewport tall (~2000px) and screenshot from the top; or `document.body.style.transform = translateY(-<y>px)` with scrollTop pinned to 0 (kill smooth scrolling first: `document.documentElement.style.scrollBehavior='auto'`); positioning drifts on very long pages — verify what's actually in frame with `elementFromPoint` before trusting a shot. When screenshots stay blank, fall back to DOM assertions; don't burn time.
- Local `file://` may be blocked — serve the course dir with `python3 -m http.server <port>` (check the port isn't already used by an older course server).
