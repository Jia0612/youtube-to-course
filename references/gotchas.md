# Gotchas — Common Failure Points

> **When to read this:** During Phase 3 (writing module HTML) and Phase 4 (review). Check every one of these before considering a course complete.

These are real problems encountered when building courses. Check every one before considering a course complete.

## Article-specific gotchas

### Incomplete Fetch → Hallucinated Content
The #1 risk of this skill. If the article fetch fails, truncates, or returns only part of the content, NEVER fill the gaps from memory or general knowledge — that produces a course that misattributes ideas to the author. **Fix:** stop, tell the user exactly what couldn't be fetched, and ask them to paste the missing content. A shorter honest course beats a complete fabricated one.

### Over-Quoting
Long verbatim passages from the article are a copyright problem and a teaching problem (quoting is not teaching). **Fix:** max 2 sentences per direct quote, always attributed; everything else retold in your own words, substantially shorter. Before shipping, scan modules for quote blocks that run longer than 2 sentences.

### Retelling Voice (the "executive summary" failure)
A module that faithfully condenses the article section-by-section reads like a book report, not a course. Symptoms: no opening scenario, no metaphor, claims presented in the article's original order with no exercises. **Fix:** every module opens with a scenario, teaches through metaphor + idea↔plain-language blocks, and ends with an application quiz. If a module could be pasted into a "summarize this article" answer, rewrite it.

### Doctored Quotes
Trimming a quote mid-sentence, splicing two sentences together, or "improving" the author's wording — then presenting it in quotation marks. **Fix:** quotes are verbatim or they're paraphrases labeled as paraphrases. Never in-between.

### Mixed-Language Typography
When the course language differs from the article's (e.g., Chinese course, English article), quotes render in the original with a translation underneath. Check that: the original + translation pair stays visually grouped, long English sentences wrap cleanly inside dark panels (`white-space: pre-wrap`), and tooltips define terms in the course language.

### Bloated Orientation Module
Module 1 growing past 5 screens, or the same claim (e.g. "demos are easy, products are hard") appearing on multiple screens as a scenario, a quote block, AND an analogy timeline. Orientation is a briefing, not an essay: each fact — authors, coverage, thesis — gets exactly one screen, decorative stat cards get none, and a claim worth keeping survives as one sentence, not a screen. **Fix:** cap module 1 at 3-5 screens; if two screens argue the same point, keep the stronger one and reduce the other to a single sentence or delete it.

### Forced Metaphor on Factual Content
Draping a metaphor over module 1's orientation content ("the authors are six old sea captains…") or any other purely factual section. A metaphor serves a concept the learner needs intuition for; when the content is facts (who wrote this, what it covers, the thesis), state the facts. A metaphor that doesn't earn its place is worse than none. **Fix:** module 1 gets no metaphor; elsewhere, if a metaphor could be swapped for a different topic's course without changing a word, it's a crutch — cut or replace it.

### English Too Hard for Non-Native Readers
English-language courses drifting into fancy vocabulary and long sentences. **Fix:** common words except technical terms (terms keep tooltips), short sentences, active voice. Spot-check after writing: any non-term sentence a non-native speaker would stumble on gets rewritten.

### Outside Knowledge Creep
Adding newer developments, personal opinions, or claims from other sources without flagging them. The learner must always be able to tell "the article says X" from "background: X means...". **Fix:** supplements are limited to plain-language definitions of terms the article uses but doesn't explain, and are framed as background, never as the article's claims.

## Build & design gotchas (inherited from codebase-to-course — all still apply)

### Tooltip Clipping
Panels use `overflow: hidden` for text wrapping. If tooltips use `position: absolute` inside the term element, they get clipped by the container. **Fix:** Tooltips must use `position: fixed` and be appended to `document.body`. Calculate position from `getBoundingClientRect()`. This is already handled by `main.js` but is the #1 bug that appears in every build.

### Truncated Tooltip Definitions
A straight double quote (`"`) inside a `data-definition` attribute ends the attribute early — the tooltip silently shows only the text before the first inner quote. **Fix:** use curly quotes (“ ”, 「」) or `&quot;` inside definitions, never `"`. Before shipping, grep the built HTML for definitions that look suspiciously short or end mid-phrase.

### Misaligned Source↔Interpretation Columns
Building an idea↔plain-language block as two independent columns means the sides drift apart as soon as any line wraps — the learner reads an interpretation next to the wrong quote. **Fix:** use the paired-row markup (`<pre class="tl-code">` + `<p class="tl-text">` pairs as direct grid children) so each interpretation is grid-locked to its own source chunk. Related: never wrap source lines in `display: block` elements while also separating them with newlines inside a `pre-wrap` block — that double-spaces the text.

### Not Enough Tooltips
The most common failure is under-tooltipping. Zero-background learners don't know terms like RAG, token, fine-tuning, eval, inference, embedding, or even product names the article drops casually. **Rule of thumb:** if a term wouldn't appear in everyday conversation with a non-technical friend, tooltip it. Err heavily on the side of too many.

### Walls of Text
The course looks like a textbook instead of an infographic. This happens when you write more than 2-3 sentences in a row without a visual break. Every screen must be at least 50% visual. Convert any list of 3+ items into cards, any sequence into step cards or flow diagrams, any claim explanation into an idea↔plain-language block.

### Recycled Metaphors
Using "restaurant" or "kitchen" for everything. Every module needs its own metaphor that feels inevitable for that specific concept. If you catch yourself reaching for the same metaphor twice, stop and find one that fits organically.

### Quiz Questions That Test Memory
Asking "What does RAG stand for?" or "Which company did the article cite?" — those test recall, not understanding. Every quiz question should present a new scenario and ask the learner to *apply* the article's advice.

### Scroll-Snap Mandatory
Using `scroll-snap-type: y mandatory` traps users inside long modules. Always use `proximity`.

### Module Quality Degradation
Trying to write all modules in one pass causes later modules to be thin and rushed. Build one module at a time and verify each before moving on. For long articles, use the parallel path with module briefs.

### Missing Interactive Elements
A module with only text and quote blocks, no interactivity. Every module needs at least one of: quiz, flow animation, group chat, drag-and-drop, concept map. These aren't decorations — they're how learners actually process information.
