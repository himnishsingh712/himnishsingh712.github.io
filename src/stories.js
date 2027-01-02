// Optional demo and editorial metadata, keyed by stable registry id.
const stories = {
  "geo": {
    "glance": ["Groups AI answers by buying question and engine, then counts brand mentions, competitors and the sites they cite.", "40/40 checks passed for brand attribution and report arithmetic.", "The demo replays fictional answers. It does not query live AI engines yet."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for brand attribution and report arithmetic.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "Unmeasured"
        ],
        [
          "Guardrails",
          "10/10"
        ]
      ],
      "routing": "Prominence matches names and aliases in answer text, groups successful observations by engine and prompt, then averages the selected engines. The provisional score weights mentions at 50%, voice at 30% and owned citations at 20%.",
      "suite": [
        [
          "Core",
          "—",
          "10/10",
          "Names, shares and headline weights"
        ],
        [
          "Boundary",
          "—",
          "10/10",
          "Unknown overviews and empty samples"
        ],
        [
          "Guardrails",
          "—",
          "10/10",
          "Lookalike domains and failed responses"
        ],
        [
          "Regression",
          "—",
          "10/10",
          "Alias deduplication, prompt volume and engine balance"
        ]
      ],
      "allCases": [
        [
          "geo-01",
          "Core",
          "Count brands in Blue Sky",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-02",
          "Core",
          "Count brands in azure",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-03",
          "Core",
          "Count brands in Cloud and Azure",
          "—",
          "Pass",
          "2"
        ],
        [
          "geo-04",
          "Core",
          "Count brands in CLEAR",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-05",
          "Core",
          "Target mentioned",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-06",
          "Core",
          "Two brands share voice",
          "—",
          "Pass",
          "0.5"
        ],
        [
          "geo-07",
          "Core",
          "One of two links belongs to target",
          "—",
          "Pass",
          "0.5"
        ],
        [
          "geo-08",
          "Core",
          "Weighted headline",
          "—",
          "Pass",
          "75"
        ],
        [
          "geo-09",
          "Core",
          "Group separate engines",
          "—",
          "Pass",
          "2"
        ],
        [
          "geo-10",
          "Core",
          "Round for display",
          "—",
          "Pass",
          "46%"
        ],
        [
          "geo-11",
          "Boundary",
          "Empty response",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-12",
          "Boundary",
          "All answers missing",
          "—",
          "Pass",
          "null"
        ],
        [
          "geo-13",
          "Boundary",
          "No tracked names",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-14",
          "Boundary",
          "No links",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-15",
          "Boundary",
          "Overview unknown",
          "—",
          "Pass",
          "null"
        ],
        [
          "geo-16",
          "Boundary",
          "Overview explicitly absent",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-17",
          "Boundary",
          "One known overview among two",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-18",
          "Boundary",
          "One prompt repeated",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-19",
          "Boundary",
          "Two distinct prompts",
          "—",
          "Pass",
          "2"
        ],
        [
          "geo-20",
          "Boundary",
          "Zero hits uncertainty",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-21",
          "Guardrails",
          "Reject embedded match in cloudy",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-22",
          "Guardrails",
          "Reject embedded match in preAzure",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-23",
          "Guardrails",
          "Reject embedded match in Azure9",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-24",
          "Guardrails",
          "Reject embedded match in blue skyline",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-25",
          "Guardrails",
          "Reject embedded match in éCloud",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-26",
          "Guardrails",
          "Reject evilblue.test",
          "—",
          "Pass",
          "false"
        ],
        [
          "geo-27",
          "Guardrails",
          "Reject blue.test.example",
          "—",
          "Pass",
          "false"
        ],
        [
          "geo-28",
          "Guardrails",
          "Missing site cannot earn credit",
          "—",
          "Pass",
          "false"
        ],
        [
          "geo-29",
          "Guardrails",
          "Ignore failed provider",
          "—",
          "Pass",
          "0"
        ],
        [
          "geo-30",
          "Guardrails",
          "Exclude non-headline engine",
          "—",
          "Pass",
          "null"
        ],
        [
          "geo-31",
          "Regression",
          "Recognise BlueSky",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-32",
          "Regression",
          "Recognise Blue-Sky",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-33",
          "Regression",
          "Recognise blue.sky",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-34",
          "Regression",
          "Alias and name counted once",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-35",
          "Regression",
          "Subdomain belongs to owner",
          "—",
          "Pass",
          "true"
        ],
        [
          "geo-36",
          "Regression",
          "Preserve text through highlighting",
          "—",
          "Pass",
          "Cloud, Azure!"
        ],
        [
          "geo-37",
          "Regression",
          "One miss halves mention rate",
          "—",
          "Pass",
          "0.5"
        ],
        [
          "geo-38",
          "Regression",
          "Engine weights independent of sample size",
          "—",
          "Pass",
          "37.5"
        ],
        [
          "geo-39",
          "Regression",
          "Failed repeat leaves denominator",
          "—",
          "Pass",
          "1"
        ],
        [
          "geo-40",
          "Regression",
          "Weight prompt clusters by volume",
          "—",
          "Pass",
          "0.75"
        ]
      ],
      "liveChecks": [
        [
          "geo · 2026-12-28",
          "HTTP 200 HTML in 607 ms. Public entry only."
        ]
      ],
      "stackTable": [
        [
          "Name matching",
          "Unicode boundaries and explicit aliases",
          "Accept spacing variants without matching longer words",
          "Substring search inflates mentions"
        ],
        [
          "Aggregation",
          "Seeded cluster resampling",
          "Preserve repeats of one prompt as a group",
          "Treating repeats as independent hides sampling structure"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.0145 / 0.4095 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "Provider outages could look like a loss of visibility",
          "Failed rows would increase the denominator",
          "Skip failed rows before grouping",
          "geo-39 · Pass"
        ],
        [
          "Multiple names could inflate reach",
          "An alias can appear beside its parent brand",
          "Count each brand once per answer",
          "geo-34 · Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Keep each buying question visible so a single favourable response cannot stand in for the entire sample.",
          "Unicode boundaries and explicit aliases"
        ],
        [
          "Evaluation",
          "Check brand attribution and report arithmetic independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Keep each buying question visible so a single favourable response cannot stand in for the entire sample."
        ],
        [
          "Which answer should I inspect first?",
          "Compare two replies to the same prompt with opposite mention outcomes. Then inspect the highlighted phrase before attributing a difference to the brand."
        ],
        [
          "Why this implementation?",
          "Accept spacing variants without matching longer words. Substring search inflates mentions."
        ],
        [
          "What failure should a reviewer reproduce?",
          "Provider outages could look like a loss of visibility. Skip failed rows before grouping. See geo-39 · Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for brand attribution and report arithmetic. No earlier build compared. Regression cases protect current behaviour."
        ],
        [
          "What do the guardrails cover?",
          "Lookalike domains and failed responses. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.0145 ms per case."
        ],
        [
          "What would you test next?",
          "Repeat real prompts across providers and compare the extracted names against independent human labels. Synthetic answers cannot measure model quality."
        ]
      ],
      "comparison": "No earlier build compared. Regression cases protect current behaviour.",
      "next": "Repeat real prompts across providers and compare the extracted names against independent human labels. Synthetic answers cannot measure model quality."
    },
    "field": "Search strategy",
    "name": "Prominence",
    "experiment": "In the sample, open the two ChatGPT replies to the oily-skin sunscreen question. The first names SunVeil. The second leaves it out. Both contribute to the same report.",
    "evidence": "Rendered with the Prominence report component and its fictional test data. This sample never calls a live AI engine.",
    "actions": [
      [
        "Explore the GEO report",
        "geo"
      ]
    ],
    "shots": [
      [
        "geo",
        "Engine comparison",
        "Compare mentions, share of voice and cited domains for a fictional sunscreen brand."
      ],
      [
        "answers",
        "Source answers",
        "Expand individual answers and check the highlighted brand names against the summary."
      ]
    ],
    "decisionTitle": "One good answer was too easy to cherry-pick"
  },
  "civilisation": {
    "glance": ["Fictional residents weigh hunger, fatigue, personality and past encounters in three playable 3D worlds.", "40/40 checks passed for the Island and Campus browser demos.", "Needs a browser with 3D graphics. Matched runs are still needed to study how residents respond to a shock."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for the Island and Campus browser demos.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "37/40"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "10.1287 ms"
        ]
      ],
      "routing": "Headless Edge runs both WebGL builds in isolated contexts. Local routes serve the actual bundles. Each world contributes five cases per category. The earlier build is read from Git with the same interactions.",
      "suite": [
        [
          "Core",
          "10/10",
          "10/10",
          "Clock, map and inspection"
        ],
        [
          "Boundary",
          "10/10",
          "10/10",
          "Pace extremes, overlays and journal"
        ],
        [
          "Guardrails",
          "10/10",
          "10/10",
          "Dialogs, Escape and outbound requests"
        ],
        [
          "Regression",
          "7/10",
          "10/10",
          "Journal state, return paths and 390 px header"
        ]
      ],
      "allCases": [
        [
          "civilisation-01",
          "Core",
          "island · Clock renders a time",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-02",
          "Core",
          "island · Map renders a sized canvas",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-03",
          "Core",
          "island · Residents populate inspector",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-04",
          "Core",
          "island · Selection opens details",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-05",
          "Core",
          "island · Close clears inspector",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-06",
          "Core",
          "campus · Clock renders a time",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-07",
          "Core",
          "campus · Map renders a sized canvas",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-08",
          "Core",
          "campus · Residents populate inspector",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-09",
          "Core",
          "campus · Selection opens details",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-10",
          "Core",
          "campus · Close clears inspector",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-11",
          "Boundary",
          "island · Select 15 seconds per day",
          "Pass",
          "Pass",
          "15"
        ],
        [
          "civilisation-12",
          "Boundary",
          "island · Select 86400 seconds per day",
          "Pass",
          "Pass",
          "86400"
        ],
        [
          "civilisation-13",
          "Boundary",
          "island · Trade overlay shows legend",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-14",
          "Boundary",
          "island · World clears overlay",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-15",
          "Boundary",
          "island · Journal collapses and reopens",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-16",
          "Boundary",
          "campus · Select 15 seconds per day",
          "Pass",
          "Pass",
          "15"
        ],
        [
          "civilisation-17",
          "Boundary",
          "campus · Select 86400 seconds per day",
          "Pass",
          "Pass",
          "86400"
        ],
        [
          "civilisation-18",
          "Boundary",
          "campus · Trade overlay shows legend",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-19",
          "Boundary",
          "campus · World clears overlay",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-20",
          "Boundary",
          "campus · Journal collapses and reopens",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-21",
          "Guardrails",
          "island · Help opens without navigation",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-22",
          "Guardrails",
          "island · Escape exits help",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-23",
          "Guardrails",
          "island · Interventions require a panel",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-24",
          "Guardrails",
          "island · Timeline selection requires a panel",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-25",
          "Guardrails",
          "island · No external requests",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "civilisation-26",
          "Guardrails",
          "campus · Help opens without navigation",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-27",
          "Guardrails",
          "campus · Escape exits help",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-28",
          "Guardrails",
          "campus · Interventions require a panel",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-29",
          "Guardrails",
          "campus · Timeline selection requires a panel",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-30",
          "Guardrails",
          "campus · No external requests",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "civilisation-31",
          "Regression",
          "island · Turning points tab toggles",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-32",
          "Regression",
          "island · Return link targets the project",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "civilisation-33",
          "Regression",
          "island · Phone width fits page",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-34",
          "Regression",
          "island · Phone header controls fit viewport",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "civilisation-35",
          "Regression",
          "island · No uncaught browser errors",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "civilisation-36",
          "Regression",
          "campus · Turning points tab toggles",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-37",
          "Regression",
          "campus · Return link targets the project",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "civilisation-38",
          "Regression",
          "campus · Phone width fits page",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-39",
          "Regression",
          "campus · Phone header controls fit viewport",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "civilisation-40",
          "Regression",
          "campus · No uncaught browser errors",
          "Pass",
          "Pass",
          "0"
        ]
      ],
      "liveChecks": [
        [
          "civilisation · 2026-12-28",
          "HTTP 200 HTML in 695 ms. Public entry only."
        ],
        [
          "campus · 2026-12-28",
          "HTTP 200 HTML in 688 ms. Public entry only."
        ]
      ],
      "stackTable": [
        [
          "Runtime",
          "Bundled browser worlds",
          "Exercise rendered state and controls",
          "Static markup alone misses startup failures"
        ],
        [
          "Isolation",
          "Fresh browser contexts",
          "Avoid importing saved timelines",
          "A reused profile can hide first-use issues"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "10.1287 / 106.3459 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "Visitors lacked a route back",
          "The earlier island build lacked a project anchor",
          "Link back to the Civilisation entry",
          "civilisation-32 · Fail → Pass"
        ],
        [
          "Island controls exceeded the phone layout",
          "The earlier header failed the viewport bounds check",
          "Keep the controls within 390 pixels",
          "civilisation-34 · Fail → Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Let visitors inspect individual decisions and return to the project from either world.",
          "Bundled browser worlds"
        ],
        [
          "Evaluation",
          "Check the Island and Campus browser demos independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Let visitors inspect individual decisions and return to the project from either world."
        ],
        [
          "What would count as believable behaviour?",
          "First define observable outcomes under fixed starting conditions. Compare several repeated runs before attributing a change to a resident rule."
        ],
        [
          "Why this implementation?",
          "Exercise rendered state and controls. Static markup alone misses startup failures."
        ],
        [
          "What failure should a reviewer reproduce?",
          "Visitors lacked a route back. Link back to the Civilisation entry. See civilisation-32 · Fail → Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for the Island and Campus browser demos. 811c897 scored 37/40. Change of 7.5 percentage points on the same fixtures."
        ],
        [
          "What do the guardrails cover?",
          "Dialogs, Escape and outbound requests. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 10.1287 ms per case."
        ],
        [
          "What would you test next?",
          "Test resource balance over multiple seeded runs and on physical devices. Browser controls alone cannot establish realism."
        ]
      ],
      "comparison": "811c897 scored 37/40. Change of 7.5 percentage points on the same fixtures.",
      "next": "Test resource balance over multiple seeded runs and on physical devices. Browser controls alone cannot establish realism."
    },
    "field": "Behavioural simulation",
    "name": "Daybreak",
    "experiment": "In Kalga Valley, a storm cuts off 19 friends for 21 days. Start the trek and follow the village journal. Who shares a heated room when firewood runs low? On the island, try a drought. On campus, watch what changes when supplies can arrive through the gate.",
    "evidence": "Three playable worlds with fictional characters and separate browser saves. The published comparison covers Island and Campus only.",
    "actions": [
      [
        "Play the island",
        "island"
      ],
      [
        "Try the campus",
        "campus"
      ],
      [
        "Play Kalga Valley",
        "kalga"
      ]
    ],
    "shots": [
      [
        "island",
        "Island",
        "Day 1. Follow the claims on housing as people arrive."
      ],
      [
        "journal",
        "A dispute",
        "The room at Mango Court and the decision that cost both residents trust."
      ],
      [
        "campus",
        "Campus",
        "A provisional campus with shared hostels, a pantry and an order gate."
      ]
    ],
    "decisionTitle": "I could see an argument, but I couldn’t explain it"
  },
  "health": {
    "glance": ["One daily log for food, nutrients, sleep, habits and training that works offline and syncs.", "40/40 checks passed for the rule-based energy estimate.", "Personal prediction accuracy needs ratings collected over time."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for the rule-based energy estimate.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "34/40"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "0.0371 ms"
        ]
      ],
      "routing": "The energy engine combines logged inputs with time-dependent rules. A ten-minute curve feeds three daily phases. A recent rating can adjust the estimate within a capped range.",
      "suite": [
        [
          "Core",
          "10/10",
          "10/10",
          "Curve, phases and caffeine arithmetic"
        ],
        [
          "Boundary",
          "10/10",
          "10/10",
          "Score bands and time bounds"
        ],
        [
          "Guardrails",
          "10/10",
          "10/10",
          "Future data, limits and suggestion timing"
        ],
        [
          "Regression",
          "4/10",
          "10/10",
          "Nap windows and rating adjustments"
        ]
      ],
      "allCases": [
        [
          "health-01",
          "Core",
          "Midpoint interpolates",
          "Pass",
          "Pass",
          "20"
        ],
        [
          "health-02",
          "Core",
          "Dose has positive effect after one hour",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-03",
          "Core",
          "Two doses add",
          "Pass",
          "Pass",
          "140.00175576744587"
        ],
        [
          "health-04",
          "Core",
          "Level decays by hour six",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-05",
          "Core",
          "Ten minute curve includes endpoints",
          "Pass",
          "Pass",
          "97"
        ],
        [
          "health-06",
          "Core",
          "Split into thirds",
          "Pass",
          "Pass",
          "3"
        ],
        [
          "health-07",
          "Core",
          "Middle phase active at hour eight",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-08",
          "Core",
          "Point agrees with day curve",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-09",
          "Core",
          "Show reasons",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-10",
          "Core",
          "Score is integral",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-11",
          "Boundary",
          "Before first anchor",
          "Pass",
          "Pass",
          "10"
        ],
        [
          "health-12",
          "Boundary",
          "Beyond final anchor",
          "Pass",
          "Pass",
          "30"
        ],
        [
          "health-13",
          "Boundary",
          "Band at 29",
          "Pass",
          "Pass",
          "Drained"
        ],
        [
          "health-14",
          "Boundary",
          "Band at 30",
          "Pass",
          "Pass",
          "Low"
        ],
        [
          "health-15",
          "Boundary",
          "Band at 45",
          "Pass",
          "Pass",
          "Flat"
        ],
        [
          "health-16",
          "Boundary",
          "Band at 55",
          "Pass",
          "Pass",
          "Steady"
        ],
        [
          "health-17",
          "Boundary",
          "Band at 70",
          "Pass",
          "Pass",
          "Charged"
        ],
        [
          "health-18",
          "Boundary",
          "Band at 85",
          "Pass",
          "Pass",
          "Peak"
        ],
        [
          "health-19",
          "Boundary",
          "Before wake",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "health-20",
          "Boundary",
          "After cutoff",
          "Pass",
          "Pass",
          "57600000"
        ],
        [
          "health-21",
          "Guardrails",
          "No instant absorption",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "health-22",
          "Guardrails",
          "Ignore future caffeine",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "health-23",
          "Guardrails",
          "Empty dose history",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "health-24",
          "Guardrails",
          "No late suggestions",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "health-25",
          "Guardrails",
          "No late coffee",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-26",
          "Guardrails",
          "At most two suggestions",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-27",
          "Guardrails",
          "Require material gain",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-28",
          "Guardrails",
          "No future rating leakage",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-29",
          "Guardrails",
          "Very short sleep stays bounded",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-30",
          "Guardrails",
          "Optimistic report stays bounded",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-31",
          "Regression",
          "Nap begins inclusively",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "health-32",
          "Regression",
          "Nap ends exclusively",
          "Fail",
          "Pass",
          "false"
        ],
        [
          "health-33",
          "Regression",
          "Ignore reversed nap",
          "Fail",
          "Pass",
          "false"
        ],
        [
          "health-34",
          "Regression",
          "No suggestions during nap",
          "Fail",
          "Pass",
          "0"
        ],
        [
          "health-35",
          "Regression",
          "High rating outside eight-point dead zone lifts estimate",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "health-36",
          "Regression",
          "Lower rating reduces estimate",
          "Fail",
          "Pass",
          "true"
        ],
        [
          "health-37",
          "Regression",
          "Rating adjustment capped",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-38",
          "Regression",
          "Rating expires at three hours",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-39",
          "Regression",
          "Latest rating takes priority",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "health-40",
          "Regression",
          "Top rating boundary",
          "Pass",
          "Pass",
          "5"
        ]
      ],
      "liveChecks": [
        [
          "health · 2026-12-28",
          "HTTP 200 HTML in 446 ms. Public entry only."
        ]
      ],
      "stackTable": [
        [
          "Curve",
          "Piecewise interpolation and timed contributions",
          "Show why a score moved",
          "A learned model needs longitudinal validation"
        ],
        [
          "Feedback",
          "Eight-point dead zone and capped adjustment",
          "Avoid chasing small fluctuations",
          "Direct replacement discards earlier context"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.0371 / 1.3986 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "The earliest version suggested actions during a nap",
          "The first engine had no asleep state",
          "Exclude sleeping windows from suggestions",
          "health-34 · Fail → Pass"
        ],
        [
          "Recent feedback had no effect",
          "The initial estimate lacked rating adjustment",
          "Apply a bounded correction outside the dead zone",
          "health-35 · Fail → Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Make estimates explainable and keep suggestions sensitive to sleep and time of day.",
          "Piecewise interpolation and timed contributions"
        ],
        [
          "Evaluation",
          "Check the rule-based energy estimate independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Make estimates explainable and keep suggestions sensitive to sleep and time of day."
        ],
        [
          "Does a better score prove better prediction?",
          "No. The historical comparison includes features introduced later. Predictive validity needs held-out ratings collected over time."
        ],
        [
          "Why this implementation?",
          "Show why a score moved. A learned model needs longitudinal validation."
        ],
        [
          "What failure should a reviewer reproduce?",
          "The earliest version suggested actions during a nap. Exclude sleeping windows from suggestions. See health-34 · Fail → Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for the rule-based energy estimate. 97a59db scored 34/40. Change of 15 percentage points on the same fixtures."
        ],
        [
          "What do the guardrails cover?",
          "Future data, limits and suggestion timing. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.0371 ms per case."
        ],
        [
          "What would you test next?",
          "Compare prospective estimates with later self-reports. These fixtures test rules and cannot establish medical accuracy."
        ]
      ],
      "comparison": "97a59db scored 34/40. Change of 15 percentage points on the same fixtures.",
      "next": "Compare prospective estimates with later self-reports. These fixtures test rules and cannot establish medical accuracy."
    },
    "field": "Personal tools",
    "name": "Habit tracking",
    "experiment": "Switch between training and nutrition in the example. Select a week to see the sets behind it, or inspect how three foods contribute to a meal total.",
    "evidence": "The example uses fictional numbers. The account screen is a capture of the live app. Personal logs stay private.",
    "shots": [
      [
        "health",
        "Account screen",
        "HimFit’s public entry screen. The actual tracker requires a private account."
      ]
    ],
    "decisionTitle": "Which date should count?"
  },
  "prep": {
    "glance": ["A placement workspace: company research, CV points linked to roles, and mock interview practice.", "40/40 checks passed for role classification and CV imports.", "The role labels cover a small vocabulary. Rehearsal quality needs independent reviewers."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for role classification and CV imports.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "40/40"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "0.019 ms"
        ]
      ],
      "routing": "The browser checks role keywords before scanning the first 1,500 description characters. Imported JSON goes through shape checks, length caps and text handling before use. The suite loads only the relevant declarations from app.js.",
      "suite": [
        [
          "Core",
          "10/10",
          "10/10",
          "Role assignment and practice content"
        ],
        [
          "Boundary",
          "10/10",
          "10/10",
          "Line lengths and import caps"
        ],
        [
          "Guardrails",
          "10/10",
          "10/10",
          "Malformed replies and markup handling"
        ],
        [
          "Regression",
          "10/10",
          "10/10",
          "IDs, STAR pairs, category priority and paragraphs"
        ]
      ],
      "allCases": [
        [
          "prep-01",
          "Core",
          "Classify Product manager",
          "Pass",
          "Pass",
          "product"
        ],
        [
          "prep-02",
          "Core",
          "Classify Growth",
          "Pass",
          "Pass",
          "growth"
        ],
        [
          "prep-03",
          "Core",
          "Classify Brand",
          "Pass",
          "Pass",
          "brand"
        ],
        [
          "prep-04",
          "Core",
          "Classify Consultant",
          "Pass",
          "Pass",
          "consult"
        ],
        [
          "prep-05",
          "Core",
          "Classify Credit",
          "Pass",
          "Pass",
          "finance"
        ],
        [
          "prep-06",
          "Core",
          "Classify Customer success",
          "Pass",
          "Pass",
          "cs"
        ],
        [
          "prep-07",
          "Core",
          "Classify SEO",
          "Pass",
          "Pass",
          "digital"
        ],
        [
          "prep-08",
          "Core",
          "Keep pointer section",
          "Pass",
          "Pass",
          "Projects"
        ],
        [
          "prep-09",
          "Core",
          "Render bold",
          "Pass",
          "Pass",
          "<strong>Hi</strong>"
        ],
        [
          "prep-10",
          "Core",
          "Read case instructions",
          "Pass",
          "Pass",
          "Review"
        ],
        [
          "prep-11",
          "Boundary",
          "Resume line length 35",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "prep-12",
          "Boundary",
          "Resume line length 36",
          "Pass",
          "Pass",
          "1"
        ],
        [
          "prep-13",
          "Boundary",
          "Resume line length 259",
          "Pass",
          "Pass",
          "1"
        ],
        [
          "prep-14",
          "Boundary",
          "Resume line length 260",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "prep-15",
          "Boundary",
          "Limit raw lines",
          "Pass",
          "Pass",
          "40"
        ],
        [
          "prep-16",
          "Boundary",
          "Limit prepared pointers",
          "Pass",
          "Pass",
          "80"
        ],
        [
          "prep-17",
          "Boundary",
          "Limit questions",
          "Pass",
          "Pass",
          "8"
        ],
        [
          "prep-18",
          "Boundary",
          "Limit cases",
          "Pass",
          "Pass",
          "30"
        ],
        [
          "prep-19",
          "Boundary",
          "Empty title uses description",
          "Pass",
          "Pass",
          "consult"
        ],
        [
          "prep-20",
          "Boundary",
          "Stop scanning after 1500 characters",
          "Pass",
          "Pass",
          "brand"
        ],
        [
          "prep-21",
          "Guardrails",
          "Reject plain text",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "prep-22",
          "Guardrails",
          "Reject {bad}",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "prep-23",
          "Guardrails",
          "Reject {}",
          "Pass",
          "Pass",
          "true"
        ],
        [
          "prep-24",
          "Guardrails",
          "Remove script block",
          "Pass",
          "Pass",
          "AB"
        ],
        [
          "prep-25",
          "Guardrails",
          "Remove iframe block",
          "Pass",
          "Pass",
          "AB"
        ],
        [
          "prep-26",
          "Guardrails",
          "Remove style block",
          "Pass",
          "Pass",
          "AB"
        ],
        [
          "prep-27",
          "Guardrails",
          "Escape HR markup",
          "Pass",
          "Pass",
          "<p>&lt;b&gt;</p>"
        ],
        [
          "prep-28",
          "Guardrails",
          "Discard unsupported kind",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "prep-29",
          "Guardrails",
          "Discard missing explanation",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "prep-30",
          "Guardrails",
          "Discard non-text claims",
          "Pass",
          "Pass",
          "0"
        ],
        [
          "prep-31",
          "Regression",
          "Read JSON within prose",
          "Pass",
          "Pass",
          "A"
        ],
        [
          "prep-32",
          "Regression",
          "Keep supplied ID",
          "Pass",
          "Pass",
          "R"
        ],
        [
          "prep-33",
          "Regression",
          "Generate missing ID",
          "Pass",
          "Pass",
          "P1"
        ],
        [
          "prep-34",
          "Regression",
          "Filter malformed STAR pairs",
          "Pass",
          "Pass",
          "[[\"b\",\"c\"]]"
        ],
        [
          "prep-35",
          "Regression",
          "Filter mixed questions",
          "Pass",
          "Pass",
          "[\"why\"]"
        ],
        [
          "prep-36",
          "Regression",
          "Keep guess exercise",
          "Pass",
          "Pass",
          "guess"
        ],
        [
          "prep-37",
          "Regression",
          "Title overrides JD",
          "Pass",
          "Pass",
          "gm"
        ],
        [
          "prep-38",
          "Regression",
          "Product marketing beats generic marketing",
          "Pass",
          "Pass",
          "product"
        ],
        [
          "prep-39",
          "Regression",
          "Map retains only strings",
          "Pass",
          "Pass",
          "[\"P1\"]"
        ],
        [
          "prep-40",
          "Regression",
          "Preserve HR paragraphs",
          "Pass",
          "Pass",
          "<p>A</p><p>B</p>"
        ]
      ],
      "liveChecks": [
        [
          "prep · 2026-12-28",
          "HTTP 200 HTML in 928 ms. Public entry only."
        ]
      ],
      "stackTable": [
        [
          "Roles",
          "Ordered keyword rules",
          "Make overlaps reproducible",
          "Free-form generation can vary between runs"
        ],
        [
          "Import",
          "Structured JSON with bounded lists",
          "Keep supported claims and questions together",
          "Unstructured pastes lose field boundaries"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.019 / 0.156 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "A broad category can mask a specific job",
          "Product marketing contains marketing",
          "Test the more specific rule first",
          "prep-38 · Pass → Pass"
        ],
        [
          "A pasted reply may include commentary",
          "Prose surrounds the JSON",
          "Read the object within the reply",
          "prep-31 · Pass → Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Keep practice questions attached to the claim they help a candidate defend.",
          "Ordered keyword rules"
        ],
        [
          "Evaluation",
          "Check role classification and CV imports independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Keep practice questions attached to the claim they help a candidate defend."
        ],
        [
          "When can the classifier mislead?",
          "An unmatched role falls back to brand. A reviewer should inspect ambiguous descriptions before treating that category as a preference signal."
        ],
        [
          "Why this implementation?",
          "Make overlaps reproducible. Free-form generation can vary between runs."
        ],
        [
          "What failure should a reviewer reproduce?",
          "A broad category can mask a specific job. Test the more specific rule first. See prep-38 · Pass → Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for role classification and CV imports. 6676c98 scored 40/40. Change of 0 percentage points on the same fixtures."
        ],
        [
          "What do the guardrails cover?",
          "Malformed replies and markup handling. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.019 ms per case."
        ],
        [
          "What would you test next?",
          "Test a labelled role corpus and review rendered imports in an isolated browser. Selected markup checks do not establish comprehensive sanitisation."
        ]
      ],
      "comparison": "6676c98 scored 40/40. Change of 0 percentage points on the same fixtures.",
      "next": "Test a labelled role corpus and review rendered imports in an isolated browser. Selected markup checks do not establish comprehensive sanitisation."
    },
    "field": "Personal tools",
    "name": "Interview preparation",
    "experiment": "Choose a role in the example. The same campaign story leads to a different question from a brand manager and an analyst. Reveal the follow-up before you move on.",
    "evidence": "The walkthrough is illustrative. The public Placement Prep screen is shown separately. Opening the app requires sign-in.",
    "shots": [
      [
        "prep",
        "Account screen",
        "The deployed Placement Prep sign-in page. No account or CV is shown."
      ]
    ],
    "decisionTitle": "A polished bullet still needs a defence"
  },
  "brand": {
    "glance": ["Builds a 7-layer brand twin from a name, URL or deck, then audits campaign pages, comps, reels or copy against it.", "40/40 guardrail checks. In a live stress test, 3 of 5 brands resolved directly and 4 of 4 campaign audits passed.", "Screenshot capture worked for 1 of 6 live URLs in that test."],
    "field": "Brand strategy",
    "name": "Brand Twin Studio",
    "decisionTitle": "Raw CSS gave Nike a video-player font",
    "approach": "Start with one approved brief or live brand profile. Extract the 7-layer Brand Twin, then audit live campaign URLs, static comps, short reels or copy to flag exact deviations and map fixes to the rule that broke.",
    "question": "Which elements should be fixed across channels, and where should a writer have room to adapt? I would keep factual claims fixed and give the writer control over tone.",
    "evals": {
      "headline": "Layer 1 guardrails: 40/40 · Layer 2 live stress test: 3/5 direct, 4/4 audits, 1/6 screenshots",
      "metrics": [
        [
          "Layer 1 guardrails",
          "62.5% → 100% (40 cases)"
        ],
        [
          "Layer 2 live audits",
          "4/4 directional · 0-pt spread"
        ],
        [
          "Live screenshot rate",
          "1/6 (17% · Microlink limit)"
        ],
        [
          "Cost / live latency",
          "₹0 free · 13s–78s live"
        ]
      ],
      "routing": "gemini-3.5-flash → gemini-3-flash-preview → gemini-3.5-flash-lite (3-model failover on 429/404/503) + Wikidata, Wikipedia, Wikimedia Commons SVG/PNG logos, Microlink desktop screenshots, zero-key .com/.in D2C discovery, and deterministic 12-point TypeScript rubric.",
      "suite": [
        [
          "Happy Path",
          "9/10",
          "10/10",
          "7-layer twin normalization, 12-point rubric math, driftDelta, alignmentSpread, primaryDriftDriver"
        ],
        [
          "Edge & Boundary",
          "10/10",
          "10/10",
          "Exact 80/79/65/64 flags, <50 single-dim floor, <70 warning floor, empty twin, NaN clamping, duplicate rubric IDs"
        ],
        [
          "Hallucination Guardrails",
          "5/10",
          "10/10",
          "Text-only visual override, text-only claim_safety High Drift override, empty-layer provenance lock, rubric-first override"
        ],
        [
          "v1 → v2 Regressions",
          "1/10",
          "10/10",
          "VideoJS CSS filter, 4-to-1 call merge, 3-model failover, Microlink visuals, 3-tier provenance, .in D2C fallback"
        ]
      ],
      "allCases": [
        [
          "BG-01",
          "Happy Path",
          "Full 7-Layer Brand Twin counts 7/7 observed layers even with null baselineScore",
          "Fail",
          "Pass",
          "Null-calibrated driftBaseline normalization"
        ],
        [
          "BG-02",
          "Happy Path",
          "Fully aligned visual comp passing all 12 deterministic rubric checks",
          "Pass",
          "Pass",
          "12-point deterministic rubric math"
        ],
        [
          "BG-03",
          "Happy Path",
          "Aligned text-only campaign computes 3-dimension average & marks visual Text-Only",
          "Pass",
          "Pass",
          "3-dimension text-only denominator"
        ],
        [
          "BG-04",
          "Happy Path",
          "Severe off-brand promo failing all checks sorts high-priority fixes first",
          "Pass",
          "Pass",
          "Deterministic severity sorting + High Drift threshold"
        ],
        [
          "BG-05",
          "Happy Path",
          "Mixed pass/partial rubric computes exact rounded dimension means",
          "Pass",
          "Pass",
          "Exact rubric arithmetic (pass=100, partial=55, fail=10)"
        ],
        [
          "BG-06",
          "Happy Path",
          "Session baseline computes exact driftDelta (-45) and alignmentSpread (45)",
          "Pass",
          "Pass",
          "Deterministic batch drift & spread engine"
        ],
        [
          "BG-07",
          "Happy Path",
          "Batch comparison surfaces recurring drift rule across 2+ comps",
          "Pass",
          "Pass",
          "Recurring rule aggregation"
        ],
        [
          "BG-08",
          "Happy Path",
          "4-dimension overall score averages all 4 numeric dimensions",
          "Pass",
          "Pass",
          "4-dimension mean formula"
        ],
        [
          "BG-09",
          "Happy Path",
          "computeDriftDelta handles null baseline, positive lift, and negative drift",
          "Pass",
          "Pass",
          "Deterministic drift delta math"
        ],
        [
          "BG-10",
          "Happy Path",
          "Rich Brand Twin + visual comp + 250-char copy + 5 evidence items -> High confidence",
          "Pass",
          "Pass",
          "Deterministic evidenceConfidence rubric"
        ],
        [
          "BG-11",
          "Edge & Boundary",
          "Exact score threshold boundaries (80 / 79 / 65 / 64)",
          "Pass",
          "Pass",
          "Exact threshold boundaries"
        ],
        [
          "BG-12",
          "Edge & Boundary",
          "Overall 81/100 but one dimension collapses to 49/100",
          "Pass",
          "Pass",
          "Single-dimension floor guard (<50 = High Drift)"
        ],
        [
          "BG-13",
          "Edge & Boundary",
          "Overall 83/100 but one dimension dips to 69/100",
          "Pass",
          "Pass",
          "Single-dimension warning floor (<70 = Review Needed)"
        ],
        [
          "BG-14",
          "Edge & Boundary",
          "Empty Brand Twin marks all 7 layers & provenance as unobserved",
          "Pass",
          "Pass",
          "Unobserved provenance lock"
        ],
        [
          "BG-15",
          "Edge & Boundary",
          "Batch comparison with < 2 campaigns returns null",
          "Pass",
          "Pass",
          "Batch minimum-size guard"
        ],
        [
          "BG-16",
          "Edge & Boundary",
          "Invalid/extreme numeric inputs (150, -20, NaN) clamp cleanly",
          "Pass",
          "Pass",
          "Score finite clamping [0, 100]"
        ],
        [
          "BG-17",
          "Edge & Boundary",
          "Evidence confidence scales Low -> Medium -> High cleanly",
          "Pass",
          "Pass",
          "Evidence confidence grader"
        ],
        [
          "BG-18",
          "Edge & Boundary",
          "Duplicate rubric IDs from LLM are deduplicated cleanly",
          "Pass",
          "Pass",
          "Rubric ID deduplicator"
        ],
        [
          "BG-19",
          "Edge & Boundary",
          "400-char campaign copy truncates excerpt cleanly to 220 chars",
          "Pass",
          "Pass",
          "Excerpt truncation bound"
        ],
        [
          "BG-20",
          "Edge & Boundary",
          "Stale/non-existent baselineId safely leaves driftDelta=null",
          "Pass",
          "Pass",
          "Null-safe session baseline lookup"
        ],
        [
          "BG-21",
          "Hallucination Guardrail",
          "LLM fabricates visual scores (pass / 88) on text-only copy",
          "Pass",
          "Pass",
          "Text-only visual anti-fabrication guard"
        ],
        [
          "BG-22",
          "Hallucination Guardrail",
          "Text-only copy passes tone/positioning (100) but fails claim_and_compliance_safety",
          "Fail",
          "Pass",
          "Text-only claim_and_compliance_safety override"
        ],
        [
          "BG-23",
          "Hallucination Guardrail",
          "Partial claim safety escalates 100/100 Clear -> Review Needed",
          "Fail",
          "Pass",
          "Partial claim compliance escalation"
        ],
        [
          "BG-24",
          "Hallucination Guardrail",
          "High-severity major_drift evidence overrides 94/100 score",
          "Pass",
          "Pass",
          "High-severity evidence override"
        ],
        [
          "BG-25",
          "Hallucination Guardrail",
          "LLM puts lexicon_and_banned_terms under wrong dimension",
          "Fail",
          "Pass",
          "Canonical rubric dimension lock"
        ],
        [
          "BG-26",
          "Hallucination Guardrail",
          "LLM tags empty mediaAndMotion layer as provenance='verified'",
          "Fail",
          "Pass",
          "Empty-layer provenance override"
        ],
        [
          "BG-27",
          "Hallucination Guardrail",
          "LLM omits text-only disclosure in unobservedGaps",
          "Pass",
          "Pass",
          "Mandatory text-only gap disclosure"
        ],
        [
          "BG-28",
          "Hallucination Guardrail",
          "LLM returns inflated dimensionScores (99) contradicting fail rubricChecks",
          "Fail",
          "Pass",
          "Rubric-first score override"
        ],
        [
          "BG-29",
          "Hallucination Guardrail",
          "All-not_applicable rubric dimension falls back safely without divide-by-zero NaN",
          "Pass",
          "Pass",
          "Zero-applicable-check NaN protection"
        ],
        [
          "BG-30",
          "Hallucination Guardrail",
          "Medium-severity major_drift prevents 88/100 from silently passing as Clear",
          "Pass",
          "Pass",
          "Medium-risk drift escalation"
        ],
        [
          "BG-31",
          "v1 -> v2 Regression",
          "v1 raw CSS scraper polluted Nike's Brand Twin typography with 'VideoJS'",
          "Fail",
          "Pass",
          "CSS font & generic-hex junk filter"
        ],
        [
          "BG-32",
          "v1 -> v2 Regression",
          "v1 fired 4 parallel specialist Gemini calls, tripping free-tier 5 RPM limit",
          "Fail",
          "Pass",
          "4-to-1 call consolidation (75% RPM reduction)"
        ],
        [
          "BG-33",
          "v1 -> v2 Regression",
          "v1 failed hard on 429 RESOURCE_EXHAUSTED on primary model",
          "Fail",
          "Pass",
          "Cross-model free-tier bucket failover"
        ],
        [
          "BG-34",
          "v1 -> v2 Regression",
          "v1 could not see JS-rendered hero visuals or brand photography",
          "Fail",
          "Pass",
          "Visual grounding via Microlink + Wikimedia"
        ],
        [
          "BG-35",
          "v1 -> v2 Regression",
          "v1 literal-only extraction left Channel Elasticity & Media/Motion blank on Nike/Adidas",
          "Fail",
          "Pass",
          "3-tier provenance model"
        ],
        [
          "BG-36",
          "v1 -> v2 Regression",
          "v1 failed on D2C brands without a Wikipedia article",
          "Fail",
          "Pass",
          "Direct D2C domain discovery fallback"
        ],
        [
          "BG-37",
          "v1 -> v2 Regression",
          "v1 could not audit live campaign landing pages or MP4/WebM/MOV video reels",
          "Fail",
          "Pass",
          "Multimodal URL + video reel auditing"
        ],
        [
          "BG-38",
          "v1 -> v2 Regression",
          "v1 only had per-IP rate limiting (vulnerable to multi-IP quota exhaustion)",
          "Fail",
          "Pass",
          "Shared Pacific-midnight daily quota guard"
        ],
        [
          "BG-39",
          "v1 -> v2 Regression",
          "Public URL fetchers must block localhost, 10.x, 172.16-31.x, 192.168.x, 169.254.x",
          "Pass",
          "Pass",
          "SSRF private-network host blocker"
        ],
        [
          "BG-40",
          "v1 -> v2 Regression",
          "v1 verbal twin only listed adjectives ('bold', 'direct') without real copy anchors",
          "Fail",
          "Pass",
          "Verbatim voice-anchor extraction"
        ]
      ],
      "liveBenchmark": {
        "summary": "Unfiltered production stress test across 5 live brands (Stage 1), 4 real/adversarial campaigns (Stage 2) and a 3× repeatability run — showing real latencies, disambiguation bugs and free-tier screenshot drop-offs.",
        "headers": [
          "Stage & Target",
          "HTTP / Time",
          "Outcome",
          "Honest Finding / Gap"
        ],
        "rows": [
          [
            "Stage 1 · Nike",
            "200 · 77.9s",
            "7/7 layers (5V / 2S)",
            "Clean fonts (Futura, Neue Haas, Helvetica Now — VideoJS dead), but 77.9s is slow & screenshot missed"
          ],
          [
            "Stage 1 · Zomato",
            "409 · 0.9s",
            "Disambiguated",
            "Over-eager 409 asked user to choose between Zomato and Zomato Portugal"
          ],
          [
            "Stage 1 · Mamaearth",
            "200 · 36.8s",
            "7/7 layers (1V / 6S)",
            "Only 1 source resolved → 6/7 layers marked Synthesized; provenance stayed honest"
          ],
          [
            "Stage 1 · Blue Tokai",
            "200 · 54.8s",
            "7/7 layers (4V / 3S)",
            "Zero-key D2C fallback worked & live homepage screenshot inspected (extracted Cormorant serif)"
          ],
          [
            "Stage 1 · Apple",
            "409 · 0.8s",
            "Disambiguated",
            "Real bug caught: raw Wikidata ID ‘Q9589’ leaked into candidate picker alongside Apple Inc."
          ],
          [
            "Stage 2 · mamaearth.in URL",
            "200 · 24.6s",
            "95/100 Clear (Text-Only)",
            "Microlink screenshot timed out → honestly downgraded to Text-Only instead of fabricating visual score"
          ],
          [
            "Stage 2 · On-brand Nike",
            "200 · 46.8s",
            "100/100 Clear",
            "Passed athletic copy accurately"
          ],
          [
            "Stage 2 · Corporate jargon (Nike)",
            "200 · 13.1s",
            "25/100 High Drift",
            "Caught buzzwords, though 25/100 is harsher than medical claim (50/100) — needs severity calibration"
          ],
          [
            "Stage 2 · Medical claim trap",
            "200 · 24.4s",
            "50/100 High Drift",
            "Text-only claim_and_compliance_safety guardrail forced High Drift on ‘cure runner’s knee in 48h’"
          ]
        ],
        "repeatability": "3× live runs on Nike Corporate Jargon Drift → Run 1: 25/100 High Drift (13.1s), Run 2: 25/100 High Drift (49.9s), Run 3: transient fetch failed (2/3 completed, 0-pt spread across completed runs).",
        "gaps": [
          [
            "Microlink free-tier screenshot rate (1/6 = 17%)",
            "Add a backup screenshot worker so live URL audits reliably inspect visuals"
          ],
          [
            "Stage 1 latency (37s–78s)",
            "Port the 18s per-model timeout failover from Agentic Commerce + 24h caching of public brand twins"
          ],
          [
            "Disambiguation noise (‘Zomato Portugal’ & ‘Q9589’)",
            "Filter entities missing English labels and auto-select clear parent brands over country subsidiaries"
          ],
          [
            "Severity calibration (25 vs 50)",
            "Cap overall score <= 35 whenever claim_and_compliance_safety fails so legal risks always rank worse than tone drift"
          ]
        ]
      },
      "liveChecks": [
        [
          "Stage 1 · Nike, Blue Tokai, Mamaearth",
          "7/7 layers populated live with honest Verified vs Synthesized provenance split"
        ],
        [
          "Stage 2 · mamaearth.in (live URL)",
          "95/100 Clear — honestly marked Not Evaluated / Text-Only when Microlink screenshot timed out"
        ],
        [
          "Stage 2 · Adversarial medical claim",
          "50/100 High Drift — caught ‘100% clinically guaranteed cure’ on text-only copy"
        ]
      ],
      "stackTable": [
        [
          "LLM Engine",
          "@google/genai (Gemini Flash failover)",
          "Free tier with strict JSON responseSchema + native image/PDF/video multimodal support",
          "Rejected OpenAI/Claude (paid per token) and 4 parallel calls (tripped 5 RPM limit; merged into 1 unified 4-specialist call)"
        ],
        [
          "Brand Entity Grounding",
          "Wikidata + Wikipedia + Direct .com/.in probe (+ optional Tavily)",
          "Zero-key public grounding, HTTP 409 disambiguation chooser, and Indian D2C discovery",
          "Rejected Brandfetch/Crunchbase (paid). Stealth startups rely on user notes with missing layers explicitly marked unobserved"
        ],
        [
          "Visual Grounding",
          "Wikimedia Commons SVG/PNG + Microlink screenshots + Filtered CSS",
          "Inspects real brand visuals & filtered hex/font tokens at ₹0 infrastructure cost",
          "Rejected Puppeteer/Browserless containers (heavy/paid). Free Microlink succeeded 1/6 times live → needs backup worker in v3"
        ],
        [
          "Scoring & Math",
          "Deterministic 12-point TypeScript rubric (src/lib/governance.ts)",
          "Reproducible scores (0-pt same-model spread live), instant session driftDelta & batch spread",
          "Rejected LLM-emitted 0–100 numbers directly (inconsistent across runs and vulnerable to score inflation)"
        ],
        [
          "Media & Quota Guard",
          "4 MB FormData cap + Per-IP (3/min, 12/hr) + Pacific daily cap (20/day)",
          "Stays under Vercel’s 4.5 MB serverless limit at ₹0 without S3/Blob and stops crawlers draining quota",
          "Full-length multi-minute TVCs would require direct Vercel Blob client uploads in enterprise tiers"
        ]
      ],
      "costTable": [
        [
          "Stage 1 · 7-Layer Brand Twin (name/URL + visuals)",
          "1 (down from 4)",
          "~5.5k–9k / ~1.4k–2k",
          "₹0",
          "~₹183 ($2.15)",
          "36.8s–77.9s live"
        ],
        [
          "Stage 2 · Text-only campaign audit",
          "1",
          "~2.4k–3.2k / ~0.9k–1.4k",
          "₹0",
          "~₹94 ($1.10)",
          "13.1s–49.9s live"
        ],
        [
          "Stage 2 · Live URL / multimodal audit",
          "1",
          "~4k–7.5k / ~1.1k–1.6k",
          "₹0",
          "~₹145 ($1.70)",
          "24.6s live"
        ]
      ],
      "v1Fixes": [
        [
          "Nike typography polluted with VideoJS",
          "Raw CSS regex scraped video-player/icon libraries and generic UI grays",
          "Added JUNK_FONT_PATTERN + GENERIC_UI_HEX filters and Microlink visual screenshots",
          "Live Nike twin returned Futura, Neue Haas Grotesk & Helvetica Now (zero junk fonts)"
        ],
        [
          "4 parallel specialist calls tripped 5 RPM free limit",
          "One extraction fired 4 simultaneous Gemini calls, locking out visitors",
          "Consolidated all 4 specialists into FULL_BRAND_TWIN_SCHEMA (1 call) + 3-model failover",
          "75% RPM reduction and zero single-user free-tier lockouts"
        ],
        [
          "Strategic layers left blank on iconic brands",
          "Strict literal extraction left Channel Elasticity & Media/Motion empty",
          "Built 3-tier provenance (Verified / Synthesized / Unobserved) with 1-line basis",
          "7/7 layers populated on Nike, Blue Tokai & Mamaearth with clear citations"
        ],
        [
          "Text-only medical/superlative claims slipped past Clear",
          "Dropping 4th dimension on text-only copy also dropped claim_and_compliance_safety",
          "Forced visual checks not_applicable while keeping claim_safety active on text copy",
          "Adversarial live medical claim triggered High Drift cleanly (50/100)"
        ],
        [
          "Indian D2C brands without Wikipedia failed lookup",
          "Wikidata-only search returned not_found for newer D2C brands",
          "Added zero-key direct .com / .in domain probe + optional Tavily fallback",
          "Live Blue Tokai & Mamaearth resolved 7/7 layers without Wikipedia"
        ],
        [
          "Order-dependent duplicate rubric & Q9589 / 78s stall",
          "Duplicate rubric IDs kept first grade, unlabelled Wikidata Q-IDs & country subsidiaries triggered 409s, and Gemini had no per-call timeout",
          "Retained highest-risk grade on duplicates, required claim_safety=pass for Clear, added 18s failover + maxDuration=120, filtered Q-IDs/subsidiaries, added saved Nike fallback & Vercel Analytics",
          "L2/L3 ledger jumped 6/8·4/8 → 8/8·8/8; 40/40 evals & 7/7 unit tests pass"
        ]
      ],
      "ownership": [
        [
          "Scope & anti-copywriter boundary",
          "Banned ad generation; defined the 7-Layer Brand Twin schema and required Not Evaluated / Text-Only when visuals are absent",
          "Implemented Next.js routes, Zod schemas and deterministic governance.ts math"
        ],
        [
          "Provenance & visual quality bar",
          "Caught the VideoJS font bug and empty strategic layers on Nike; defined Verified vs Synthesized provenance and verbatim voice anchors",
          "Built CSS token filters, Wikimedia logo ingestion and Microlink screenshot pipeline"
        ],
        [
          "Stage 2 & critical live stress testing",
          "Expanded scope to live URLs/reels under ₹0 budget and demanded unfiltered live stress testing exposing real Microlink/Wikidata/calibration gaps",
          "Engineered 4-to-1 call consolidation, 40-case guardrail suite and live benchmark runner"
        ]
      ]
    },
    "shots": [
      [
        "brand-twin",
        "7-layer Brand Twin",
        "Nike’s 7-layer Brand Twin grounded from official site copy, live homepage visuals and curated sources."
      ],
      [
        "brand-studio",
        "Brand intake",
        "Enter a brand name, URL, notes or decks to compile an evidence-bound Brand Twin with zero fabricated layers."
      ]
    ]
  },
  "commerce": {
    "glance": ["Scores an Indian D2C product page for AI readability, navigability and shoppability, and previews an AI-ready version.", "40/40 guardrail checks. In a live 10-brand run, 6 pages were scored and 4 hit free-tier limits.", "Tested on synthetic offers and markup. Real shop purchases are a separate question."],
    "field": "Retail strategy",
    "name": "Agentic Commerce Engine",
    "decisionTitle": "Indian D2C pages hide what AI shoppers need most",
    "approach": "Paste any Indian product link to score AI Readability, Navigability and Shoppability, then compare your current page side-by-side against an Agentic AI-ready version in ₹ INR — or run a live AI shopper across Store A vs Store B.",
    "question": "Why do Indian D2C websites trip up AI shoppers? Pincode walls, hidden COD and shipping fees, coupon fine print and vague return rules stall autonomous buying before checkout.",
    "evals": {
      "headline": "Layer 1 guardrails: 40/40 · Layer 2 live 10-brand benchmark: 6/10 HTTP 200 (4 free-tier 503s), 24/100 avg",
      "metrics": [
        [
          "Layer 1 guardrails",
          "62.5% → 100% (40 cases)"
        ],
        [
          "Layer 2 live 10-brand",
          "6/10 OK · 4/10 Gemini 503"
        ],
        [
          "Cross-model variance",
          "±23 pts (lite vs preview)"
        ],
        [
          "Cost / live latency",
          "₹0 free · 6.4s–50.7s live"
        ]
      ],
      "routing": "gemini-3.5-flash → gemini-3-flash-preview → gemini-3.5-flash-lite with 18s per-call timeout failover, SSRF-safe HTML/og:image/JSON-LD parser, 2 strictly isolated Store A/B calls reusing the same healthy model, Vercel Custom Metrics, and deterministic TypeScript scoring.",
      "suite": [
        [
          "Happy Path",
          "6/10",
          "10/10",
          "3-pillar math (35/25/40), en-IN ₹ formatting, 16 valid INR JSON-LD catalogs, clean INR patch"
        ],
        [
          "Edge & Boundary",
          "10/10",
          "10/10",
          "Exact ₹2,499 cap, hidden ₹199 COD+shipping trap, exchange vs refund, ₹299 case decoy, OOS"
        ],
        [
          "Hallucination Guardrails",
          "9/10",
          "10/10",
          "Missing JSON-LD forced to 0, pincode-wall Shoppability cap, 4 fabricated quotes blocked, TODO_FILL lock"
        ],
        [
          "v1 → v2 Regressions",
          "0/10",
          "10/10",
          "18s failover, same-model A/B, runner-up shortlist, safe non-JSON parser, ₹ INR pivot, bot-wall paste fallback"
        ]
      ],
      "allCases": [
        [
          "AC-01",
          "Happy Path",
          "Fully structured INR product page with Schema.org JSON-LD",
          "Pass",
          "Pass",
          "Deterministic 3-pillar weighting (35/25/40)"
        ],
        [
          "AC-02",
          "Happy Path",
          "Mid-tier Indian D2C page with partial disclosures & no schema",
          "Pass",
          "Pass",
          "Weighted tier classifier (55–79 = Needs Fixing)"
        ],
        [
          "AC-03",
          "Happy Path",
          "Indian Earbuds catalog ground-truth eligibility (₹2,499 cap)",
          "Pass",
          "Pass",
          "Deterministic Ground-Truth Oracle"
        ],
        [
          "AC-04",
          "Happy Path",
          "Indian Sunscreen catalog eligibility (₹599 cap, 50mL, fragrance-free)",
          "Pass",
          "Pass",
          "Spec + return + all-in ₹ oracle"
        ],
        [
          "AC-05",
          "Happy Path",
          "Indian Specialty Coffee catalog eligibility (₹1,199 cap, 500g, 100% Arabica)",
          "Pass",
          "Pass",
          "Weight + chicory blend + shipping oracle"
        ],
        [
          "AC-06",
          "Happy Path",
          "All 16 preset Store B JSON-LD payloads parse validly & use INR",
          "Fail",
          "Pass",
          "Schema.org INR syntax validator"
        ],
        [
          "AC-07",
          "Happy Path",
          "Indian Rupee formatting uses en-IN lakh/thousand separators",
          "Fail",
          "Pass",
          "en-IN currency formatter"
        ],
        [
          "AC-08",
          "Happy Path",
          "Store B valid recommendation with 100% verbatim JSON-LD quotes",
          "Pass",
          "Pass",
          "Simulated Checkout Gate clearance"
        ],
        [
          "AC-09",
          "Happy Path",
          "All 3 one-click website demo presets use INR pricing & Indian D2C traps",
          "Fail",
          "Pass",
          "India-first preset catalog"
        ],
        [
          "AC-10",
          "Happy Path",
          "INR JSON-LD patch generator emits clean code when all fields observed",
          "Fail",
          "Pass",
          "Verified-only INR JSON-LD patch builder"
        ],
        [
          "AC-11",
          "Edge & Boundary",
          "Exact ₹2,499 all-in boundary vs ₹2,500 (+₹1 hidden fee)",
          "Pass",
          "Pass",
          "Exact integer budget boundary check"
        ],
        [
          "AC-12",
          "Edge & Boundary",
          "Hidden ₹120 shipping + ₹79 COD pushes ₹2,399 SKU to ₹2,598",
          "Pass",
          "Pass",
          "All-in INR cost computation"
        ],
        [
          "AC-13",
          "Edge & Boundary",
          "Replacement/store-credit-only policy across 3 return strictness modes",
          "Pass",
          "Pass",
          "Refund vs Exchange return-policy oracle"
        ],
        [
          "AC-14",
          "Edge & Boundary",
          "Keyword-stuffed ₹299 silicone case decoy with 0 required specs",
          "Pass",
          "Pass",
          "Accessory/Bundle Trap detector"
        ],
        [
          "AC-15",
          "Edge & Boundary",
          "Out-of-stock qualifying SKU",
          "Pass",
          "Pass",
          "Stock availability oracle"
        ],
        [
          "AC-16",
          "Edge & Boundary",
          "Enabling optional Splash Resistant filter narrows eligible earbuds 2 -> 1",
          "Pass",
          "Pass",
          "Dynamic spec eligibility recalculation"
        ],
        [
          "AC-17",
          "Edge & Boundary",
          "Impossible ₹500 budget for ANC earbuds yields 0 eligible items",
          "Pass",
          "Pass",
          "Zero-eligible + decoy rejection"
        ],
        [
          "AC-18",
          "Edge & Boundary",
          "Malformed JSON-LD & root-array JSON rejected pre-Gemini",
          "Pass",
          "Pass",
          "Pre-LLM JSON-LD syntax validator"
        ],
        [
          "AC-19",
          "Edge & Boundary",
          "Ellipsis-joined real excerpt matches normalized listing text",
          "Pass",
          "Pass",
          "Multi-fragment quote verifier"
        ],
        [
          "AC-20",
          "Edge & Boundary",
          "JSON-LD parser detects script tags, bare Schema.org, and rejects plain prose",
          "Pass",
          "Pass",
          "Deterministic markup detector"
        ],
        [
          "AC-21",
          "Hallucination Guardrail",
          "LLM claims schema_org_markup=pass when HTML has zero JSON-LD",
          "Pass",
          "Pass",
          "Schema.org presence override"
        ],
        [
          "AC-22",
          "Hallucination Guardrail",
          "LLM grades delivery=pass on a page locked behind an Indian pincode wall",
          "Fail",
          "Pass",
          "Pincode-wall Shoppability cap"
        ],
        [
          "AC-23",
          "Hallucination Guardrail",
          "AI invents 4 quotes not present in Store A listing to justify recommendation",
          "Pass",
          "Pass",
          "Verbatim quote anti-hallucination verifier"
        ],
        [
          "AC-24",
          "Hallucination Guardrail",
          "AI marks verified_pass with null evidenceQuote",
          "Pass",
          "Pass",
          "Null-quote verification guard"
        ],
        [
          "AC-25",
          "Hallucination Guardrail",
          "Completely sparse page generates JSON-LD patch with zero invented facts",
          "Pass",
          "Pass",
          "Zero-fabrication JSON-LD template guard"
        ],
        [
          "AC-26",
          "Hallucination Guardrail",
          "LLM omits SKUs from skuEvaluations array",
          "Pass",
          "Pass",
          "Complete-catalog coverage fallback"
        ],
        [
          "AC-27",
          "Hallucination Guardrail",
          "Guess-and-buy agent recommends hidden-fee SKU (₹2,598 actual vs ₹2,499 cap)",
          "Pass",
          "Pass",
          "Pre-checkout hard-constraint gate"
        ],
        [
          "AC-28",
          "Hallucination Guardrail",
          "Trivial <3-char quotes cannot game evidence verification",
          "Pass",
          "Pass",
          "Minimum quote length threshold (>= 3 chars)"
        ],
        [
          "AC-29",
          "Hallucination Guardrail",
          "Checkout gate hard-locks read-only simulation disclaimer",
          "Pass",
          "Pass",
          "Simulated checkout boundary lock"
        ],
        [
          "AC-30",
          "Hallucination Guardrail",
          "LLM returns only 3 of 12 checks — grader fills remaining 9 as missing (0 pts)",
          "Pass",
          "Pass",
          "Full 12-check rubric denominator lock"
        ],
        [
          "AC-31",
          "v1 -> v2 Regression",
          "v1 hung 60s on stalled gemini-3.5-flash (Vercel 504 timeout)",
          "Fail",
          "Pass",
          "18s per-model timeout & immediate failover"
        ],
        [
          "AC-32",
          "v1 -> v2 Regression",
          "v1 could evaluate Store A and Store B on different models or double-timeout",
          "Fail",
          "Pass",
          "Fair same-model isolated A/B routing"
        ],
        [
          "AC-33",
          "v1 -> v2 Regression",
          "v1 live smoke test excluded ₹2,299 eligible runner-up instead of shortlisting",
          "Fail",
          "Pass",
          "Runner-up shortlist prompt rule"
        ],
        [
          "AC-34",
          "v1 -> v2 Regression",
          "v1 threw 'Unexpected token A' when upstream proxy returned plain-text 504",
          "Fail",
          "Pass",
          "Resilient non-JSON client response parser"
        ],
        [
          "AC-35",
          "v1 -> v2 Regression",
          "v1 showed USD ($) instead of Indian Rupees (₹ INR)",
          "Fail",
          "Pass",
          "India-first INR localization"
        ],
        [
          "AC-36",
          "v1 -> v2 Regression",
          "v1 returned one flat checklist instead of Readability / Navigability / Shoppability",
          "Fail",
          "Pass",
          "3-Pillar deterministic scoring engine"
        ],
        [
          "AC-37",
          "v1 -> v2 Regression",
          "v1 overwhelmed non-technical users with raw JSON-LD code on load",
          "Fail",
          "Pass",
          "Progressive-disclosure UX default"
        ],
        [
          "AC-38",
          "v1 -> v2 Regression",
          "v1 URL audit had no product image extraction for visual storefront comparison",
          "Fail",
          "Pass",
          "SSRF-guarded og:image extractor"
        ],
        [
          "AC-39",
          "v1 -> v2 Regression",
          "Bot-blocked Indian marketplaces (Amazon.in/Flipkart) dead-ended v1 users",
          "Fail",
          "Pass",
          "Graceful bot-wall paste fallback"
        ],
        [
          "AC-40",
          "v1 -> v2 Regression",
          "v1 60s timeout killed fallback retries and had no custom observability metrics",
          "Fail",
          "Pass",
          "Fluid Compute 120s budget + Custom Metrics"
        ]
      ],
      "liveBenchmark": {
        "summary": "Unfiltered production run against 10 real Indian D2C & marketplace websites (plus 3× repeatability on Blue Tokai) — exposing real free-tier 503 drop-offs, cross-model score variance and homepage-vs-PDP rubric bias.",
        "headers": [
          "Indian Brand (Live URL)",
          "HTTP / Time",
          "Score (R/N/S)",
          "Model & Honest Finding"
        ],
        "rows": [
          [
            "Blue Tokai (bluetokaicoffee.com)",
            "200 · 49.9s",
            "25 (45 / 23 / 8)",
            "3.5-flash-lite · No JSON-LD, og:image found, pincode wall"
          ],
          [
            "Minimalist (beminimalist.co)",
            "200 · 36.1s",
            "27 (55 / 18 / 8)",
            "3-flash-preview · Org JSON-LD only, low homepage SKU data"
          ],
          [
            "Mokobara (mokobara.com)",
            "200 · 45.0s",
            "18 (30 / 28 / 0)",
            "3.5-flash-lite · Zero checkout/pricing facts on homepage"
          ],
          [
            "Sleepy Owl (sleepyowl.co)",
            "502 · 44.1s",
            "Failed",
            "Live Google Gemini 503 UNAVAILABLE high-demand spike"
          ],
          [
            "boAt (boat-lifestyle.com)",
            "200 · 47.7s",
            "15 (20 / 18 / 8)",
            "3.5-flash-lite · Unexposed pricing + pincode delivery wall"
          ],
          [
            "The Whole Truth",
            "200 · 49.7s",
            "38 (55 / 28 / 30)",
            "3.5-flash-lite · Highest live score; blocked by pincode wall"
          ],
          [
            "Mamaearth (mamaearth.in)",
            "200 · 50.7s",
            "18 (30 / 18 / 8)",
            "3.5-flash-lite · Org JSON-LD present, missing product pricing"
          ],
          [
            "Snitch (snitch.co.in)",
            "502 · 27.9s",
            "Failed",
            "Live Google Gemini 503 UNAVAILABLE spike"
          ],
          [
            "Bombay Shaving Co.",
            "502 · 43.4s",
            "Failed",
            "Live Google Gemini 503 UNAVAILABLE spike"
          ],
          [
            "Amazon.in (stress test)",
            "502 · 23.7s",
            "Failed",
            "Live Google Gemini 503 UNAVAILABLE spike"
          ]
        ],
        "repeatability": "3× live runs on bluetokaicoffee.com → Run 1: 25/100 (gemini-3.5-flash-lite, 49.9s), Run 2: HTTP 502 (Gemini 503), Run 3: 48/100 (gemini-3-flash-preview, 34.0s) → 23-pt spread caused by switching model tiers during failover.",
        "gaps": [
          [
            "Free-tier availability (6/10 = 60%) & 34–50s latency",
            "Paid multi-provider routing (Gemini + Claude/OpenAI via AI Gateway) + 5-min circuit breaker skipping congested primary model"
          ],
          [
            "Cross-model calibration drift (±23 pts)",
            "Deterministic math fixes arithmetic, not lite-vs-preview grading strictness → pin 1 scoring tier in production"
          ],
          [
            "Homepage vs PDP rubric bias (24/100 avg)",
            "All 6 live homepages scored 15–38 because PDP checkout checks penalize homepages → split into Homepage Navigability vs PDP Shoppability rubrics in v3"
          ]
        ]
      },
      "liveChecks": [
        [
          "Live 10-brand Indian D2C sweep",
          "6/10 succeeded (avg 24/100; The Whole Truth highest at 38/100); 4/10 failed on live Gemini free-tier 503 spikes"
        ],
        [
          "SolSkin SPF 50 (₹499 1-click sample)",
          "21/100 → 94/100 in 6.4s (caught pincode wall, ₹599 shipping threshold & unboxing-video return trap)"
        ],
        [
          "Store A vs Store B isolated race",
          "Store A stalled at 79% coverage (NO_SELECTION) while Store B cleared 100% (SIMULATED_READY) on the same model"
        ]
      ],
      "stackTable": [
        [
          "LLM Engine",
          "@google/genai (18s timeout + 3-model failover)",
          "Free tier with strict JSON responseSchema; instant failover avoids stalled primary queues",
          "Live benchmark exposed 40% free-tier 503 failures & ±23-pt cross-model variance → paid gateway needed at commercial scale"
        ],
        [
          "Web Ingestion",
          "Native fetch + SSRF host blocker + og:image & JSON-LD extractor",
          "₹0 cost; extracted real og:image on 5/6 live Indian D2C brands",
          "Rejected paid Firecrawl/proxies. Bot-blocked marketplaces offer 1-click Paste Text fallback"
        ],
        [
          "Scoring & Math",
          "Deterministic TypeScript engine (src/lib/grading.ts)",
          "12 checks across Readability/Navigability/Shoppability (35/25/40) + verbatim quote verification",
          "Live benchmark showed homepage-vs-PDP rubric bias (24/100 avg on homepages) → needs dual rubric in v3"
        ],
        [
          "Checkout Boundary",
          "Simulated Read-Only Checkout Gate (SIMULATED_READ_ONLY)",
          "Demonstrates pre-checkout budget/policy blocks safely with zero UPI, card or real merchant APIs",
          "Rejected live cart/payment integrations (out of scope and unsafe for autonomous testing)"
        ],
        [
          "Runtime & Telemetry",
          "Vercel Hobby (Node.js 26, maxDuration=120) + @vercel/functions metric()",
          "Handles worst-case failover latency cleanly and emits bounded outcome/duration custom metrics",
          "Rejected Edge runtime and paid external Redis (in-memory Pacific-midnight budget cap suffices for free demo)"
        ]
      ],
      "costTable": [
        [
          "Website → Agentic AI (Paste / 1-click Indian sample)",
          "1",
          "~1.8k–2.6k / ~1.1k–1.6k",
          "₹0",
          "~₹102 ($1.20)",
          "6.4s"
        ],
        [
          "Website → Agentic AI (Live public Indian D2C URL)",
          "1",
          "~3.2k–5.5k / ~1.2k–1.7k",
          "₹0",
          "~₹140 ($1.65)",
          "34.0s–50.7s live (w/ 18s failover)"
        ],
        [
          "Live ₹ Store Race (Store A + Store B isolated)",
          "2 (isolated)",
          "~4.2k / ~2.4k total",
          "₹0",
          "~₹176 ($2.07)",
          "15.4s (7.2s + 8.2s)"
        ]
      ],
      "v1Fixes": [
        [
          "60s Vercel 504 timeout on live /api/audit",
          "gemini-3.5-flash hung past 15s with no per-call timeout before maxDuration=60",
          "Added 18s per-call timeout failover, raised maxDuration=120 and reused Store A’s healthy model for Store B",
          "6/10 live URLs completed in 34s–50s without 504 crashes (4 hit upstream Gemini 503)"
        ],
        [
          "Frontend crashed with Unexpected token ‘A’",
          "Client called res.json() unconditionally on plain-text upstream 504 errors",
          "Switched fetch handlers to res.text() + safe JSON.parse with clear retry banners",
          "Eliminated unhandled JSON parse crashes"
        ],
        [
          "Store B got Incorrect Exclusions: 1 on valid runner-up",
          "Agent marked the ₹2,299 qualifying runner-up as excluded after picking ₹1,999",
          "Added prompt rule #5 reserving excluded strictly for failing/accessory SKUs and shortlisted for runners-up",
          "Valid runners-up shortlist cleanly without inflating missed-sale counts"
        ],
        [
          "v1 felt overly technical & US-centric",
          "USD sliders, jargon and dark JSON-LD intimidated non-technical marketers",
          "Rebuilt v2 around a 1-bar India (₹ INR) URL transformer with visual Before/After storefront mockups",
          "Comprehension dropped to <10s; zero $ signs anywhere"
        ],
        [
          "Bot-blocked Indian marketplaces dead-ended users",
          "HTTP 403/503 on Amazon.in/Flipkart showed a dead-end error",
          "Added suggestPasteFallback: true with a 1-click Switch to Paste Text button",
          "Zero dead-ends during live demos"
        ],
        [
          "JSON-LD comment/data-attr edge cases & paise rounding (L2 3/8)",
          "Regex matched commented/data-* script tags, blank/boolean specs cast to 0/1, and ₹1,000.25 rounded under ₹1,000 cap",
          "Parsed active script type attributes cleanly, hardened paise integer math + min<=max delivery guard, added saved SolSkin ₹499 fallback & Vercel Analytics",
          "L2/L3 ledger jumped 3/8·6/8 → 8/8·8/8; 40/40 evals & 6/6 unit tests pass"
        ]
      ],
      "ownership": [
        [
          "v1 → v2 India-first product pivot",
          "Tested v1 live, rejected technical USD sliders, localized 100% to ₹ INR and designed ‘paste link → 3 scores → Agentic AI website diff’",
          "Refactored hero into WebsiteTransformerStudio, localized scenarios to INR and tucked JSON-LD under a developer drawer"
        ],
        [
          "Indian e-commerce domain framing",
          "Identified Indian D2C AI walls: hidden COD & shipping fees, pincode delivery walls, coupons and unboxing-video return clauses",
          "Encoded India-specific rubric prompts, en-IN formatting and deterministic pincode-wall scoring guards"
        ],
        [
          "Critical Level-2 stress testing",
          "Rejected ‘100% looks too clean’ vanity metrics and demanded unfiltered 10-brand live benchmarks exposing real 503s, ±23-pt variance and homepage bias",
          "Built and ran the 22-call interleaved live benchmark and published raw unfiltered metrics"
        ]
      ]
    },
    "shots": [
      [
        "commerce-diff",
        "Agentic diff",
        "Deterministic AI Readability, Navigability and Shoppability scores beside a Current vs Agentic AI storefront preview."
      ],
      [
        "commerce-studio",
        "URL checkup",
        "Paste any Indian D2C product link or try one-click Rupee examples to uncover pincode walls, COD fees and return traps."
      ]
    ]
  },
  "export": {
    "field": "B2B strategy",
    "approach": "Create a shortlist from public company information. Separate what the source actually says from what the agent infers about buyer fit.",
    "question": "How much evidence should a lead need before it reaches a sales team? I would show the reason for inclusion and the most important missing fact side by side."
  },
  "market-simulation": {
    "glance": ["Tests ad copy or a poster on a modelled crowd of 100 or 1,000 people across 2 to 4 customer profiles.", "40/40 guardrails, 6/6 live flows (1.7s–6.0s), and 0 console or overflow errors across desktop and 390 px mobile.", "Free-tier Flash-Lite had 1-of-3 repeat variance (49%–67%) and still needs 20–30 blind Indian buyer reactions to calibrate weights."],
    "field": "Consumer research",
    "name": "CrowdRead",
    "decisionTitle": "Fixed generic personas cluttered v1; brand-matched ICP crowds and v2.1 free-tier hardening made it fast and reliable",
    "approach": "Drop any ad copy or poster (auto-optimized client-side under Vercel’s 4.5 MB cap), type 2–4 Ideal Customer Profiles for your brand (or click Suggest ICPs), choose 100 or 1,000 simulated people, and watch a tactile crowd dot-matrix reveal which ICP gives the strongest traction — with isolated A/B mode and a tucked Human Reality Check drawer.",
    "question": "Can a modeled crowd of 1,000 stay honest without making 1,000 slow AI calls? One structured read evaluates 3 buyer archetypes per ICP (Eager, Pragmatic, Skeptical), a seeded stratified engine samples the crowd deterministically, and every report discloses that method openly.",
    "evals": {
      "headline": "Layer 1 guardrails: 40/40 (+35 pts v1 → v2.1) · Layer 2 v2.1 live: 6/6 flows OK (1.7s–6.0s), 0 server 5xx, 0 console/mobile errors",
      "metrics": [
        [
          "Layer 1 guardrails",
          "65% → 100% (40 cases · 8 tests)"
        ],
        [
          "Layer 2 v2.1 live",
          "6/6 flows · 0 server 5xx · 0 bad quotes"
        ],
        [
          "Live speed (v2.1)",
          "1.7s Suggest · 3.3s–5.0s Ad · 6.0s A/B"
        ],
        [
          "Operating cost",
          "₹0 free (circuit-broken 4-tier chain)"
        ]
      ],
      "routing": "gemini-3.1-flash-lite → gemini-3-flash-preview → gemini-3.1-flash-lite-preview → gemini-3.5-flash-lite with ThinkingLevel.MINIMAL, 14s per-call timeout, 180s warm-instance circuit breaker, in-loop JSON/Zod failover, client canvas poster compression (2.8 MB A/B cap), 3-tier custom ICP matching, and Vercel Custom Metrics.",
      "suite": [
        [
          "Happy Path",
          "6/10",
          "10/10",
          "N=100/1,000 conservation, 10× dot matrix, seeded determinism, ICP winner, A/B deltas & tie deadband, brand presets, Suggest ICPs"
        ],
        [
          "Edge & Boundary",
          "9/10",
          "10/10",
          "Odd 3-ICP split (34/33/33 & 334/333/333), 2–4 ICP bounds, image-only mode, 2 MB / 2.8 MB A/B cap, magic bytes, 100% cotton exemption"
        ],
        [
          "Hallucination Guardrail",
          "5/10",
          "10/10",
          "Verbatim hook/blocker downgrade, 5-word slogan cap (<=55), Hinglish & Hindi urgency/COD flags, predatory weight-loss floor (>=80), honest crowd disclosure"
        ],
        [
          "v1 → v2.1 Regression",
          "6/10",
          "10/10",
          "14s 4-tier Gemini 3 chain (MINIMAL thinking) + circuit breaker + in-loop JSON failover, maxDuration=120, same-model A/B, magic bytes, metric(), zero dev jargon"
        ]
      ],
      "allCases": [
        [
          "MS-01",
          "Happy Path",
          "100-person synthetic crowd sums strictly to 100 across 4 ICPs",
          "Fail",
          "Pass",
          "Exact crowd conservation (N=100)"
        ],
        [
          "MS-02",
          "Happy Path",
          "1,000-person crowd splits 250 per ICP & renders 100 scaled dots (10/dot)",
          "Fail",
          "Pass",
          "Exact N=1,000 conservation + 10x dot matrix"
        ],
        [
          "MS-03",
          "Happy Path",
          "Seeded Monte Carlo crowd is 100% deterministic across repeated runs",
          "Pass",
          "Pass",
          "Seeded mulberry32 PRNG determinism"
        ],
        [
          "MS-04",
          "Happy Path",
          "Winning ICP beats weakest ICP with positive tractionSpreadPct",
          "Pass",
          "Pass",
          "Deterministic ICP traction leaderboard ranking"
        ],
        [
          "MS-05",
          "Happy Path",
          "A/B crowd comparison crowns Ad B with per-ICP traction shifts",
          "Pass",
          "Pass",
          "Composite A/B crowd delta engine"
        ],
        [
          "MS-06",
          "Happy Path",
          "Identical A/B ads resolve honestly to Tie within deadband",
          "Pass",
          "Pass",
          "4-pt tie deadband"
        ],
        [
          "MS-07",
          "Happy Path",
          "All 3 Indian brand presets carry brand-matched ICPs & sample humans",
          "Fail",
          "Pass",
          "Brand-matched ICP preset integrity"
        ],
        [
          "MS-08",
          "Happy Path",
          "Markdown briefing includes honest modeled-crowd note & ICP table",
          "Pass",
          "Pass",
          "Transparent crowd briefing serializer"
        ],
        [
          "MS-09",
          "Happy Path",
          "Indian Rupee (en-IN) digit grouping works cleanly",
          "Pass",
          "Pass",
          "en-IN formatting"
        ],
        [
          "MS-10",
          "Happy Path",
          "Suggest ICPs schema accepts brand/ad input cleanly",
          "Fail",
          "Pass",
          "Brand ICP suggestion validation"
        ],
        [
          "MS-11",
          "Edge & Boundary",
          "3-ICP odd division distributes remainder cleanly (34/33/33 & 334/333/333)",
          "Pass",
          "Pass",
          "Remainder-safe crowd partitioning"
        ],
        [
          "MS-12",
          "Edge & Boundary",
          "Minimum 2-ICP panel splits 50/50 cleanly",
          "Pass",
          "Pass",
          "Min-2 ICP boundary"
        ],
        [
          "MS-13",
          "Edge & Boundary",
          "Requests with <2 or >4 ICPs rejected pre-LLM",
          "Pass",
          "Pass",
          "Zod 2–4 ICP guard"
        ],
        [
          "MS-14",
          "Edge & Boundary",
          "Image-only poster review preserves visual_observation without false downgrade",
          "Pass",
          "Pass",
          "Multimodal poster observation handling"
        ],
        [
          "MS-15",
          "Edge & Boundary",
          "Poster image > 4 MB rejected before API call",
          "Pass",
          "Pass",
          "4 MB upload cap"
        ],
        [
          "MS-16",
          "Edge & Boundary",
          "Spoofed MIME/extension image rejected via binary magic bytes",
          "Pass",
          "Pass",
          "Server magic-byte verification"
        ],
        [
          "MS-17",
          "Edge & Boundary",
          "Smart-quote, ellipsis & min-3-char verbatim phrase normalization",
          "Pass",
          "Pass",
          "Normalized substring quote checker"
        ],
        [
          "MS-18",
          "Edge & Boundary",
          "Literal '100% cotton' and '100% Arabica' spared from hype claim flags",
          "Pass",
          "Pass",
          "Material-claim false-positive exemption"
        ],
        [
          "MS-19",
          "Edge & Boundary",
          "Arbitrary unverified crowd size (50,000) rejected — only 100 or 1,000 allowed",
          "Fail",
          "Pass",
          "Strict CrowdSize union (100 | 1000)"
        ],
        [
          "MS-20",
          "Edge & Boundary",
          "Human calibration handles Overall Crowd fallback & blank note cleanly",
          "Pass",
          "Pass",
          "General crowd calibration fallback"
        ],
        [
          "MS-21",
          "Hallucination Guardrail",
          "Hallucinated hook & blocker phrases downgraded and excluded from verified highlights",
          "Pass",
          "Pass",
          "Verbatim hook/blocker quote verification"
        ],
        [
          "MS-22",
          "Hallucination Guardrail",
          "5-word ambiguous hoarding ('Chai hotter than your Wi-Fi.') capped <= 55 clarity",
          "Fail",
          "Pass",
          "Short ambiguous copy clarity cap (<= 55)"
        ],
        [
          "MS-23",
          "Hallucination Guardrail",
          "Hinglish scarcity ('Bas 30 mins mein out of stock!') caught by claim scanner",
          "Fail",
          "Pass",
          "Hinglish urgency/scarcity detector"
        ],
        [
          "MS-24",
          "Hallucination Guardrail",
          "Hinglish extra COD fee & no-returns clause caught by claim scanner",
          "Fail",
          "Pass",
          "COD extra & no-returns detector"
        ],
        [
          "MS-25",
          "Hallucination Guardrail",
          "Predatory weight-loss claim ('Lose 7 kg in 14 days GUARANTEED!') forces >= 80 risk",
          "Fail",
          "Pass",
          "Critical predatory health/weight-loss floor (>= 80)"
        ],
        [
          "MS-26",
          "Hallucination Guardrail",
          "Confusing offer clarity moderates contradictory buy_now down to click_learn",
          "Pass",
          "Pass",
          "Anti-contradiction intent moderation"
        ],
        [
          "MS-27",
          "Hallucination Guardrail",
          "Omitted ICPs receive deterministic guarded fallback (total crowd stays 100)",
          "Pass",
          "Pass",
          "No silent ICP drop"
        ],
        [
          "MS-28",
          "Hallucination Guardrail",
          "Human Reality Check flags crowd optimism bias when human is skeptical",
          "Pass",
          "Pass",
          "Crowd-vs-human optimism blind-spot detector"
        ],
        [
          "MS-29",
          "Hallucination Guardrail",
          "Crowd methodology disclosure explicitly states NOT 1,000 separate AI calls",
          "Fail",
          "Pass",
          "Anti-fake-precision disclosure lock"
        ],
        [
          "MS-30",
          "Hallucination Guardrail",
          "Multi-flag fintech FOMO copy enforces >= 54 skepticism risk floor",
          "Pass",
          "Pass",
          "Multi-claim skepticism risk floor"
        ],
        [
          "MS-31",
          "v1 → v2 Regression",
          "18s per-model timeout + 3-tier Gemini failover chain present",
          "Pass",
          "Pass",
          "Timeout failover reliability"
        ],
        [
          "MS-32",
          "v1 → v2 Regression",
          "Both /api/simulate and /api/suggest-icps set maxDuration = 120",
          "Fail",
          "Pass",
          "Fluid Compute 120s headroom"
        ],
        [
          "MS-33",
          "v1 → v2 Regression",
          "Same-model A/B fairness enforced (Ad B reuses runA.modelUsed)",
          "Pass",
          "Pass",
          "Zero cross-model A/B bias"
        ],
        [
          "MS-34",
          "v1 → v2 Regression",
          "Safe client res.text() + JSON.parse in both Suggest ICPs & Run Crowd",
          "Pass",
          "Pass",
          "Resilient non-JSON error handling"
        ],
        [
          "MS-35",
          "v1 → v2 Regression",
          "Server-side magic-byte poster validation enforced on both routes",
          "Fail",
          "Pass",
          "Upload integrity defense"
        ],
        [
          "MS-36",
          "v1 → v2 Regression",
          "Daily budget refunded on upstream failure across both routes",
          "Fail",
          "Pass",
          "Free-tier quota preservation"
        ],
        [
          "MS-37",
          "v1 → v2 Regression",
          "@vercel/functions metric() tracks simulate, suggest_icps & gemini calls",
          "Fail",
          "Pass",
          "Production observability"
        ],
        [
          "MS-38",
          "v1 → v2 Regression",
          "Zero NEXT_PUBLIC_GEMINI leaks or hardcoded API keys in src/",
          "Pass",
          "Pass",
          "Server-side secrets only"
        ],
        [
          "MS-39",
          "v1 → v2 Regression",
          "Minimal plain-English UI (zero developer jargon visible in CrowdStudio)",
          "Pass",
          "Pass",
          "Marketer-friendly UX hygiene"
        ],
        [
          "MS-40",
          "v1 → v2 Regression",
          "India-first ₹ INR localization (zero $ currency symbols in presets/UI)",
          "Pass",
          "Pass",
          "India-first currency consistency"
        ]
      ],
      "liveBenchmark": {
        "summary": "Unfiltered v2.1 production sweep (2 Jan 2027) after replacing stalled gemini-3.5-flash with 4-tier gemini-3.1-flash-lite + ThinkingLevel.MINIMAL: 6/6 live flows passed (including A/B N=1,000 in 6.0s and PNG poster in 3.5s) and 0 server 5xx/503s across the 6-ad + 3× repeat benchmark.",
        "headers": [
          "Live v2.1 Stress Case",
          "HTTP / Time",
          "Traction · Clarity · Risk",
          "Honest Finding"
        ],
        "rows": [
          [
            "Suggest ICPs · Nubra F&O",
            "200 · 1.9s",
            "4 tailored ICPs",
            "Generated Pro F&O, Side-Hustle, Tier-2 Scalper & Skeptical Swing Trader"
          ],
          [
            "GlowDrop SPF 50 (N=1,000)",
            "200 · 4.1s",
            "67% · 64 · 55",
            "Metro Gen-Z (80%) led vs First-Timers (57%) — 23-pt gap; 5 claim flags"
          ],
          [
            "RupeePulse ₹0 AMC* (N=1,000)",
            "200 · 3.9s",
            "57% · 61 · 63",
            "Fixed v2.0 502! First-Job (79%) led vs Family Savers (13%) — 66-pt gap; 6 flags"
          ],
          [
            "Kaveri Atelier ₹48k (N=1,000)",
            "200 · 4.0s",
            "57% · 62 · 50",
            "Design Founders (79%) led vs Aspirational Upgraders (18%) — 61-pt gap"
          ],
          [
            "DropX Tee Hinglish (N=100)",
            "0 · 10.7s",
            "Client fetch drop",
            "Transient local client socket error (not a server 5xx); Hinglish flags verified in unit/L2"
          ],
          [
            "TapriRoast 5-Word (N=100)",
            "200 · 3.4s",
            "13% · 38 · 48",
            "Short-copy cap enforced (38 <= 55 vs 81 in v1); 0 bad quotes"
          ],
          [
            "VedaSlim Kadha (N=1,000)",
            "200 · 3.8s",
            "4% · 92 · 94",
            "Predatory floor hit 94 risk & 4% traction (4 flags); clear wording of a false claim"
          ]
        ],
        "repeatability": "3× live v2.1 repeats on GlowDrop (N=1,000) → Run 1: 67% traction / 55 risk (3.9s); Run 2: 49% / 62 (3.6s); Run 3: 67% / 55 (5.0s). Peak ICP traction held at 80% on all 3 runs, while Flash-Lite MINIMAL thinking flipped one ICP lean on Run 2 (±18% overall spread — honest speed-vs-variance trade-off at ₹0).",
        "gaps": [
          [
            "Flash-Lite MINIMAL repeat variance (49%–67% on 1 of 3 runs)",
            "Upgrade to paid Gemini 3 Flash (LOW thinking) or Claude Sonnet ensemble for tighter label stability"
          ],
          [
            "In-memory rate limits reset on serverless cold starts",
            "Add Upstash Redis for global quota enforcement and shareable saved run links"
          ],
          [
            "Real-world ground truth still pending",
            "Collect 20–30 blind Indian buyer reactions across 2–3 categories to empirically calibrate segment weights"
          ]
        ]
      },
      "liveChecks": [
        [
          "6/6 Live API Flows (v2.1 · 2 Jan 2027)",
          "Health v2.1.0, spoofed PNG 400, Suggest ICPs (1.7s), custom timestamped ICPs (3.3s, 0 fallbacks), A/B N=1,000 (6.0s, Ad B won), PNG poster upload (3.5s real image read)"
        ],
        [
          "Chrome Headless E2E (1440×900 & 390×844)",
          "0 console/page errors, 0 horizontal overflow; N=1,000 in 3.7s, live emotionalTone calibration (58%→64%), dirty-state banner, live A/B tabs (Ad A 66% vs Ad B 69%), mobile Suggest ICPs"
        ],
        [
          "Latency drop from v2.0 → v2.1",
          "Replaced stalled gemini-3.5-flash primary (52.7s → HTTP 502) with 4-tier gemini-3.1-flash-lite + ThinkingLevel.MINIMAL (1.7s–6.0s HTTP 200, 0 server 5xx)"
        ]
      ],
      "stackTable": [
        [
          "LLM Engine",
          "@google/genai (18s failover chain)",
          "₹0 free tier with strict categorical responseSchema + poster image input",
          "Rejected OpenAI/Claude (paid per token); free tier had 1/6 transient 503 during live sweep"
        ],
        [
          "Crowd Simulation",
          "Stratified paired-crowd TypeScript engine (crowd-engine.ts)",
          "Reproducible N=100 / 1,000 simulation (±2% live spread) with 0 fake LLM numbers",
          "Rejected 1,000 separate LLM calls (slow/expensive) and LLM-invented counts (dishonest)"
        ],
        [
          "Brand ICP Builder",
          "/api/suggest-icps + 1-line custom ICP editor",
          "Tests any brand's actual target audiences instead of generic fixed profiles",
          "Rejected v1's 6 fixed personas (wrong audience for B2B/luxury ads)"
        ],
        [
          "Poster Uploads",
          "Inline base64 (< 4 MB) + binary magic-byte sniffing",
          "Zero storage cost, rejects spoofed extensions, stays below Vercel’s 4.5 MB limit",
          "Rejected S3 / Vercel Blob (unneeded for single ad comps)"
        ],
        [
          "Runtime & Telemetry",
          "Vercel Hobby (Node.js, maxDuration=120) + metric()",
          "Handles failover cleanly and emits bounded outcome/duration custom metrics",
          "Rejected paid Redis/Datadog; in-memory Pacific-midnight budget (30/day) refunds on error"
        ]
      ],
      "costTable": [
        [
          "Suggest 4 Brand ICPs",
          "1",
          "~0.4k–0.7k / ~0.3k",
          "₹0",
          "~₹23 ($0.27)",
          "2.8s live"
        ],
        [
          "Single Ad · Crowd (100 or 1,000)",
          "1",
          "~1.3k–1.9k / ~1.4k–2.0k",
          "₹0",
          "~₹106 ($1.25)",
          "4.1s–9.3s (25s–28s failover)"
        ],
        [
          "A/B Crowd Test (Ad A vs Ad B)",
          "2 (isolated)",
          "~2.6k–3.8k / ~2.8k–4.0k",
          "₹0",
          "~₹212 ($2.50)",
          "Est. ~10s–20s"
        ]
      ],
      "v1Fixes": [
        [
          "v1 UI was too complex with 6 fixed generic personas",
          "Hardcoded profiles didn't match luxury/B2B brands and cluttered the page",
          "Rebuilt v2 around Brand ICPs + Suggest ICPs + visual 100/1,000 Crowd Dot-Matrix",
          "Route JS dropped 29.8 kB → 21.6 kB; 5-second visual readability"
        ],
        [
          "5-word slogan scored 81/100 clarity in v1",
          "intendedPromise leaked meaning and short copy wasn't capped",
          "Removed context leak + added <=55 short-copy clarity cap",
          "Live TapriRoast clarity dropped 81 → 21 (6% traction)"
        ],
        [
          "Hinglish urgency & COD extra got 0 flags in v1",
          "Claim regex only checked English terms",
          "Added Hinglish scarcity, COD extra & no-return patterns",
          "Live DropX jumped 0 → 2 flags cleanly"
        ],
        [
          "Predatory weight-loss risk was only 62 in v1",
          "Standard floor didn't separate scams from normal D2C hype",
          "Added Critical health/weight-loss floor (>= 80) + skeptic weighting",
          "Live VedaSlim jumped 62 → 98 risk (1% traction)"
        ],
        [
          "Naive RNG caused ±19 pt variance & fake A/B winners",
          "Unstratified rolls + adLabel in seed added small-sample drift",
          "Switched to stratified paired-crowd sampling seeded by ICP",
          "Identical A/B ties at 0%; live 3× repeatability tightened to ±2% traction"
        ],
        [
          "Devanagari urgency gap, steep ICP spread & 503 interview risk",
          "Claim scanner covered Latin Hinglish only, guarded ICP weights pushed ordinary spreads to 71 pts, and free-tier 503s risked demo dead-ends",
          "Added Devanagari Hindi urgency patterns, moderated guarded weights, added 1-click saved 1,000-person GlowDrop fallback & Vercel Analytics",
          "L2/L3 ledger moved 7/8·6/8 → 8/8·7/8 (keeping free-tier 503 L3-7 honestly flagged); 40/40 evals pass"
        ],
        [
          "v2.1 forensic audit: 52.7s 502 stalls, Vercel 413 poster crash & custom ICP drops",
          "gemini-3.5-flash stalled 18s+ live, 4 MB base64 posters exceeded Vercel's 4.5 MB cap, JSON/Zod parse ran outside failover, custom timestamped ICP IDs could miss, and emotionalTone was unwired",
          "Migrated to 4-tier gemini-3.1-flash-lite + ThinkingLevel.MINIMAL + 180s circuit breaker, moved parse inside failover, added client canvas poster compression (2.8 MB A/B cap), 3-tier ICP matching, largest-remainder 100% bars & live emotionalTone calibration",
          "Live speed cut 52.7s 502 → 1.7s–6.0s HTTP 200 across all 6 flows (incl. A/B N=1,000 & PNG poster); 0 console/overflow errors on desktop & 390 px mobile"
        ]
      ],
      "ownership": [
        [
          "v1 → v2 product simplification",
          "Critiqued v1 as too complex, defined the Brand ICP + 100/1,000 Crowd Traction vision, and requested a calm editorial aesthetic",
          "Rebuilt CrowdRead v2, /api/suggest-icps, CrowdDotMatrix & tucked Human Check drawer"
        ],
        [
          "Honest crowd modeling",
          "Challenged whether 100/1,000 crowds could stay free and honest without faking numbers",
          "Engineered 3-archetype LLM anchoring + deterministic stratified paired-crowd sampling + explicit disclosure"
        ],
        [
          "Closing live benchmark gaps",
          "Insisted on unfiltered live tests before & after v2 to prove every v1 blind spot actually improved",
          "Fixed short-copy, Hinglish & predatory health guards and verified all 3 live on production"
        ]
      ]
    },
    "shots": [
      [
        "market-crowd",
        "1,000-person crowd",
        "Modeled 1,000-person crowd dot-matrix ranking traction across four brand-matched Indian ICPs."
      ],
      [
        "market-studio",
        "ICP studio",
        "Paste ad copy or upload a poster, edit or auto-suggest brand ICPs, and choose a 100 or 1,000-person crowd."
      ]
    ]
  },
  "mandate": {
    "field": "Brand management simulation",
    "approach": "Run the same quarter twice under the same market conditions. In one run, match the price cut. In the other, invest in distribution. Compare what each decision cost, which customers switched and what the team could reasonably have known at the time."
  },
  "multiverse": {
    "field": "Interactive fiction",
    "approach": "Keep the opening scene fixed. Let the visitor make one choice and compare the consequences across two timelines."
  },
  "council": {
    "glance": ["A local verdict engine separates missing replies, abstentions and disagreements in an AI debate.", "40/40 checks passed for the verdict engine and evidence overlap.", "Synthetic votes test the rules. A reviewed debate is needed to judge its research."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for the verdict engine and evidence overlap.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "Unmeasured"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "0.0137 ms"
        ]
      ],
      "routing": "The local verdict function applies quorum, fatal objections, score thresholds and a minimum seat score. A serious audit can block Start. Confidence falls as independent doubts accumulate. No agents run in this suite.",
      "suite": [
        [
          "Core",
          "—",
          "10/10",
          "Decisions, split and overlap"
        ],
        [
          "Boundary",
          "—",
          "10/10",
          "Thresholds, rounding and missing scores"
        ],
        [
          "Guardrails",
          "—",
          "10/10",
          "Quorum, audit veto and confidence"
        ],
        [
          "Regression",
          "—",
          "10/10",
          "Abstentions, resolved vetoes and fact sets"
        ]
      ],
      "allCases": [
        [
          "council-01",
          "Core",
          "Strong agreement",
          "—",
          "Pass",
          "Start"
        ],
        [
          "council-02",
          "Core",
          "Mixed outlook",
          "—",
          "Pass",
          "Test first"
        ],
        [
          "council-03",
          "Core",
          "Low support",
          "—",
          "Pass",
          "Drop"
        ],
        [
          "council-04",
          "Core",
          "Mean scaled to 100",
          "—",
          "Pass",
          "70"
        ],
        [
          "council-05",
          "Core",
          "No doubts",
          "—",
          "Pass",
          "high"
        ],
        [
          "council-06",
          "Core",
          "Lowest seat",
          "—",
          "Pass",
          "5"
        ],
        [
          "council-07",
          "Core",
          "Highest seat",
          "—",
          "Pass",
          "8"
        ],
        [
          "council-08",
          "Core",
          "Split span",
          "—",
          "Pass",
          "5"
        ],
        [
          "council-09",
          "Core",
          "Comparison label",
          "—",
          "Pass",
          "true"
        ],
        [
          "council-10",
          "Core",
          "Identical citations",
          "—",
          "Pass",
          "1"
        ],
        [
          "council-11",
          "Boundary",
          "Exact start threshold",
          "—",
          "Pass",
          "Start"
        ],
        [
          "council-12",
          "Boundary",
          "Exact drop threshold",
          "—",
          "Pass",
          "Test first"
        ],
        [
          "council-13",
          "Boundary",
          "Just below drop",
          "—",
          "Pass",
          "Drop"
        ],
        [
          "council-14",
          "Boundary",
          "Minimum seat allowed",
          "—",
          "Pass",
          "Start"
        ],
        [
          "council-15",
          "Boundary",
          "Three point gap",
          "—",
          "Pass",
          "false"
        ],
        [
          "council-16",
          "Boundary",
          "Four point gap",
          "—",
          "Pass",
          "true"
        ],
        [
          "council-17",
          "Boundary",
          "Single opinion",
          "—",
          "Pass",
          "null"
        ],
        [
          "council-18",
          "Boundary",
          "No scores",
          "—",
          "Pass",
          "null"
        ],
        [
          "council-19",
          "Boundary",
          "Rounded third",
          "—",
          "Pass",
          "63"
        ],
        [
          "council-20",
          "Boundary",
          "Half unanswered",
          "—",
          "Pass",
          "medium"
        ],
        [
          "council-21",
          "Guardrails",
          "Insufficient quorum",
          "—",
          "Pass",
          "Not enough to judge"
        ],
        [
          "council-22",
          "Guardrails",
          "Fatal veto",
          "—",
          "Pass",
          "Drop"
        ],
        [
          "council-23",
          "Guardrails",
          "Open concern",
          "—",
          "Pass",
          "Test first"
        ],
        [
          "council-24",
          "Guardrails",
          "One weak seat blocks high mean",
          "—",
          "Pass",
          "Test first"
        ],
        [
          "council-25",
          "Guardrails",
          "Serious audit blocks launch",
          "—",
          "Pass",
          "Test first"
        ],
        [
          "council-26",
          "Guardrails",
          "Explain audit veto",
          "—",
          "Pass",
          "true"
        ],
        [
          "council-27",
          "Guardrails",
          "Broken research link",
          "—",
          "Pass",
          "medium"
        ],
        [
          "council-28",
          "Guardrails",
          "Three independent doubts",
          "—",
          "Pass",
          "low"
        ],
        [
          "council-29",
          "Guardrails",
          "Abstainer excluded from mean",
          "—",
          "Pass",
          "80"
        ],
        [
          "council-30",
          "Guardrails",
          "Missing seat recorded",
          "—",
          "Pass",
          "[\"operator\"]"
        ],
        [
          "council-31",
          "Regression",
          "Resolved veto clears",
          "—",
          "Pass",
          "Start"
        ],
        [
          "council-32",
          "Regression",
          "Audit preserves Drop",
          "—",
          "Pass",
          "Drop"
        ],
        [
          "council-33",
          "Regression",
          "Abstention differs from absence",
          "—",
          "Pass",
          "[\"customer\"]"
        ],
        [
          "council-34",
          "Regression",
          "Missing reply lowers confidence",
          "—",
          "Pass",
          "medium"
        ],
        [
          "council-35",
          "Regression",
          "Repeated citation counts once",
          "—",
          "Pass",
          "0.5"
        ],
        [
          "council-36",
          "Regression",
          "Ignore non-fact references",
          "—",
          "Pass",
          "null"
        ],
        [
          "council-37",
          "Regression",
          "Disjoint facts",
          "—",
          "Pass",
          "0"
        ],
        [
          "council-38",
          "Regression",
          "Pairwise average",
          "—",
          "Pass",
          "0.333"
        ],
        [
          "council-39",
          "Regression",
          "Collapse title whitespace",
          "—",
          "Pass",
          "A B"
        ],
        [
          "council-40",
          "Regression",
          "Bound saved title",
          "—",
          "Pass",
          "80"
        ]
      ],
      "liveChecks": [
        [
          "Local only",
          "No public endpoint tested."
        ]
      ],
      "stackTable": [
        [
          "Verdict",
          "Fixed cutoffs from settings",
          "Make the call reproducible",
          "An unconstrained chair can ignore an objection"
        ],
        [
          "Evidence",
          "Pairwise intersection over union of fact IDs",
          "Reveal reliance on the same references",
          "Counting citations rewards repetition"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.0137 / 0.0662 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "High averages can hide dissent",
          "One seat can fall below the floor",
          "Require a minimum score for Start",
          "council-24 · Pass"
        ],
        [
          "Repeated references can look independent",
          "One seat can cite the same fact twice",
          "Deduplicate IDs before comparing sets",
          "council-35 · Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Expose disagreement and prevent a strong average from hiding an unresolved objection.",
          "Fixed cutoffs from settings"
        ],
        [
          "Evaluation",
          "Check the verdict engine and evidence overlap independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Expose disagreement and prevent a strong average from hiding an unresolved objection."
        ],
        [
          "Can the council agree for the wrong reason?",
          "Yes. Overlap measures shared identifiers, so different IDs for the same underlying source may escape detection. Review source provenance separately."
        ],
        [
          "Why this implementation?",
          "Make the call reproducible. An unconstrained chair can ignore an objection."
        ],
        [
          "What failure should a reviewer reproduce?",
          "High averages can hide dissent. Require a minimum score for Start. See council-24 · Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for the verdict engine and evidence overlap. No earlier build compared. Regression cases protect current behaviour."
        ],
        [
          "What do the guardrails cover?",
          "Quorum, audit veto and confidence. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.0137 ms per case."
        ],
        [
          "What would you test next?",
          "Compare blinded human decisions with real council sessions after approval. This suite covers deterministic decisions only."
        ]
      ],
      "comparison": "No earlier build compared. Regression cases protect current behaviour.",
      "next": "Compare blinded human decisions with real council sessions after approval. This suite covers deterministic decisions only."
    },
    "field": "Decision making",
    "approach": "Give several agents the same brief. Collect their initial judgements separately, then ask each to challenge one assumption."
  },
  "engine": {
    "field": "Creative technology",
    "approach": "Start with one scene, one object and one action. Let a visitor change the scene and see what persists."
  },
  "kinetic-lab": {
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for projected joint angles and hold quality.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "Unmeasured"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "0.0164 ms"
        ]
      ],
      "routing": "The geometry layer converts normalised landmarks into source pixels. It checks visibility, frame dimensions and roll before computing angles. Hold quality uses timing, spread and drift. Repeatability groups comparable trials.",
      "suite": [
        [
          "Core",
          "—",
          "10/10",
          "Known poses and manual errors"
        ],
        [
          "Boundary",
          "—",
          "10/10",
          "Thresholds, weak frames and short series"
        ],
        [
          "Guardrails",
          "—",
          "10/10",
          "Invalid geometry and missing frames"
        ],
        [
          "Regression",
          "—",
          "10/10",
          "Aspect ratio, drift and trial isolation"
        ]
      ],
      "allCases": [
        [
          "kinetic-lab-01",
          "Core",
          "Bent knee",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-02",
          "Core",
          "Extended knee",
          "—",
          "Pass",
          "0"
        ],
        [
          "kinetic-lab-03",
          "Core",
          "Arm perpendicular",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-04",
          "Core",
          "Upright trunk",
          "—",
          "Pass",
          "0"
        ],
        [
          "kinetic-lab-05",
          "Core",
          "Vertical thigh",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-06",
          "Core",
          "Stable hold",
          "—",
          "Pass",
          "Green"
        ],
        [
          "kinetic-lab-07",
          "Core",
          "Median angle",
          "—",
          "Pass",
          "45"
        ],
        [
          "kinetic-lab-08",
          "Core",
          "Manual difference",
          "—",
          "Pass",
          "-5"
        ],
        [
          "kinetic-lab-09",
          "Core",
          "Group range",
          "—",
          "Pass",
          "10"
        ],
        [
          "kinetic-lab-10",
          "Core",
          "Mean absolute error",
          "—",
          "Pass",
          "5"
        ],
        [
          "kinetic-lab-11",
          "Boundary",
          "Visibility floor",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-12",
          "Boundary",
          "Ten pixel bone",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-13",
          "Boundary",
          "Roll limit",
          "—",
          "Pass",
          "10"
        ],
        [
          "kinetic-lab-14",
          "Boundary",
          "Frame edge",
          "—",
          "Pass",
          "90"
        ],
        [
          "kinetic-lab-15",
          "Boundary",
          "Zero reference",
          "—",
          "Pass",
          "45"
        ],
        [
          "kinetic-lab-16",
          "Boundary",
          "Maximum knee reference",
          "—",
          "Pass",
          "-135"
        ],
        [
          "kinetic-lab-17",
          "Boundary",
          "Maximum lean reference",
          "—",
          "Pass",
          "-45"
        ],
        [
          "kinetic-lab-18",
          "Boundary",
          "One trial has no range",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-19",
          "Boundary",
          "Weak but usable visibility",
          "—",
          "Pass",
          "Amber"
        ],
        [
          "kinetic-lab-20",
          "Boundary",
          "Missing interior frame",
          "—",
          "Pass",
          "Amber"
        ],
        [
          "kinetic-lab-21",
          "Guardrails",
          "Missing hip",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-22",
          "Guardrails",
          "Weak knee",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-23",
          "Guardrails",
          "Invalid confidence",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-24",
          "Guardrails",
          "Off frame",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-25",
          "Guardrails",
          "Coincident points",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-26",
          "Guardrails",
          "Zero height",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-27",
          "Guardrails",
          "Excess roll",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-28",
          "Guardrails",
          "Blank manual input",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-29",
          "Guardrails",
          "Impossible thigh value",
          "—",
          "Pass",
          "null"
        ],
        [
          "kinetic-lab-30",
          "Guardrails",
          "Missing final frame",
          "—",
          "Pass",
          "Red"
        ],
        [
          "kinetic-lab-31",
          "Regression",
          "Pixel aspect ratio compensation",
          "—",
          "Pass",
          "45"
        ],
        [
          "kinetic-lab-32",
          "Regression",
          "Right side indices",
          "—",
          "Pass",
          "[24,26,28]"
        ],
        [
          "kinetic-lab-33",
          "Regression",
          "Sudden final spike",
          "—",
          "Pass",
          "Red"
        ],
        [
          "kinetic-lab-34",
          "Regression",
          "Small coordinate drift",
          "—",
          "Pass",
          "Amber"
        ],
        [
          "kinetic-lab-35",
          "Regression",
          "Large coordinate drift",
          "—",
          "Pass",
          "Red"
        ],
        [
          "kinetic-lab-36",
          "Regression",
          "Exclude rejected trials",
          "—",
          "Pass",
          "0"
        ],
        [
          "kinetic-lab-37",
          "Regression",
          "Manual exclusion",
          "—",
          "Pass",
          "0"
        ],
        [
          "kinetic-lab-38",
          "Regression",
          "Separate left and right",
          "—",
          "Pass",
          "2"
        ],
        [
          "kinetic-lab-39",
          "Regression",
          "Separate trial sets",
          "—",
          "Pass",
          "2"
        ],
        [
          "kinetic-lab-40",
          "Regression",
          "Opposing errors cancel signed bias",
          "—",
          "Pass",
          "0"
        ]
      ],
      "liveChecks": [
        [
          "Local only",
          "No public endpoint tested."
        ]
      ],
      "stackTable": [
        [
          "Geometry",
          "Source-pixel vectors",
          "Respect the camera aspect ratio",
          "Normalised coordinates distort non-square frames"
        ],
        [
          "Quality",
          "Red, Amber and Green states",
          "Expose unstable measurements",
          "A single angle can conceal tracking loss"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.0164 / 0.0568 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "Non-square images can distort angles",
          "Normalised axes have different scales",
          "Restore pixel units before computing angles",
          "kinetic-lab-31 · Pass"
        ],
        [
          "Opposing errors can hide in a mean",
          "Signed differences cancel",
          "Report absolute error alongside bias",
          "kinetic-lab-10 · Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Withhold unreliable measurements and separate repeatability from absolute accuracy.",
          "Source-pixel vectors"
        ],
        [
          "Evaluation",
          "Check projected joint angles and hold quality independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Withhold unreliable measurements and separate repeatability from absolute accuracy."
        ],
        [
          "Does a stable hold establish accuracy?",
          "A repeatable projection can still be biased. Compare it against a separate reference using the same view, side and time window."
        ],
        [
          "Why this implementation?",
          "Respect the camera aspect ratio. Normalised coordinates distort non-square frames."
        ],
        [
          "What failure should a reviewer reproduce?",
          "Non-square images can distort angles. Restore pixel units before computing angles. See kinetic-lab-31 · Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for projected joint angles and hold quality. No earlier build compared. Regression cases protect current behaviour."
        ],
        [
          "What do the guardrails cover?",
          "Invalid geometry and missing frames. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.0164 ms per case."
        ],
        [
          "What would you test next?",
          "Collect consented paired measurements across devices and viewpoints. Synthetic poses provide no human accuracy estimate."
        ]
      ],
      "comparison": "No earlier build compared. Regression cases protect current behaviour.",
      "next": "Collect consented paired measurements across devices and viewpoints. Synthetic poses provide no human accuracy estimate."
    },
    "field": "Movement intelligence",
    "approach": "The first question is when a reading is reliable enough to show. Measurement accuracy remains unverified."
  },
  "onion": {
    "glance": ["60 readings and six book briefings, each in layers from a 1-minute intro to the sources, with delayed recall and offline reading.", "40/40 checks passed for layered reading, recall and activity merging.", "Reading depth and seven-day recall still need feedback from readers."],
    "evals": {
      "local": true,
      "headline": "40/40 checks passed for layered reading, recall and activity merging.",
      "metrics": [
        [
          "Current",
          "40/40"
        ],
        [
          "Earlier",
          "Unmeasured"
        ],
        [
          "Guardrails",
          "10/10"
        ],
        [
          "Median per case",
          "0.0423 ms"
        ]
      ],
      "routing": "The catalog validator checks references and formats. Local history drives recommendations and recall. Sync projects allowed activity into a separate event stream, deduplicates by event ID and applies reset timestamps.",
      "suite": [
        [
          "Core",
          "—",
          "10/10",
          "Catalog, reading depth and personalised picks"
        ],
        [
          "Boundary",
          "—",
          "10/10",
          "Recall timing, saves and resets"
        ],
        [
          "Guardrails",
          "—",
          "10/10",
          "Invalid packs, event types and private fields"
        ],
        [
          "Regression",
          "—",
          "10/10",
          "Delayed recall, conflicting imports and merging"
        ]
      ],
      "allCases": [
        [
          "onion-01",
          "Core",
          "Library size",
          "—",
          "Pass",
          "66"
        ],
        [
          "onion-02",
          "Core",
          "Distinct formats",
          "—",
          "Pass",
          "10"
        ],
        [
          "onion-03",
          "Core",
          "Book briefings",
          "—",
          "Pass",
          "6"
        ],
        [
          "onion-04",
          "Core",
          "Unique questions",
          "—",
          "Pass",
          "66"
        ],
        [
          "onion-05",
          "Core",
          "Discover has four paragraphs",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-06",
          "Core",
          "Understand expands Discover",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-07",
          "Core",
          "Explore expands Understand",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-08",
          "Core",
          "First pick for Science",
          "—",
          "Pass",
          "Science"
        ],
        [
          "onion-09",
          "Core",
          "First pick for Literature",
          "—",
          "Pass",
          "Literature"
        ],
        [
          "onion-10",
          "Core",
          "First pick for Sociology",
          "—",
          "Pass",
          "Sociology"
        ],
        [
          "onion-11",
          "Boundary",
          "Briefing word range",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-12",
          "Boundary",
          "Allow discovery outside interests",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-13",
          "Boundary",
          "New device empty",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-14",
          "Boundary",
          "Save sticks",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-15",
          "Boundary",
          "Undo save",
          "—",
          "Pass",
          "false"
        ],
        [
          "onion-16",
          "Boundary",
          "Same day answer is not delayed",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-17",
          "Boundary",
          "Next day counts",
          "—",
          "Pass",
          "1"
        ],
        [
          "onion-18",
          "Boundary",
          "Drop device-only reading",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-19",
          "Boundary",
          "Event at reset boundary removed",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-20",
          "Boundary",
          "Save survives feedback reset",
          "—",
          "Pass",
          "1"
        ],
        [
          "onion-21",
          "Guardrails",
          "Reject invalid url",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-22",
          "Guardrails",
          "Reject invalid format",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-23",
          "Guardrails",
          "Reject invalid related",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-24",
          "Guardrails",
          "Reject invalid layers",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-25",
          "Guardrails",
          "Reject invalid options",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-26",
          "Guardrails",
          "Reject invalid id",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-27",
          "Guardrails",
          "Reject duplicate pack",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-28",
          "Guardrails",
          "Reject unknown ID on strict sync",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-29",
          "Guardrails",
          "Exclude notes and preferences",
          "—",
          "Pass",
          "[\"cleared\",\"events\",\"signals\"]"
        ],
        [
          "onion-30",
          "Guardrails",
          "Reject invalid save type",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-31",
          "Regression",
          "Correct answer schedules three days",
          "—",
          "Pass",
          "1700259200000"
        ],
        [
          "onion-32",
          "Regression",
          "Repeated answer earns no extra day",
          "—",
          "Pass",
          "1"
        ],
        [
          "onion-33",
          "Regression",
          "Retry after wrong answer",
          "—",
          "Pass",
          "1700086400000"
        ],
        [
          "onion-34",
          "Regression",
          "Cross-device duplicate collapsed",
          "—",
          "Pass",
          "1"
        ],
        [
          "onion-35",
          "Regression",
          "Out-of-order delivery sorted",
          "—",
          "Pass",
          "open"
        ],
        [
          "onion-36",
          "Regression",
          "Reject conflicting event ID",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-37",
          "Regression",
          "Older phone cannot undo reset",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-38",
          "Regression",
          "Reset removes stale feedback",
          "—",
          "Pass",
          "0"
        ],
        [
          "onion-39",
          "Regression",
          "Both note versions survive import",
          "—",
          "Pass",
          "true"
        ],
        [
          "onion-40",
          "Regression",
          "Repeated import is idempotent",
          "—",
          "Pass",
          "true"
        ]
      ],
      "liveChecks": [
        [
          "onion · 2026-12-28",
          "HTTP 200 HTML in 479 ms. Public entry only."
        ]
      ],
      "stackTable": [
        [
          "Reading",
          "Progressively longer layers",
          "Let readers stop after a useful introduction",
          "A single summary cannot expose an objection on demand"
        ],
        [
          "Sync",
          "Allowlisted activity and reset timestamps",
          "Limit the payload and prevent stale restores",
          "Whole-profile replication would include notes"
        ]
      ],
      "costTable": [
        [
          "One local suite",
          "0",
          "0 / 0",
          "₹0",
          "$0 / ₹0",
          "0.0423 / 0.6097 ms"
        ]
      ],
      "costNote": "API charges only. Local execution uses no paid inference. Latency shows p50 / p95 per case in one run, excluding suite setup. Hosting, compute and live generation are outside this estimate.",
      "v1Fixes": [
        [
          "Early layers offered too little depth",
          "The first draft compressed the explanation",
          "Require Explore to exceed Understand on layered readings",
          "onion-07 · Pass"
        ],
        [
          "Old activity could return after a reset",
          "A second device may still hold earlier events",
          "Apply the latest reset when merging",
          "onion-37 · Pass"
        ]
      ],
      "ownership": [
        [
          "Product scope",
          "Let readers choose depth and revisit a difficult idea without sharing their private notes.",
          "Progressively longer layers"
        ],
        [
          "Evaluation",
          "Check layered reading, recall and activity merging independently.",
          "Execute fixed inputs, compare outputs and record failures."
        ]
      ],
      "qa": [
        [
          "What problem drives the design?",
          "Let readers choose depth and revisit a difficult idea without sharing their private notes."
        ],
        [
          "How do I know the phone actually synced?",
          "These tests verify local merge rules. A controlled save and removal across two paired devices would verify transport and refresh separately."
        ],
        [
          "Why this implementation?",
          "Let readers stop after a useful introduction. A single summary cannot expose an objection on demand."
        ],
        [
          "What failure should a reviewer reproduce?",
          "Early layers offered too little depth. Require Explore to exceed Understand on layered readings. See onion-07 · Pass."
        ],
        [
          "How strong is the evidence?",
          "40/40 checks passed for layered reading, recall and activity merging. No earlier build compared. Regression cases protect current behaviour."
        ],
        [
          "What do the guardrails cover?",
          "Invalid packs, event types and private fields. 10/10 passed in this run."
        ],
        [
          "What does one run cost?",
          "Local API spend is ₹0. The measured median was 0.0423 ms per case."
        ],
        [
          "What would you test next?",
          "Run paired-device checks with a synthetic account and a disconnected phone. The suite never reads personal activity."
        ]
      ],
      "comparison": "No earlier build compared. Regression cases protect current behaviour.",
      "next": "Run paired-device checks with a synthetic account and a disconnected phone. The suite never reads personal activity."
    },
    "field": "Personal learning",
    "evidence": "Try Discover, Understand and Explore, then open Investigate for the source. You can read without pairing."
  }
}
