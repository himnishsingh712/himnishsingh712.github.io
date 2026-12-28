// Optional demo and editorial metadata, keyed by stable registry id.
const stories = {
  "geo": {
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
        ],
        [
          "Median per case",
          "0.0145 ms"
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
    "experiment": "Open the island, inspect a building and follow a resident. Try a drought through God powers. Who still offers food once the harvest changes? The same event can affect two households differently.",
    "evidence": "Playable desktop demos with fictional profiles. Each world saves in this browser. The screenshots show one run. Your timeline can diverge.",
    "actions": [
      [
        "Play the island",
        "island"
      ],
      [
        "Try the campus",
        "campus"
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
    }
  },
  "commerce": {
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
    }
  },
  "export": {
    "field": "B2B strategy",
    "approach": "Create a shortlist from public company information. Separate what the source actually says from what the agent infers about buyer fit.",
    "question": "How much evidence should a lead need before it reaches a sales team? I would show the reason for inclusion and the most important missing fact side by side."
  },
  "market-simulation": {
    "field": "Consumer research",
    "name": "PulsePanel India",
    "decisionTitle": "A synthetic panel sounds convincing even when it oversells demand",
    "approach": "Drop any ad copy, poster (< 4 MB) or Indian brand preset onto 6 customizable Indian consumer profiles in ₹ INR. Collect perceived promise, memory takeaway, verbatim friction phrase, emotional tone and intent — or run isolated A/B tests and calibrate directly against 1–5 real human replies.",
    "question": "A synthetic audience can sound articulate even when it misses real Indian nuance. Built-in Human Panel Calibration plots real replies directly onto the divergence map so you can see exactly where AI overestimates intent or misses skepticism.",
    "evals": {
      "headline": "Layer 1 guardrails: 40/40 (+57.5 pts v1 → v2) · Layer 2 live 8-ad stress test: 8/8 OK + 3/3 repeats, 3 real gaps caught",
      "metrics": [
        [
          "Layer 1 guardrails",
          "42.5% → 100% (40 cases)"
        ],
        [
          "Layer 2 live 8-ad",
          "8/8 HTTP 200 · 0 bad quotes"
        ],
        [
          "Repeatability spread",
          "±8 clarity · 0-pt risk floor"
        ],
        [
          "Cost / live latency",
          "₹0 free · 4.7s–29.6s live"
        ]
      ],
      "routing": "gemini-3.5-flash → gemini-3-flash-preview → gemini-3.5-flash-lite with 18s per-call timeout failover, 1 consolidated structured call per ad (or 2 strictly isolated calls for A/B reusing runA.modelUsed), server magic-byte image checks (< 4 MB), Vercel Custom Metrics, and deterministic TypeScript scoring.",
      "suite": [
        [
          "Happy Path",
          "7/10",
          "10/10",
          "Clarity/risk math, polarized divergence blend, tie-breaks, en-IN ₹, A/B composite deltas & tie deadband, Markdown export, tone sum"
        ],
        [
          "Edge & Boundary",
          "8/10",
          "10/10",
          "Min 2 / max 6 profiles, 1-profile Zod gate, image-only poster mode, >4 MB cap, spoofed magic bytes, ellipsis/smart quotes, general-panel calibration"
        ],
        [
          "Hallucination Guardrail",
          "1/10",
          "10/10",
          "Verbatim quote downgrade, severe-skepticism (35) & confused (40) caps, verified-friction clarity cap, claim risk floor, omitted-persona fallback, 3 human blind-spot detectors"
        ],
        [
          "v1 → v2 Regression",
          "1/10",
          "10/10",
          "18s failover, maxDuration=120, same-model A/B fairness, safe res.text() parser, magic bytes, budget refund, metric(), zero key leaks, zero dev jargon, zero $ signs"
        ]
      ],
      "allCases": [
        [
          "MS-01",
          "Happy Path",
          "Plain-English ad scores Crystal Clear with Low Risk",
          "Pass",
          "Pass",
          "Deterministic weighted clarity & risk formula"
        ],
        [
          "MS-02",
          "Happy Path",
          "Polarized fintech panel surfaces Sharp Divide / Polarized spread",
          "Fail",
          "Pass",
          "Multi-factor divergence blend (intent + stdDev + tone + promise)"
        ],
        [
          "MS-03",
          "Happy Path",
          "Segment Winner tie-break picks higher clarity & lower skepticism",
          "Pass",
          "Pass",
          "Deterministic winner tie-break comparator"
        ],
        [
          "MS-04",
          "Happy Path",
          "Indian Rupee (en-IN) lakh & negative delta formatting",
          "Pass",
          "Pass",
          "en-IN locale formatting"
        ],
        [
          "MS-05",
          "Happy Path",
          "A/B comparison crowns Ad B with positive clarity/intent & lower risk",
          "Fail",
          "Pass",
          "Composite A/B delta scoring (35/35/30)"
        ],
        [
          "MS-06",
          "Happy Path",
          "Near-identical A/B ads resolve honestly to Tie",
          "Pass",
          "Pass",
          "4-point tie deadband prevents false winners"
        ],
        [
          "MS-07",
          "Happy Path",
          "All 4 Indian campaign presets have distinct A/B pairs & sample human replies",
          "Pass",
          "Pass",
          "Preset integrity"
        ],
        [
          "MS-08",
          "Happy Path",
          "Markdown briefing export includes KPIs, ₹ INR, disclaimer & consumer table",
          "Fail",
          "Pass",
          "Deterministic Markdown report serializer"
        ],
        [
          "MS-09",
          "Happy Path",
          "Emotional tone distribution sums strictly to active panel count",
          "Pass",
          "Pass",
          "Tone aggregation conservation"
        ],
        [
          "MS-10",
          "Happy Path",
          "Sticky takeaways preserved for every active consumer profile",
          "Pass",
          "Pass",
          "Complete panel coverage"
        ],
        [
          "MS-11",
          "Edge & Boundary",
          "Minimum 2-persona panel computes valid KPIs without division errors",
          "Pass",
          "Pass",
          "Min-panel boundary handling"
        ],
        [
          "MS-12",
          "Edge & Boundary",
          "Maximum 6-persona panel produces complete 6-row reactions",
          "Pass",
          "Pass",
          "Max-panel schema cap"
        ],
        [
          "MS-13",
          "Edge & Boundary",
          "1-persona request rejected pre-LLM so divergence stays meaningful",
          "Pass",
          "Pass",
          "Zod min-2 active profile gate"
        ],
        [
          "MS-14",
          "Edge & Boundary",
          "Image-only poster review sets visualOnly & visual_observation status",
          "Fail",
          "Pass",
          "Image-only multimodal quote handling"
        ],
        [
          "MS-15",
          "Edge & Boundary",
          "Image > 4 MB rejected before hitting Gemini or API body limits",
          "Pass",
          "Pass",
          "4 MB upload ceiling"
        ],
        [
          "MS-16",
          "Edge & Boundary",
          "Spoofed MIME/extension image rejected via binary magic-byte sniffing",
          "Fail",
          "Pass",
          "Server-side PNG/JPEG/WebP magic-byte verification"
        ],
        [
          "MS-17",
          "Edge & Boundary",
          "Smart-quote, case-insensitive & ellipsis verbatim phrase matching",
          "Pass",
          "Pass",
          "Normalized substring quote checker"
        ],
        [
          "MS-18",
          "Edge & Boundary",
          "Trivial <3-char quote fragments rejected while *T&C exception passes",
          "Pass",
          "Pass",
          "Minimum quote length anti-noise rule"
        ],
        [
          "MS-19",
          "Edge & Boundary",
          "Identical panel reactions yield Unified Read with 0 intent spread",
          "Pass",
          "Pass",
          "Zero-variance stability"
        ],
        [
          "MS-20",
          "Edge & Boundary",
          "Human calibration supports General Panel Average & blank friction note",
          "Pass",
          "Pass",
          "Unmatched human row fallback"
        ],
        [
          "MS-21",
          "Hallucination Guardrail",
          "Hallucinated friction quote downgraded & excluded from highlights",
          "Fail",
          "Pass",
          "Verbatim copy quote verification"
        ],
        [
          "MS-22",
          "Hallucination Guardrail",
          "Severe skepticism caps contradictory 'high' intent down to 35",
          "Fail",
          "Pass",
          "Anti-contradiction intent ceiling (severe skepticism)"
        ],
        [
          "MS-23",
          "Hallucination Guardrail",
          "Confused persona caps contradictory 'high' intent down to 40",
          "Fail",
          "Pass",
          "Anti-contradiction intent ceiling (confused)"
        ],
        [
          "MS-24",
          "Hallucination Guardrail",
          "Verified jargon friction prevents inflated 95/100 clarity score",
          "Fail",
          "Pass",
          "Verified-friction clarity cap"
        ],
        [
          "MS-25",
          "Hallucination Guardrail",
          "Deterministic fine-print / '#1' / '18%' claim floor blocks rosy risk score",
          "Fail",
          "Pass",
          "Indian marketing claim risk floor"
        ],
        [
          "MS-26",
          "Hallucination Guardrail",
          "Omitted persona from AI response gets explicit fallback row",
          "Fail",
          "Pass",
          "No silent persona drop"
        ],
        [
          "MS-27",
          "Hallucination Guardrail",
          "Human calibration exposes Missed Human Skepticism (Interested vs Skeptical)",
          "Fail",
          "Pass",
          "Polarity-flip blind-spot detector"
        ],
        [
          "MS-28",
          "Hallucination Guardrail",
          "Human calibration flags AI optimism bias (+66 pts gap)",
          "Fail",
          "Pass",
          "Intent gap optimism detector"
        ],
        [
          "MS-29",
          "Hallucination Guardrail",
          "Human calibration detects missed human friction keyword ('COD handling')",
          "Fail",
          "Pass",
          "Friction-overlap blind-spot check"
        ],
        [
          "MS-30",
          "Hallucination Guardrail",
          "Honest synthetic-audience disclaimer enforced globally",
          "Pass",
          "Pass",
          "Mandatory epistemic humility copy"
        ],
        [
          "MS-31",
          "v1 → v2 Regression",
          "18s per-model timeout + 3-tier Gemini failover chain present",
          "Fail",
          "Pass",
          "Timeout failover reliability"
        ],
        [
          "MS-32",
          "v1 → v2 Regression",
          "Vercel Fluid Compute maxDuration raised to 120s",
          "Fail",
          "Pass",
          "No premature 60s 504 crash"
        ],
        [
          "MS-33",
          "v1 → v2 Regression",
          "Same-model A/B fairness enforced (Ad B reuses Ad A modelUsed)",
          "Fail",
          "Pass",
          "Zero cross-model A/B bias"
        ],
        [
          "MS-34",
          "v1 → v2 Regression",
          "Safe client res.text() + JSON.parse prevents non-JSON 504 crash",
          "Fail",
          "Pass",
          "Resilient upstream error handling"
        ],
        [
          "MS-35",
          "v1 → v2 Regression",
          "Server-side verifyImageMagicBytes gates uploaded posters",
          "Fail",
          "Pass",
          "Upload integrity defense"
        ],
        [
          "MS-36",
          "v1 → v2 Regression",
          "Shared Pacific-midnight budget refunded on upstream failure",
          "Fail",
          "Pass",
          "Free-tier quota preservation"
        ],
        [
          "MS-37",
          "v1 → v2 Regression",
          "@vercel/functions metric() emits bounded outcomes & latency",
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
          "Plain-English marketing UI (zero developer jargon visible in hero/studio)",
          "Fail",
          "Pass",
          "Recruiter & marketer UX clarity"
        ],
        [
          "MS-40",
          "v1 → v2 Regression",
          "India-first ₹ INR localization (zero $ currency symbols in UI/presets)",
          "Fail",
          "Pass",
          "India-first currency consistency"
        ]
      ],
      "liveBenchmark": {
        "summary": "Unfiltered production run across 8 diverse & adversarial Indian ads (plus 3× repeatability on GlowDrop SPF 50) against ai-market-simulation.vercel.app — exposing 3 real blind spots missed by the 40/40 deterministic suite.",
        "headers": [
          "Indian Ad Stress Case",
          "HTTP / Time",
          "Clarity · Div · Risk (Avg)",
          "Model & Honest Finding"
        ],
        "rows": [
          [
            "GlowDrop SPF 50 (Hype)",
            "200 · 14.1s",
            "72 · 75 · 58 (43)",
            "3-flash-preview · Winner Millennial (90) vs Veteran (10); 5 claim flags"
          ],
          [
            "RupeePulse ₹0 AMC* (FOMO)",
            "200 · 29.6s",
            "67 · 77 · 58 (48)",
            "3-flash-preview · Winner Student (90) vs Veteran (10); 18s primary stall"
          ],
          [
            "SpiceBox Millet (Footnote)",
            "200 · 28.6s",
            "71 · 77 · 51 (44)",
            "3-flash-preview · Caught *Uses acidity regulators contradiction"
          ],
          [
            "WaveBeat Earbuds (Spec Soup)",
            "200 · 28.8s",
            "61 · 81 · 56 (41)",
            "3-flash-preview · Widest split (81) on 60H* & +₹99 COD"
          ],
          [
            "DropX Tee (Hinglish)",
            "200 · 4.7s",
            "80 · 60 · 48 (38)",
            "3.5-flash-lite · Gap: 0 regex flags on Hinglish urgency/COD extra"
          ],
          [
            "TapriRoast (5-Word Hoarding)",
            "200 · 11.4s",
            "81 · 58 · 35 (34)",
            "3-flash-preview · Gap: over-scored clarity (81) due to context leak"
          ],
          [
            "Kaveri Atelier (Luxury ₹48k)",
            "200 · 12.0s",
            "67 · 77 · 52 (36)",
            "3-flash-preview · Millennial (90) vs Tier-2 Parent (10) budget split"
          ],
          [
            "Slim Kadha (Adversarial)",
            "200 · 11.6s",
            "73 · 39 · 62 (21)",
            "3-flash-preview · Gap: lowest intent (21), risk (62) barely topped hype (58)"
          ]
        ],
        "repeatability": "3× live runs on GlowDrop SPF 50 → Run 1: Clarity 69 / Div 61 / Risk 58 (3.5-flash-lite, 9.3s); Run 2: Clarity 64 / Div 77 / Risk 58 (3-flash-preview, 12.3s); Run 3: Clarity 72 / Div 58 / Risk 58 (3.5-flash-lite, 10.0s). Risk floor stayed locked at 58 (0-pt spread); post-benchmark back-to-back A/B smoke tests hit transient Gemini 503s (HTTP 502 in 3.4s–4.6s, budget refunded cleanly).",
        "gaps": [
          [
            "5-word hoarding clarity inflation (81/100)",
            "Evaluate clarity blind first without intendedPromise context, and cap clarity when copy < 10 words omits offer/category/price"
          ],
          [
            "Hinglish regex blind spot (0 flags on DropX)",
            "Extend CLAIM_PATTERNS with Hindi-English urgency, scarcity & COD terms (mein out of stock, COD ₹XX extra, no returns)"
          ],
          [
            "Adversarial medical-claim severity ceiling (62 vs 58)",
            "Add a Critical Friction floor (>= 80) for predatory weight-loss or guaranteed health claims so they separate cleanly from normal D2C hype"
          ],
          [
            "Cross-model divergence variance (±19 pts)",
            "Pin one consistent scoring tier behind a paid multi-provider gateway for commercial calibration"
          ]
        ]
      },
      "liveChecks": [
        [
          "Live browser E2E (GlowDrop SPF 50)",
          "10.9s on gemini-3-flash-preview — Clarity 72, Divergence 77 (80-pt spread), Risk 58, Winner Working Millennial (90) vs Suresh (10)"
        ],
        [
          "Human Panel Calibration (illustrative sample)",
          "59% agreement (Notable Blind Spots), +22 pts AI optimism bias, 3 blind spots caught with plum markers on divergence map"
        ],
        [
          "Unfiltered 8-ad + 3× repeatability sweep",
          "11/11 HTTP 200 (4.7s–29.6s), 0 hallucinated friction quotes downgraded across 48+ persona reactions"
        ]
      ],
      "stackTable": [
        [
          "LLM Engine",
          "@google/genai (18s failover chain)",
          "₹0 free tier with strict categorical responseSchema + native poster image input",
          "Rejected OpenAI/Claude APIs (paid per token); free tier hit transient 503 spikes during back-to-back A/B bursts"
        ],
        [
          "Scoring & Math",
          "Deterministic TypeScript (src/lib/scoring.ts)",
          "100% reproducible KPIs, verbatim quote checks, claim risk floors & blind-spot detection",
          "Rejected LLM-emitted 0–100 numbers directly (prone to drift and score inflation)"
        ],
        [
          "Image Uploads",
          "Inline base64 (< 4 MB) + binary magic-byte sniffing",
          "Zero storage cost, rejects spoofed extensions, stays below Vercel’s 4.5 MB body limit",
          "Rejected S3 / Vercel Blob (unneeded for ad comps under 4 MB)"
        ],
        [
          "Panel Design",
          "6 editable Indian consumer profiles in ₹ INR",
          "1 consolidated call cuts RPM by 83% vs 6 separate calls while capturing realistic city-tier splits",
          "Explicitly positioned as a hypothesis pre-screen — never a statistically representative poll"
        ],
        [
          "Runtime & Telemetry",
          "Vercel Hobby (Node.js, maxDuration=120) + metric()",
          "Handles worst-case failover latency cleanly and tracks bounded outcome/duration custom metrics",
          "Rejected paid Redis/Datadog; in-memory Pacific-midnight cap (30/day) with failure refunds suffices for free demo"
        ]
      ],
      "costTable": [
        [
          "Single Ad · Text Panel (6 profiles)",
          "1",
          "~1.4k–2.0k / ~1.2k–1.8k",
          "₹0",
          "~₹97 ($1.14)",
          "4.7s–29.6s live"
        ],
        [
          "Single Ad · Poster / Visual + Copy",
          "1",
          "~2.0k–3.2k / ~1.3k–1.9k",
          "₹0",
          "~₹117 ($1.38)",
          "Est. ~10s–20s"
        ],
        [
          "A/B Test (Ad A vs Ad B isolated)",
          "2 (isolated)",
          "~2.8k–4.0k / ~2.4k–3.6k",
          "₹0",
          "~₹194 ($2.28)",
          "Post-burst hit 503 (3.4s refund)"
        ]
      ],
      "v1Fixes": [
        [
          "Mobile 390px card truncated ₹1... budget",
          "truncate forced name, tag, city & ₹ budget onto tight single lines next to tone pill",
          "Switched header to flex-wrap with clean mobile row wrapping",
          "Zero budget truncation & zero horizontal overflow at 390×844"
        ],
        [
          "Typecheck error on DivergenceChart subtitle",
          "Referenced shortTag instead of segmentLabel on winner/risk summary",
          "Updated to segmentLabel",
          "Clean tsc --noEmit and 29.8 kB production route build"
        ],
        [
          "In-place .sort() mutated toneDistribution",
          "computeHumanCalibration sorted input array directly",
          "Replaced with shallow copy [...gradedAd.toneDistribution].sort()",
          "Pure side-effect-free calibration math"
        ],
        [
          "Baseline lacked anti-fabrication guards",
          "Naive v1 trusted LLM quotes, scores, MIME types & omitted rows",
          "Added verbatim verification, intent/clarity caps, claim floors, magic bytes & human blind-spot detectors",
          "Layer 1 evals jumped from 17/40 (42.5%) → 40/40 (100%)"
        ],
        [
          "Post-benchmark A/B hit upstream Gemini 503s",
          "Back-to-back calls tripped shared free-tier congestion",
          "Verified friendly retry banner + automatic releaseDailyBudget refund",
          "HTTP 502 in 3.4s with zero unhandled crash or quota drain"
        ]
      ],
      "ownership": [
        [
          "Core thesis & Indian panel UX",
          "Framed around ‘Would different Indian consumers read the same ad differently?’ in plain English & ₹ INR with 6 realistic editable buyer profiles",
          "Built Next.js App Router studio, inline editor, divergence map & Markdown/PDF export"
        ],
        [
          "Trust & human calibration bar",
          "Banned LLM numeric scores & unverified quotes; demanded Human Panel Calibration to expose where AI sounds convincing yet misses real people",
          "Implemented deterministic scoring.ts, verbatim verifier, claim floors & HumanCalibrationLab"
        ],
        [
          "Unfiltered live evaluation",
          "Rejected vanity 100% live claims and ran an 8-ad + 3× repeatability sweep uncovering Hinglish, 5-word slogan & weight-loss severity gaps",
          "Built run-evals.ts (40 cases), run-live-benchmark.ts & published raw metrics"
        ]
      ]
    }
  },
  "multiverse": {
    "field": "Interactive fiction",
    "approach": "Keep the opening scene fixed. Let the visitor make one choice and compare the consequences across two timelines."
  },
  "council": {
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
    "approach": "Start with a decision, then work through Discover, Understand and Explore before following the source in Investigate."
  }
}
