// Optional demo and editorial metadata, keyed by stable registry id.
const stories = {
  "geo": {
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
    "question": "Which elements should be fixed across channels, and where should a writer have room to adapt? I would keep factual claims fixed and give the writer control over tone."
  },
  "commerce": {
    "field": "Retail strategy",
    "name": "Agentic Commerce Engine",
    "decisionTitle": "Indian D2C pages hide what AI shoppers need most",
    "approach": "Paste any Indian product link to score AI Readability, Navigability and Shoppability, then compare your current page side-by-side against an Agentic AI-ready version in ₹ INR — or run a live AI shopper across Store A vs Store B.",
    "question": "Why do Indian D2C websites trip up AI shoppers? Pincode walls, hidden COD and shipping fees, coupon fine print and vague return rules stall autonomous buying before checkout."
  },
  "export": {
    "field": "B2B strategy",
    "approach": "Create a shortlist from public company information. Separate what the source actually says from what the agent infers about buyer fit.",
    "question": "How much evidence should a lead need before it reaches a sales team? I would show the reason for inclusion and the most important missing fact side by side."
  },
  "market-simulation": {
    "field": "Consumer research",
    "approach": "Give two audience groups the same pair of ads. Collect what each thinks the brand offers, what they remember and which phrase confused them.",
    "question": "A synthetic audience can sound convincing even when it is wrong. I would reserve a human comparison group and define the scoring criteria before looking at model outputs."
  },
  "multiverse": {
    "field": "Interactive fiction",
    "approach": "Keep the opening scene fixed. Let the visitor make one choice and compare the consequences across two timelines."
  },
  "council": {
    "field": "Decision making",
    "approach": "Give several agents the same brief. Collect their initial judgements separately, then ask each to challenge one assumption."
  },
  "engine": {
    "field": "Creative technology",
    "approach": "Start with one scene, one object and one action. Let a visitor change the scene and see what persists."
  },
  "kinetic-lab": {
    "field": "Movement intelligence",
    "approach": "The first question is when a reading is reliable enough to show. Measurement accuracy remains unverified."
  }
}
