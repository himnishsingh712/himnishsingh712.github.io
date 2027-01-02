# Cutouts v1
Approved release · AI Field Notes includes six build diaries (including Brand Twin Studio), a verified handoff exercise, a GEO comparison and a comparison playbook. All three first implementations passed eight checks. Codex needed a second launch with verified HTML on standard input after the first file read failed. Claude and Gemini were not rerun. Test copies stay local. No changes to the six print layers.
Static site for GitHub Pages. The Lab shares the main stage with five work projects. Each destination adds a graphic layer to a session-only print. Personal Builds and About use the same accessible detail view. No visitor account or external API.

## 2 January 2027 · contact line, at-a-glance boxes and fixes
The homepage shows "PGDM, MICA 2025–27" with Email and LinkedIn under the name, using the same details as About. Nine project pages open with an At a glance box (what it does, one result, one limit) drawn from each project's published evaluation and limits. The scorecards are unchanged below it. The editor now loads the same projects.js version as the homepage, and check.mjs fails if they differ. The GEO card screenshot was recaptured from the live demo. The Island, Campus and Kalga demos show a still, a plain explanation and a link back when the browser cannot create a WebGL context. The GEO "Median per case" tile was removed. The local preview server now serves Kalga and the fallback script. Checked with check.mjs and a DOM run of the brand, GEO, health and export pages and all three demos without WebGL. Visual check on a real phone and desktop is pending owner review.

## 28 December 2026 · V2 and V3 comparison
Nine projects now show before and after results on the same inputs. Robustness rose from 48/72 to 72/72 and task checks from 48/72 to 68/72. The four remaining misses concern out-of-plane projection. The original engineering cases moved from 360/360 to 359/360 because Brand Governance now requires a claim assessment for clearance. A revised fixture is identified separately. The earlier live benchmarks and CrowdRead remain separate. Both Civilisation demos now have larger mobile controls. Campus also has an expanded journal.

## 28 December 2026 · Stress tests and V3 review
Nine review entries now lead with L2 robustness and L3 task checks. Each shows eight cases per level, individual expectations, observations, limits and three proposed V3 steps. Across the two repeat runs, 48/72 cases passed at each level. These are scoped scenarios, with synthetic inputs and browser tasks. No production accounts or fresh model generations were used. The earlier Brand and Commerce live evidence is separate. The fixture audit corrected Onion event order and HimFit forecast handling. All V3 changes remain proposals. Owner approved publication of the scorecards.

## 28 December 2026 · Evaluation review
Seven additional project views include 40 local cases each, with category scores, observed timings, scope limits and interview questions. The evaluation bullet opens the evidence in all nine implemented projects. Earlier builds were available for HimFit, Prep Only and the two Civilisation demos. The four concept entries remain unscored. This review proposes Onion as a Lab entry and updates AI Council to In development based on its runnable verdict engine. No private inputs or suite source are included. The six print layers are unchanged. Approved with the evaluation release.

## 28 December 2026 · Level-2 live stress benchmarks
Added unfiltered **Level 2 Live Production Benchmarks & Honest Gaps** inside both `commerce` (10 live Indian D2C brands: 6/10 HTTP 200, 4/10 live Gemini 503 spikes, 24/100 homepage avg, ±23-pt cross-model spread) and `brand` (5 live Stage 1 extractions: 3/5 direct, 2/5 disambiguated exposing Zomato Portugal & raw Q9589 bug; 4/4 Stage 2 directional pass, 0-pt same-model spread, 1/6 Microlink screenshots). Bumped `stories.js` and `viewer.js` to `?v=notes6`.

## 28 December 2026 · Evals & System Decisions section
Added a reusable **Evals & System Decisions** section inside project reading views (`src/viewer.js`, `src/stories.js`, `src/style.css`) and populated it for both `commerce` (Agentic Commerce Engine) and `brand` (Brand Twin Studio) using real 40-case eval benchmarks (`62.5% → 100%`, `+37.5%`), model routing, free-tier & paid-scale cost/latency, v1→v2 incident fixes, and PM-vs-AI decision ownership. Added an Agentic Commerce build diary to AI Field Notes (`src/site.js`) and bumped asset query parameters to `?v=notes5`.

## 28 December 2026 · Agentic Commerce Engine
Published `commerce` (Agentic Commerce Engine v2 — India-first `₹ INR` Website → Agentic AI Preview, live at `https://agentic-commerce-eosin.vercel.app/`) as `Ready` with 3 deterministic pillar scores (AI Readability, Navigability, Shoppability), side-by-side Current vs Agentic AI website preview with highlighted diffs, Indian D2C presets, verified-only `INR` Schema.org JSON-LD patch, and a localized `₹` Store A vs Store B shopper race. Bumped `projects.js` and `stories.js` cache query to `?v=notes4` in both `index.html` and `manage.html`.

## 28 December 2026 · audit fixes
A full audit of the site found eight defects. Seven are fixed and published.

