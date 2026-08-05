# Content Philosophy

> This file is shared across the -to-course family. For youtube-to-course, read "article" as "the video / its transcript evidence index".

> **When to read this:** During Phase 2.5 (writing module briefs) and Phase 3 (writing module HTML). These principles guide every content decision — what to show, how to explain it, and how to test understanding.

These principles are what separate a great course from a summary with pictures. They should guide every content decision:

### Show, Don't Tell — Aggressively Visual
People's eyes glaze over text blocks. The course should feel closer to an infographic than a textbook. Follow these hard rules:

**Text limits:**
- Max **2-3 sentences** per text block. If you're writing a fourth sentence, stop and convert it into a visual instead.
- No text block should ever be wider than the content width AND taller than ~4 lines. If it is, break it up with a visual element.
- Every screen must be **at least 50% visual** (diagrams, quote panels, cards, animations, badges — anything that isn't a paragraph).

**Convert text to visuals:**
- A list of 3+ recommendations → **cards with icons**
- A sequence of steps or a decision chain → **flow diagram with arrows** or **numbered step cards**
- Competing approaches or tensions in the article → **group chat visualization** (personified concepts) or **side-by-side columns**
- Explaining what the author means → **idea↔plain-language block** (not a paragraph *about* the claim)
- A case study with numbers → **stat badges or a highlight card**, not a prose retelling

**Visual breathing room:**
- Use generous spacing between elements (`--space-8` to `--space-12` between sections)
- Alternate between full-width visuals and narrow text blocks to create rhythm
- Every module should have at least one "hero visual" — a diagram, animation, or interactive element that dominates the screen and teaches the core concept at a glance

### Idea ↔ Plain-Language Blocks
The signature teaching tool (replaces codebase-to-course's code↔English translation). Side-by-side paired rows using the same markup as the code↔English pattern in `references/interactive-elements.md` (`.tl-code` / `.tl-text` grid pairs):

- **Left panel (source side, dark IDE-style):** the article's claim. Either a short verbatim quote (≤2 sentences, with a translation underneath when the article's language differs from the course language), or a tight paraphrase explicitly labeled as a paraphrase. Always name the section of the article it comes from.
- **Right panel (interpretation side):** plain-language interpretation — what the author is really saying, why it matters, plus one concrete everyday example.

**Critical: quotes are sacred.** Never alter, trim mid-sentence, or "improve" a verbatim quote. If a passage is too long to quote, paraphrase it and label it as a paraphrase — never present edited text as the author's words. The learner should be able to open the article and find the exact sentence.

**Critical: No horizontal scrollbars.** Use `white-space: pre-wrap` so long quotes wrap instead of scrolling.

### Fidelity & Quotation Discipline
- The article is the source of truth. Supplement only with background needed to understand a term the article uses without explaining (a plain-language definition of RAG, a one-line explainer of what an eval is). Never present outside knowledge, newer developments, or your own opinions as the article's claims.
- Direct quotes: **at most 2 sentences per quote**, always attributed. All other content is retold in your own words, substantially shorter than the original.
- Retelling means *transforming*: reorder around scenarios, compress, add metaphors and examples. If a module could pass as an executive summary of the article's section, it's a failure — rewrite it.
- The course prominently credits the author(s) and links to the original in module 1.

### Plain English (English-language courses)
When the course language is English, write for non-native readers. Prefer the common word ("use" not "utilize", "start" not "commence", "enough" not "sufficient"), keep sentences short, one idea per sentence, active voice. Technical terms are exempt — never water them down; they get glossary tooltips instead. After drafting a screen, reread it as someone with school-level English: any sentence that makes them stumble gets rewritten.

### One Concept Per Screen
No walls of text. Each screen within a module teaches exactly one idea. If you need more space, add another screen — don't cram.

### Metaphors First, Then Reality
Introduce every new concept with a metaphor from everyday life. Then immediately ground it: "In the article's terms, this is..." The metaphor builds intuition; the article grounds it.

**Critical: No recycled metaphors.** Do NOT default to "restaurant" for everything — that's the #1 crutch, and generic map/voyage/journey framing ("this article is a treasure map / the authors are captains charting the waters") is the same crutch wearing a hat. Each concept deserves its own metaphor that feels natural to *that specific idea*. RAG is an open-book exam versus a closed-book exam. Evals are a driving test for your product. Prompt engineering is writing a really good briefing memo for a new assistant. Pick the metaphor that makes the concept click, not the one that's easiest to reach for. If you catch yourself using "restaurant" or "kitchen" more than once in a course, stop and rethink.

**Module 1 gets metaphors too.** An older version of this rule said "module 1 = factual orientation, no metaphor" — in practice that produces a jargon-bombed opening screen (five undefined terms in one sentence, each hoping a tooltip will save it). Module 1 still states its facts plainly (author, credibility, source, course map), but any *concept preview* in module 1 follows the same deed-first style as every other module.

### The Zero-Background First-Screen Rule (non-negotiable)

Learned from real user feedback: a zero-background learner opened a course and bounced off the very first sentence.

- **Deed first, name second.** Explain what a thing *does* — with a metaphor or scenario — BEFORE giving its technical name. Bad: "micrograd is an autograd engine implementing backpropagation: it computes the gradient of the loss w.r.t. every weight." Good: "It's a blame-tracing machine: when the result is wrong, it walks the computation backwards and hands every number a note — 'nudge up', 'nudge down', 'you didn't matter'. The formal name for this is *backpropagation*."
- **One new term per screen, in a planned order.** Sequence the vocabulary across modules. A term that belongs to module N must not be casually pre-spent in module N−2; if it must appear early, attach a one-line plain gloss in parentheses right there.
- **Tooltips are for review, not first teaching.** If the learner must hover five tooltips to parse one sentence, the sentence has failed — rewrite the sentence instead of adding a sixth tooltip.
- **Give each core term a formal naming moment.** After the intuition is built, name it explicitly: "this number now gets its official name: *gradient* — that's what `.grad` is short for."
- **Titles and nav labels: plain language first**, technical name second ("How blame flows backwards — the chain rule").

### Learn by Scenario
Open every teaching beat with a situation the learner could plausibly face: "Imagine you've built an AI customer-service bot, and users complain it confidently invents return policies..." Then bring in the article's advice as the answer to that situation. This works because it gives the learner a *problem to care about* before handing them the solution — the article's claim lands as a rescue, not a lecture.

### Make It Memorable
Use "aha!" callout boxes for the article's most transferable insights. Use humor where natural (not forced). Give concepts personality — competing approaches are "characters" with agendas, not bullet points.

### Glossary Tooltips — No Term Left Behind
Every domain term (RAG, fine-tuning, token, hallucination, eval, etc.) gets a dashed-underline tooltip on first use in each module. Hover on desktop or tap on mobile for a 1-2 sentence plain-language definition. The learner should never have to leave the page to Google a term.

**Be extremely aggressive with tooltips.** If there is even a 1% chance a layperson doesn't know a word, tooltip it. This includes acronyms (ALWAYS tooltip acronyms on first use), product/company names the learner might not know, and field jargon the article treats as obvious.

**The vocabulary IS the learning.** Each tooltip should teach the term in a way that helps the learner USE it — e.g., "An **eval** is an automated test for AI quality — a fixed set of questions you run against your AI every time you change something, to catch regressions. You'd say: 'let's add this failure case to our evals.'"

**Cursor:** Use `cursor: pointer` on terms (not `cursor: help`).

**Tooltip overflow fix:** Containers with `overflow: hidden` will clip tooltips. The tooltip JS must use `position: fixed`, coordinates from `getBoundingClientRect()`, and append to `document.body`. Already handled by `main.js`.

### Quizzes That Test Application, Not Memory

The goal is practical application — being able to *use* the article's advice on a new problem, not recite it.

**What to quiz (in order of value):**
1. **"What would you do?" scenarios** — a new situation, learner applies the article's advice. e.g., "Your AI product's answers are outdated. Per the article, which lever do you reach for first?" This is the gold standard.
2. **Diagnosis scenarios** — "A team's LLM feature failed in production this way. Which of the article's warnings did they ignore?"
3. **Decision/tradeoff questions** — "You have $10k and two weeks. Per the article's priorities, what do you build first, and why?"
4. **Ordering exercises** — "Put these steps in the order the article recommends" (drag-and-drop works well here).

**What NOT to quiz:**
- Definitions ("What does RAG stand for?") — that's what tooltips are for
- Attribution recall ("Which company did the article cite for X?") — nobody needs to memorize that
- Anything answerable by scrolling up and copying — that tests scrolling, not understanding

**Quiz tone:**
- Wrong answers get encouraging, non-judgmental explanations that teach something new ("Not quite — here's the trap...")
- Correct answers get brief reinforcement of the underlying principle ("Exactly! This works because...")
- Never punitive, never score-focused. No "You got 3/5!" — the quiz is a thinking exercise, not an exam

**How many quizzes:** One per module, placed at the end after the learner has seen all the content. 3-5 questions per quiz. Each question should make the learner pause and *think*.

**Deciding what's worth quizzing:** Quiz what would help someone in practice — applying the advice, catching the failure modes the article warns about, making the tradeoffs it discusses. If a concept won't change what the learner *does*, it's not worth quizzing.
