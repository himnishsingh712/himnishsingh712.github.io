// Registry order sets the print sequence. See README.
const projects = [
  {
    "id": "geo",
    "category": "work",
    "status": "Ready",
    "title": "GEO Intelligence Platform",
    "lines": [
      "GEO",
      "Intelligence",
      "Platform"
    ],
    "utility": "Does your brand show up when someone asks AI what to buy?",
    "summary": "A customer asks an AI assistant for a sunscreen. Your brand makes the list once, disappears on the next try and shows up third in another answer. Which screenshot do you take to the marketing team?",
    "done": "I built Prominence to group answers by buying question and engine. The report counts brand mentions, compares competitors and lists the domains cited. Open an answer to see which words counted as a mention.",
    "decision": "I kept the individual replies beside the aggregate. The report shows how many prompts went into each rate and estimates a range by resampling prompts. A marketer can check how much weight a small difference deserves.",
    "planned": "I want to check when a change in visibility survives a second set of buying questions. That would help separate a useful signal from a lucky choice of prompts."
  },
  {
    "id": "brand",
    "category": "work",
    "status": "Ready",
    "title": "Brand Digital Twin & Campaign Engine",
    "lines": [
      "Brand Digital Twin",
      "& Campaign Engine"
    ],
    "utility": "What should stay consistent when a campaign changes channels?",
    "summary": "A campaign goes from an agency brief to a social caption to a retailer banner. The offer survives, but the tone and the promise can drift at every handoff.",
    "done": "Built a Brand Twin and Campaign Governance studio that compiles a 7-Layer Brand Twin from a brand name, URL or deck and audits live campaign URLs, static comps, short videos or copy against it. Scoring, drift deltas, threshold flags and batch spread run deterministically in TypeScript.",
    "decision": "Raw CSS scraping gave Nike a video-player font and literal extraction left key layers blank. I added rendered screenshots, filtered CSS tokens, a Verified versus Synthesized provenance model and deterministic TypeScript scoring so text-only comps stay Not Evaluated instead of guessed.",
    "planned": "Compare three channel adaptations with a human brand reviewer. Count missed changes to the promise separately from harmless writing preferences.",
    "url": "https://brand-governance-seven.vercel.app/"
  },
  {
    "id": "civilisation",
    "category": "work",
    "status": "In development",
    "title": "Autonomous AI Civilisation",
    "lines": [
      "Autonomous",
      "AI Civilisation"
    ],
    "utility": "When food runs low, who shares, who trades and who holds out?",
    "summary": "Nineteen strangers arrive in a town with twelve houses. There is food on the shelves, but nobody owns the supermarket. I wanted to see who would cooperate once a bed or a meal became scarce.",
    "done": "Residents weigh hunger, fatigue, personality and past encounters. The island has finite supplies. The provisional campus allows deliveries. In Kalga Valley, 19 friends stranded by snow can search for a missing traveller or share a warm room. All three scenarios use algorithmic autonomy.",
    "decision": "Early updates told me that residents fought or made peace. I cut routine notifications and tied the journal to actual decisions. In the captured run, Resident 11 challenged Resident 18 over a room at Mango Court. The claimant refused to share. Trust fell on both sides.",
    "current": "In early winter runs, the same people kept falling ill. I let neighbours share a heated room and adjusted when residents return to work. I ran 20 simulations to check how often people still needed care at rescue.",
    "planned": "I want to compare runs with the same starting personalities and change just one constraint at a time. The island and campus already differ in several ways, so one run cannot explain the effect of deliveries alone."
  },
  {
    "id": "commerce",
    "category": "work",
    "status": "Ready",
    "title": "Agentic Commerce Engine",
    "lines": [
      "Agentic",
      "Commerce Engine"
    ],
    "utility": "How does a store change when the shopper is an AI agent?",
    "summary": "Two stores can sell the same product and describe delivery, returns and variants in completely different ways. Can a shopping agent recognise which offer meets a buyer’s actual constraints?",
    "done": "Built an India-first (INR) tool where you paste any D2C product link to get deterministic AI Readability, Navigability and Shoppability scores, a side-by-side Current vs Agentic AI website preview with highlighted diffs, a verified-only Schema.org patch, and a live ₹ Store A vs Store B test.",
    "decision": "Replaced a complex USD slider lab with a single URL bar built for Indian e-commerce realities like hidden COD fees, pincode delivery walls and unboxing-video return clauses. One isolated Gemini call drives the preview while TypeScript computes all scores and blocks fabricated facts.",
    "planned": "Benchmark fifteen live Indian D2C product pages across skincare, audio and coffee to see which missing policy detail causes the biggest AI checkout drop-off.",
    "url": "https://agentic-commerce-eosin.vercel.app/"
  },
  {
    "id": "market-simulation",
    "category": "work",
    "status": "Ready",
    "title": "AI Market Simulation",
    "lines": [
      "AI Market",
      "Simulation"
    ],
    "utility": "Would two audiences read the same ad differently?",
    "summary": "A billboard can make perfect sense to the team that wrote it and leave a passer-by with an entirely different promise. Could a simulated audience expose that gap early?",
    "url": "https://ai-market-simulation.vercel.app/",
    "done": "Built CrowdRead (INR), where a brand drops any ad copy or poster, enters or auto-suggests 2–4 Ideal Customer Profiles, and runs a modeled synthetic crowd of 100 or 1,000 people to compare ICP traction visually — with isolated A/B testing and a Human Reality Check.",
    "decision": "Rebuilt v1 after its 6 fixed generic personas felt too complex. One Gemini call now reads 3 buyer archetypes per ICP while a seeded stratified TypeScript engine models the 100/1,000 crowd deterministically, cutting repeatability variance to 2% and fixing all three v1 live gaps.",
    "planned": "Calibrate crowd mixture weights against 20–30 blind real Indian buyer reactions, add Devanagari urgency checks, and add paid multi-provider failover for free-tier 503 bursts."
  },
  {
    "id": "export",
    "category": "lab",
    "status": "Planned",
    "title": "Autonomous Export Opportunity Agent",
    "lines": [
      "Autonomous Export",
      "Opportunity Agent"
    ],
    "utility": "Which export leads deserve a closer look?",
    "summary": "A distributor can look like an attractive lead because it sells the right category while having no evidence of buying from private-label suppliers.",
    "planned": "Compare a small hand-reviewed list with an automated shortlist. Investigate the false positives before considering any outreach."
  },
  {
    "id": "multiverse",
    "category": "lab",
    "status": "Planned",
    "title": "Multiverse Machine",
    "utility": "One decision, several fictional realities.",
    "summary": "How much of a story changes because of one choice, and how much changes simply because a storyteller starts over?",
    "planned": "Test whether readers can trace a later difference back to that first choice."
  },
  {
    "id": "council",
    "category": "lab",
    "status": "In development",
    "title": "AI Council",
    "utility": "What would a room full of AI agents disagree about?",
    "summary": "A team can agree quickly because the first confident answer anchors the discussion. Would independent first opinions expose assumptions?",
    "planned": "Compare the reasons given before and after discussion and check which objections relied on evidence.",
    "done": "A local verdict engine separates missing replies, abstentions and disagreements. An unresolved fatal objection can stop a recommendation.",
    "current": "Testing decisions on synthetic inputs before evaluating a live discussion."
  },
  {
    "id": "engine",
    "category": "lab",
    "status": "Planned",
    "title": "Generative Experience Engine",
    "utility": "From a prompt to something you can play.",
    "summary": "What makes an image feel like a place someone can explore?",
    "planned": "Test whether a first-time visitor discovers the interaction without written instructions."
  },
  {
    "id": "kinetic-lab",
    "category": "lab",
    "status": "In development",
    "title": "Kinetic Lab",
    "utility": "AI Movement Intelligence",
    "summary": "How much can a camera reliably tell someone about a movement? Technical validation is underway."
  },
  {
    "id": "onion",
    "category": "lab",
    "status": "Ready",
    "title": "Onion",
    "url": "https://onion-reading-room.vercel.app/",
    "utility": "How far do I want to follow an idea?",
    "summary": "Why does a refund feel like a gift? Onion starts with a question like this and lets you choose how deep to go. Read a short introduction, unpack the idea, explore a counterexample or follow the source.",
    "done": "V3 includes 60 readings and six book briefings, delayed recall prompts, offline access and bookmarks. Paired devices sync reading progress, feedback and bookmarks. Notes and collections stay on the device.",
    "decision": "Reading on a phone should still work when the laptop is closed. Onion saves locally first and shows how many activity records the cloud has confirmed.",
    "current": "The next test is whether readers can explain an idea in their own words a week later."
  },
  {
    "id": "mandate",
    "category": "lab",
    "status": "Planned",
    "title": "Mandate",
    "utility": "Paper trading for brand managers and CMOs.",
    "summary": "Your biggest competitor cuts prices. Do you follow, protect your margins or put the money into distribution? I want to practise decisions like these with a real brand, a simulated budget and a market that reacts.",
    "planned": "Start with Formula RX in Indian skincare. Separate public facts from financial assumptions, then follow a decision through sales, profit, market share and brand equity. Let the team disagree and give the player room to prove them wrong."
  },
  {
    "id": "health",
    "category": "personal",
    "status": "Ready",
    "title": "HimFit",
    "utility": "Did I train less this week, or did I just log it late?",
    "summary": "I sometimes write meals and workouts in a notebook and enter them later. That made a simple question surprisingly awkward. How much training did I actually do last week?",
    "url": "https://him-fit7.vercel.app/",
    "done": "HimFit brings food, nutrients, sleep, habits and training into one daily log. I can trace a nutrient total back to the foods behind it and compare training volume across weeks.",
    "decision": "When I log a Monday workout on Wednesday, counting it on Wednesday distorts the comparison. I kept the entry tied to the day it happened. Offline logging lets me record it before I have a connection.",
    "planned": "A useful next test would be a full month of logs. I would check how easy it is to distinguish an unlogged day from a rest day."
  },
  {
    "id": "prep",
    "category": "personal",
    "status": "Ready",
    "title": "Prep Only",
    "utility": "Which line on my CV will an interviewer challenge first?",
    "summary": "When a shortlist arrives, my CV, the job description and my company research are usually in different places. I need to decide which claim an interviewer is most likely to challenge.",
    "url": "https://placement-prep-alpha.vercel.app/",
    "done": "I built a workspace for placement preparation. I can organise company research, connect a role to CV points and practise follow-up questions before the interview.",
    "decision": "I organised preparation around the claims I might have to explain. A campaign result raises questions about the baseline, measurement and other possible causes. Keeping those questions near the claim makes rehearsal specific.",
    "planned": "I would test whether revisiting the weakest answer after a mock interview helps me prepare for the next round."
  }
]