- `src/flow.js` — the homepage thread animation threw on its first frame and never started, on the live site and locally. `draw()` ran before the `ResizeObserver` had sampled the path, so it indexed an empty array, and the throw killed the `requestAnimationFrame` loop permanently. `draw()` now returns early until the samples exist. Verified animating at 320, 390, 1024 and 1440 pixels with no console errors.
- `demo/island/index.html`, `demo/campus/index.html` — neither demo had any link back to the site, so a visitor who opened one had to use the browser's back button. Both now carry a "← Portfolio" link in the header card, pointing at `../../#project/civilisation`, matching the GEO demo's existing pattern. The link collapses to the arrow alone below 840 pixels and keeps a 44-pixel touch target.
- `src/viewer.js` — the enlarged screenshot opened scrolled to the far left, which on a narrow screen showed only the source capture's empty page margin. The zoom view now centres itself horizontally when it opens.
- `manage.html` — the editor loaded `src/projects.js?v=stories1` while `index.html` loaded `?v=notes2`, so the editor could read a stale registry from the browser cache and quietly discard newer entries. Both now use `?v=notes2`.
- `manage.html` — the page's Content-Security-Policy omitted `'self'` from `img-src`, so an existing approved cover could never be previewed. Added.
- `manage.html` — a screenshot could be saved with blank or whitespace-only alt text, producing a `projects.js` that fails `scripts/check.mjs`. The editor now refuses to continue and focuses the field, and trims the text it saves.
- `demo/island/assets/index-CS4_czqe.css`, `demo/campus/assets/index-Db0gBbJm.css` — the island demo's header overflowed the viewport at 390 pixels and clipped the "God powers" control. A small override block, appended after the generated rules and marked as such, narrows the pace selector and the tool buttons below 440 pixels. The header now ends inside the viewport.

Not fixed: the campus demo has no journal Expand control, while the island demo has one. The campus bundle contains no reference to it in either its JavaScript or its stylesheet, so the feature was added to the island app after the campus snapshot was built. Adding the button to the HTML would produce a control that does nothing. Fixing it properly requires rebuilding the campus demo from its source project, which is not in this repository.

`node scripts/check.mjs` passes: 12 projects, 1956 nonempty routes, minimum palette contrast 7.88:1. The owner reviewed the local preview and approved publishing on 28 December 2026.

## 26 December 2026
Updated `brand` (Brand Twin Studio, live at `https://brand-governance-seven.vercel.app/`) with Stage 2 live URL/screenshot auditing, short video/reel support, verbatim voice anchors, prioritized layer-mapped governance fixes, and a matching Build Diary in AI Field Notes (`src/site.js`). Bumped asset cache query to `?v=notes2` in `index.html`.

## 24 December 2026
The registry includes optional Built, Key decision, In progress and Planned notes. AI Civilisation has private island and campus prototypes in development. AI Market Simulation is planned as additional work below the five featured projects. The Lab remains the sixth print destination. Kinetic Lab is in development. GEO, Brand Digital Twin & Campaign Engine (`brand`, verified at `https://brand-governance-seven.vercel.app/`), HimFit and Prep Only are ready. Other entries remain planned.

Check the registry against the latest approved evidence before release. Changes require owner review. See README for the cross-tool workflow.

## Full-screen project stories · approved release
Twelve entries have individual fragment links. The four built projects have decision notes. Concept pages describe proposed tests. The private movement project stays at validation status. The About view and homepage introduce the consumer behaviour focus. The six-piece print interaction is unchanged.

The GEO example renders the existing report against fictional answers. Both WebGL demos use a generated cast and separate browser saves. The personal apps link to their existing public hosts. Their practice views use fictional numbers and examples. The only personal app captures are public entry screens. There is no account data or live inference in these examples.

Checked local Edge at 320, 390, 1024 and 1440 pixels, direct links, screenshots, keyboard and reduced motion, sample interactions, editor and SVG output. The GEO comparison table scrolls independently on narrow screens. The owner approved the full layout, public demo builds, seven screenshots and Market Simulation for release. No private application data is part of this release.

## Kalga Valley · civilisation
The Civilisation page now offers a third playable world. Kalga follows 19 fictional travellers through a 21-day winter rescue scenario. The standalone build uses generated characters, local saves separate from Island and Campus, and no roster service. Geography credits and the Three.js license are included. The previous comparison still covers only Island and Campus.

Verified the launch link, keyboard play and pause, journal, fictional cast and saved timeline after reload at 320, 390 and 1280 pixels in headless Edge. Four simulation tests passed. The existing registry, comparison, reduced-motion and SVG checks passed. Physical phone testing remains open.

## 29 December 2026 · Onion, sharing and V3 follow-up
Onion is Ready in The Lab. It links to the standalone reader and describes device-specific notes and paired activity. The homepage serves a 1200 × 630 Open Graph and large-card image drawn from the six portfolio motifs. The footer opens #changelog. The single-page site uses one sharing card for all fragment links. No social posts, visitor tracking or remote assets were added.

The original 144 L2/L3 cases passed twice after the Kinetic Lab update. Four synthetic angles were withheld. The original V3 result was 140/144. The same-input L1 comparison stays at 359/360 because Brand requires evidence. Its revised 40/40 run is separate. Added HimFit wake-date and Council citation fixture results. Human testing remains open.

## 29 December 2026 · mandate
Added Mandate to The Lab as Planned. The concept is a real-brand decision simulator starting with a proposed Indian skincare case. No implementation, demo or results are claimed. The six print layers are unchanged.

## Portfolio review · 2 January 2027

Prepared a review of the five-section project layout with separate evaluations and cost disclosures. The review places Mandate on the main board as Planned and moves Autonomous AI Civilisation into The Lab. Both retain their existing project links. Mandate’s evaluation describes the proposed first case. The public listing has no runnable Mandate demo.
