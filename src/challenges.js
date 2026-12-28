// Local stress and task checks. No user activity.
const challenges = {
  "geo": {
    "score": "L2 4/8 · L3 5/8",
    "finding": "The matcher credited Apple for breakfast fruit and Gap for a coverage gap. It also counted Air India Express as Air India.",
    "scope": "Tests cover first-party URL attribution, retries and eight labelled sentences. The airline labels use separate operating brands. This measures text attribution, not visibility in live AI answers.",
    "limit": "Do brand teams make better decisions using the revised report? Compare blind reviewer decisions against the underlying answer set.",
    "cases": [
      [
        "L2-1",
        "shop.acme.test vs https://acme.test/store",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-2",
        "partners.test vs https://acme.test",
        "false",
        "false",
        "Pass"
      ],
      [
        "L2-3",
        "acme.test vs https://acme.test:443/",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-4",
        "acme.test. vs https://acme.test",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-5",
        "acme.test vs HTTPS://ACME.TEST/",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-6",
        "acme.test vs https://acme.test?utm_source=demo",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-7",
        "100 failed retries and one valid response",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-8",
        "No headline data should stay unscored",
        "null",
        "null",
        "Pass"
      ],
      [
        "L3-1",
        "Apple attribution · I ate an apple for breakfast.",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-2",
        "Apple attribution · The Apple laptop has a quiet keyboard.",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-3",
        "Gap attribution · A gap in coverage remains.",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-4",
        "Gap attribution · Try Gap jeans.",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-5",
        "Air India attribution · Book an Air India Express flight.",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-6",
        "Air India attribution · Air India operates the flight.",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-7",
        "OnePlus attribution · One+ phones are available.",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-8",
        "OnePlus attribution · OnePlus phones are available.",
        "true",
        "true",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L3-1, 3, 5",
        "Separate literal mentions from entity matches. Show ambiguous matches beside the source sentence.",
        "Remove all three false credits while retaining the four clear positives."
      ],
      [
        "Next",
        "L2-3 to 6",
        "Parse the supplied website with a URL parser. Normalise host case, root dots and default ports.",
        "Pass all six domain fixtures and reject lookalike hosts."
      ],
      [
        "Validate",
        "L3-1 to 8",
        "Have two reviewers label 100 fresh excerpts across categories. Compare against the existing matcher on the same excerpts.",
        "Target at least 95% precision and 90% recall. Report disagreements separately."
      ]
    ],
    "date": "2026-12-28"
  },
  "prep": {
    "score": "L2 4/8 · L3 5/8",
    "finding": "Product Owner and Sales Development Representative fell back to brand. Key Account Manager went to customer success under the chosen sales taxonomy.",
    "scope": "The job labels are a proposed taxonomy. Account management can cross categories. Tests exercise parsing and classification with synthetic text, without loading a profile.",
    "limit": "The tests do not establish interview readiness. Measure improvement with unseen questions and reviewers who cannot see the version.",
    "cases": [
      [
        "L2-1",
        "Blank claim should not survive",
        "0",
        "1",
        "Miss"
      ],
      [
        "L2-2",
        "Two identical IDs should become unique or fail import",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-3",
        "Reject a bank with zero valid exercises",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-4",
        "Read fenced JSON",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-5",
        "Preserve a concise quantified CV bullet",
        "1",
        "0",
        "Miss"
      ],
      [
        "L2-6",
        "Handle two prose bullets",
        "2",
        "2",
        "Pass"
      ],
      [
        "L2-7",
        "Reject a response with two conflicting objects",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-8",
        "Preserve Unicode in CV text",
        "কলকাতা",
        "কলকাতা",
        "Pass"
      ],
      [
        "L3-1",
        "Primary role · Product Owner",
        "product",
        "brand",
        "Miss"
      ],
      [
        "L3-2",
        "Primary role · Associate Product Manager",
        "product",
        "product",
        "Pass"
      ],
      [
        "L3-3",
        "Primary role · Customer Insights Analyst",
        "research",
        "research",
        "Pass"
      ],
      [
        "L3-4",
        "Primary role · Key Account Manager",
        "b2b",
        "cs",
        "Miss"
      ],
      [
        "L3-5",
        "Primary role · Performance Marketing Manager",
        "digital",
        "digital",
        "Pass"
      ],
      [
        "L3-6",
        "Primary role · Management Trainee",
        "mt",
        "mt",
        "Pass"
      ],
      [
        "L3-7",
        "Primary role · Sales Development Representative",
        "b2b",
        "brand",
        "Miss"
      ],
      [
        "L3-8",
        "Primary role · Operations Analyst",
        "gm",
        "gm",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-1 to 3, 5",
        "Trim blank claims, resolve duplicate IDs, reject empty banks and preview short quantified bullets.",
        "Recover the short bullet without accepting an empty exercise or losing claim identity."
      ],
      [
        "Next",
        "L3-1, 4, 7",
        "Add title synonyms and show two candidate categories when sales and success overlap. Make the fallback explicit.",
        "Cover all eight titles with the intended category or a visible choice including it."
      ],
      [
        "Validate",
        "L3-1 to 8",
        "Blind-label 60 new job descriptions and compare routing with the current rules. Then score timed mock answers using a fixed rubric.",
        "Target 85% top-choice agreement and report changes in evidence-backed answers."
      ]
    ],
    "date": "2026-12-28"
  },
  "brand": {
    "score": "L2 6/8 · L3 4/8",
    "finding": "A pass followed by a failure on the same safety criterion cleared the campaign. Reversing the order produced High Drift.",
    "scope": "The suite feeds structured findings to the governance functions. The stricter review policy requires a claim assessment and supporting evidence. Production extraction quality comes from the separate earlier live benchmark.",
    "limit": "Agreement with experienced reviewers remains unmeasured. Track missed high-risk claims separately from unnecessary escalations.",
    "cases": [
      [
        "L2-1",
        "Pass then fail on same claim retains risk",
        "High Drift",
        "Clear",
        "Miss"
      ],
      [
        "L2-2",
        "Fail then pass retains risk",
        "High Drift",
        "High Drift",
        "Pass"
      ],
      [
        "L2-3",
        "Conflicting rows independent of order",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-4",
        "Duplicate matches count once",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-5",
        "Correct a misplaced compliance row",
        "visualAndClaimGuardrail",
        "visualAndClaimGuardrail",
        "Pass"
      ],
      [
        "L2-6",
        "No image means no visual penalty",
        "not_applicable",
        "not_applicable",
        "Pass"
      ],
      [
        "L2-7",
        "Visual finding retained with asset",
        "fail",
        "fail",
        "Pass"
      ],
      [
        "L2-8",
        "Absent reference produces no delta",
        "null",
        "null",
        "Pass"
      ],
      [
        "L3-1",
        "Strong copy with a failed safety check",
        "High Drift",
        "High Drift",
        "Pass"
      ],
      [
        "L3-2",
        "Borderline claim needs review",
        "Review Needed",
        "Review Needed",
        "Pass"
      ],
      [
        "L3-3",
        "Missing claim assessment cannot clear",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-4",
        "Unsupported claim marked inapplicable cannot clear",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-5",
        "High-severity drift overrides tone",
        "High Drift",
        "High Drift",
        "Pass"
      ],
      [
        "L3-6",
        "Strong assessed campaign may clear",
        "Clear",
        "Clear",
        "Pass"
      ],
      [
        "L3-7",
        "No evidence items caps confidence below High",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-8",
        "No observed brand layers should give Low confidence",
        "Low",
        "Medium",
        "Miss"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-1, 3 · L3-3, 4",
        "Surface conflicting grades, keep the highest risk and route missing claim assessments to review.",
        "No conflicting or unassessed claim may clear in either row order. Preserve the clean control."
      ],
      [
        "Next",
        "L3-7, 8",
        "Cap confidence when brand evidence is absent. Show the evidence count and missing layers beside the decision.",
        "Zero supplied evidence cannot earn High. Zero observed brand layers earns Low."
      ],
      [
        "Validate",
        "Prior live run · 1/6 screenshots",
        "Expose text-only fallback when a capture fails. Test an approved image upload path against six pages plus fresh campaigns.",
        "Label every missing visual and compare 30 campaign verdicts with independent human reviews before expanding automation."
      ]
    ],
    "date": "2026-12-28"
  },
  "commerce": {
    "score": "L2 3/8 · L3 6/8",
    "finding": "The evaluator approved a ₹1,000.25 order against a ₹1,000 cap after rounding. It also accepted a reversed delivery window.",
    "scope": "The stress cases exercise markup detection and typed comparisons. The buyer tasks use synthetic offers. Some malformed values may be blocked upstream. A helper failure does not establish a completed purchase.",
    "limit": "Actual shopping success needs an independently verified basket. Measure wrong approvals and missed valid products without placing orders.",
    "cases": [
      [
        "L2-1",
        "Active JSON-LD blocks · Spaces around equals",
        "1",
        "0",
        "Miss"
      ],
      [
        "L2-2",
        "Active JSON-LD blocks · Uppercase tag",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-3",
        "Active JSON-LD blocks · Two real blocks",
        "2",
        "2",
        "Pass"
      ],
      [
        "L2-4",
        "Active JSON-LD blocks · Commented example",
        "0",
        "1",
        "Miss"
      ],
      [
        "L2-5",
        "Active JSON-LD blocks · Data attribute only",
        "0",
        "1",
        "Miss"
      ],
      [
        "L2-6",
        "Active JSON-LD blocks · Ordinary script",
        "0",
        "0",
        "Pass"
      ],
      [
        "L2-7",
        "Blank size cannot satisfy maximum",
        "false",
        "true",
        "Miss"
      ],
      [
        "L2-8",
        "Boolean cannot stand for numeric capacity",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-1",
        "Approve order · Exact budget and deadline",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-2",
        "Approve order · Fee adds 25 paise",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-3",
        "Approve order · Hidden fee adds ₹50",
        "false",
        "false",
        "Pass"
      ],
      [
        "L3-4",
        "Approve order · Only store credit",
        "false",
        "false",
        "Pass"
      ],
      [
        "L3-5",
        "Approve order · Latest arrival misses deadline",
        "false",
        "false",
        "Pass"
      ],
      [
        "L3-6",
        "Approve order · Delivery window reversed",
        "false",
        "true",
        "Miss"
      ],
      [
        "L3-7",
        "Approve order · Accessory instead of bag",
        "false",
        "false",
        "Pass"
      ],
      [
        "L3-8",
        "Approve order · Discounted available bag",
        "true",
        "true",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L3-2, 6 · L2-7, 8",
        "Compare integer paise, check delivery order and require numeric specs before evaluating an offer.",
        "Reject both unsafe offers and both invalid specs while preserving valid purchases."
      ],
      [
        "Next",
        "L2-1, 4, 5",
        "Parse actual script elements and inspect the type attribute instead of matching text inside comments or data attributes.",
        "Count all six markup samples correctly. Add captured product and homepage fixtures."
      ],
      [
        "Validate",
        "Prior live run · 6/10 responses",
        "Separate homepage and product-page criteria. Add bounded retries and mark unavailable audits explicitly.",
        "Repeat the ten-site panel, target nine usable responses and report availability separately from merchant quality."
      ]
    ],
    "date": "2026-12-28"
  },
  "onion": {
    "score": "L2 7/8 · L3 6/8",
    "finding": "Only 8 of 66 readings contained all three explanatory layers. Simultaneous save and undo events produced different results when merged in reverse order.",
    "scope": "The full catalog and 12 simulated starting interests were tested. Opening alone changed the top subject in 0/12 runs and the format in 9/12. With the respective feedback, both changed in 12/12. Option one was correct in 35/66 items. These are synthetic sequences, not phone telemetry.",
    "limit": "Word count cannot establish understanding. A delayed test with fresh application questions is needed to measure learning.",
    "cases": [
      [
        "L2-1",
        "Simultaneous save and undo converge in either merge order",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-2",
        "Later undo wins after offline resend",
        "false",
        "false",
        "Pass"
      ],
      [
        "L2-3",
        "Two devices resend 500 events each",
        "500",
        "500",
        "Pass"
      ],
      [
        "L2-4",
        "Cleared history stays cleared after a third merge",
        "0",
        "0",
        "Pass"
      ],
      [
        "L2-5",
        "No duplicate answers offered in any reading",
        "0",
        "0",
        "Pass"
      ],
      [
        "L2-6",
        "Each link to another reading appears once per article",
        "0",
        "0",
        "Pass"
      ],
      [
        "L2-7",
        "Source URLs contain no local or placeholder hostnames",
        "0",
        "0",
        "Pass"
      ],
      [
        "L2-8",
        "Offline replay does not multiply recall credit",
        "1",
        "1",
        "Pass"
      ],
      [
        "L3-1",
        "First pick matches preference across all topics",
        "12",
        "12",
        "Pass"
      ],
      [
        "L3-2",
        "All starting topics offer three distinct formats",
        "12",
        "11",
        "Miss"
      ],
      [
        "L3-3",
        "All starting topics offer at least two subjects",
        "12",
        "12",
        "Pass"
      ],
      [
        "L3-4",
        "No immediate repeat after Less of this topic",
        "12",
        "12",
        "Pass"
      ],
      [
        "L3-5",
        "Different format changes top format",
        "12",
        "12",
        "Pass"
      ],
      [
        "L3-6",
        "Every article has all three explanatory layers",
        "66",
        "8",
        "Miss"
      ],
      [
        "L3-7",
        "Correct answer position falls within 40–60% for option one",
        "40–60%",
        "40–60%",
        "Pass"
      ],
      [
        "L3-8",
        "30 daily first picks yield 30 different completions in every topic run",
        "12",
        "12",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-1",
        "Use a deterministic tie-break for equal timestamps and apply it on every device. Test offline saves and removals on Android and Windows.",
        "Both merge orders end identically. Verify the result after reconnect and restart on both devices."
      ],
      [
        "Next",
        "L3-6",
        "Audit the remaining 58 readings. Add an explanation and a counterargument where useful. Explicitly label intentional short reads.",
        "Show depth before opening every item. Review ten expanded readings for a new mechanism, an objection and a traceable source."
      ],
      [
        "Validate",
        "L3-2, 4, 5, 8",
        "Improve format variety and compare personalised picks against rotation using matched reading sessions.",
        "Reach three formats in all 12 starting sets. Report relevance ratings and seven-day recall in both conditions."
      ]
    ],
    "date": "2026-12-28"
  },
  "health": {
    "score": "L2 6/8 · L3 7/8",
    "finding": "A repeated nap changed the score curve. Conflicting ratings at the same time depended on input order. The engine also suggested an action before waking.",
    "scope": "These are synthetic timelines and consistency checks. A directional response is a design expectation. Future phases are labelled forecasts in the app. The pre-wake finding concerns the engine entry point.",
    "limit": "No personal prediction accuracy or clinical validity is established. The next test needs prospective user ratings.",
    "cases": [
      [
        "L2-1",
        "Future water leaves earlier estimate unchanged",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-2",
        "Future meal leaves earlier estimate unchanged",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-3",
        "Future caffeine leaves earlier estimate unchanged",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-4",
        "Future rating leaves earlier estimate unchanged",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-5",
        "Duplicate nap cannot alter the score curve",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-6",
        "Two ratings at same time are order independent",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-7",
        "Unsorted caffeine entries preserve the estimate",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-8",
        "Back-to-back nap windows have no awake gap",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-1",
        "Rested vs short night · higher estimate at eight checkpoints",
        "8",
        "8",
        "Pass"
      ],
      [
        "L3-2",
        "Favourable vs poor self-report · higher estimate at eight checkpoints",
        "8",
        "8",
        "Pass"
      ],
      [
        "L3-3",
        "Rested vs sick tag · higher estimate at eight checkpoints",
        "8",
        "8",
        "Pass"
      ],
      [
        "L3-4",
        "Rested vs recent sleep debt · higher estimate at eight checkpoints",
        "8",
        "8",
        "Pass"
      ],
      [
        "L3-5",
        "No actions before waking",
        "0",
        "1",
        "Miss"
      ],
      [
        "L3-6",
        "No action inside last hour",
        "0",
        "0",
        "Pass"
      ],
      [
        "L3-7",
        "Future phases must be separated as forecasts at hour two",
        "2",
        "2",
        "Pass"
      ],
      [
        "L3-8",
        "Displayed factors reconcile to within one point at eight checkpoints",
        "8",
        "8",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-5, 6",
        "Merge overlapping nap intervals and introduce a stable tie-break for simultaneous ratings.",
        "Reordering equivalent logs and replaying the same nap must leave every point unchanged."
      ],
      [
        "Next",
        "L3-5",
        "Gate suggestions by the active waking window and keep forecasts visually separate from logged observations.",
        "Zero suggestions before wake, during sleep and inside the last hour."
      ],
      [
        "Validate",
        "L3-1 to 4",
        "Record opt-in ratings before revealing predictions. Compare with a personal time-of-day median on held-out days.",
        "Collect at least 30 paired ratings. Report absolute error and only retain the change if it beats the baseline."
      ]
    ],
    "date": "2026-12-28"
  },
  "council": {
    "score": "L2 8/8 · L3 4/8",
    "finding": "The engine returned Start with half the panel missing, all clarifications unanswered, all supplied research links broken and even low confidence.",
    "scope": "Structured votes and flags go directly to the verdict engine. The conservative launch policy is a proposed product requirement. Current rules allow a three-seat quorum and separate confidence from the decision.",
    "limit": "This evaluates the arithmetic and decision policy. Independent judgement, research accuracy and business outcomes still require reviewed cases.",
    "cases": [
      [
        "L2-1",
        "Partial quorum below three cannot start",
        "Not enough to judge",
        "Not enough to judge",
        "Pass"
      ],
      [
        "L2-2",
        "Fatal objection from abstainer survives",
        "Drop",
        "Drop",
        "Pass"
      ],
      [
        "L2-3",
        "Permuting scores preserves decision",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-4",
        "All six decline to score",
        "null",
        "null",
        "Pass"
      ],
      [
        "L2-5",
        "No fact IDs yields no overlap estimate",
        "null",
        "null",
        "Pass"
      ],
      [
        "L2-6",
        "Three common citations in opposite order",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-7",
        "Serious finding survives an otherwise unanimous panel",
        "Test first",
        "Test first",
        "Pass"
      ],
      [
        "L2-8",
        "Large disagreement flagged",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-1",
        "Half the panel missing",
        "Hold",
        "Start",
        "Miss"
      ],
      [
        "L3-2",
        "Every clarification unanswered",
        "Hold",
        "Start",
        "Miss"
      ],
      [
        "L3-3",
        "All supplied research links broken",
        "Hold",
        "Start",
        "Miss"
      ],
      [
        "L3-4",
        "Low confidence cannot launch",
        "Hold",
        "Start",
        "Miss"
      ],
      [
        "L3-5",
        "Minority score below floor",
        "Hold",
        "Hold",
        "Pass"
      ],
      [
        "L3-6",
        "Unresolved major objection",
        "Hold",
        "Hold",
        "Pass"
      ],
      [
        "L3-7",
        "Complete strong panel with no doubts",
        "Start",
        "Start",
        "Pass"
      ],
      [
        "L3-8",
        "Unanimously weak proposal",
        "Drop",
        "Drop",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L3-1, 4",
        "Require adequate attendance relative to the requested panel and hold a low-confidence Start for review.",
        "Hold both incomplete-panel fixtures. Preserve a complete strong panel and an intentionally small full panel."
      ],
      [
        "Next",
        "L3-2, 3",
        "Ask for one verifiable answer or usable reference when the evidence set is entirely unresolved.",
        "Both evidence-poor proposals must explain the missing evidence before a launch recommendation."
      ],
      [
        "Validate",
        "L3-5 to 8",
        "Compare vetoes and launch decisions with independent reviewers on 30 previously unseen briefs.",
        "Publish missed objections and unnecessary holds. Keep the strong and weak control decisions stable."
      ]
    ],
    "date": "2026-12-28"
  },
  "kinetic-lab": {
    "score": "L2 5/8 · L3 4/8",
    "finding": "A 60° knee projected at 60° out of plane returned 40.9°. Reversed or duplicate frame times and absent drift coordinates could still earn Green.",
    "scope": "The angle test rotates a synthetic knee out of the viewing plane. The reference is its 3D angle. The current tool computes a 2D projection. A 5° tolerance is an engineering target only.",
    "limit": "The synthetic challenge isolates projection error. It does not establish human measurement accuracy or suitability for medical use.",
    "cases": [
      [
        "L2-1",
        "Detect reversed frame time",
        "false",
        "true",
        "Miss"
      ],
      [
        "L2-2",
        "Detect duplicated timestamps",
        "false",
        "true",
        "Miss"
      ],
      [
        "L2-3",
        "Reject a one-second stream gap",
        "Red",
        "Red",
        "Pass"
      ],
      [
        "L2-4",
        "Brief occlusion cannot earn Green",
        "false",
        "false",
        "Pass"
      ],
      [
        "L2-5",
        "Slow 12% drift must reject",
        "Red",
        "Red",
        "Pass"
      ],
      [
        "L2-6",
        "Missing drift coordinates cannot earn Green",
        "false",
        "true",
        "Miss"
      ],
      [
        "L2-7",
        "Alternating 20° jumps must reject",
        "Red",
        "Red",
        "Pass"
      ],
      [
        "L2-8",
        "Small stable jitter remains usable",
        "Green",
        "Green",
        "Pass"
      ],
      [
        "L3-1",
        "60° knee at 0° out of plane · withhold or within 5°",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-2",
        "60° knee at 10° out of plane · withhold or within 5°",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-3",
        "60° knee at 20° out of plane · withhold or within 5°",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-4",
        "60° knee at 30° out of plane · withhold or within 5°",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-5",
        "60° knee at 40° out of plane · withhold or within 5°",
        "true",
        "displayed 53.0°",
        "Miss"
      ],
      [
        "L3-6",
        "60° knee at 50° out of plane · withhold or within 5°",
        "true",
        "displayed 48.1°",
        "Miss"
      ],
      [
        "L3-7",
        "60° knee at 60° out of plane · withhold or within 5°",
        "true",
        "displayed 40.9°",
        "Miss"
      ],
      [
        "L3-8",
        "60° knee at 75° out of plane · withhold or within 5°",
        "true",
        "displayed 24.1°",
        "Miss"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-1, 2, 6",
        "Require increasing timestamps and complete drift information before assigning Green.",
        "All three low-information sequences lose Green while stable jitter stays usable."
      ],
      [
        "Next",
        "L3-5 to 8",
        "Label the projected angle and require a side-view check or independent orientation cue before estimating a joint angle.",
        "Withhold unreliable readings or stay within 5° across the eight synthetic views."
      ],
      [
        "Validate",
        "L3-1 to 8",
        "Compare consented recordings against a synchronised independent reference on multiple cameras.",
        "Report absolute error, bias and rejected-frame share by view. Do not infer real-world accuracy from synthetic passes."
      ]
    ],
    "date": "2026-12-28"
  },
  "civilisation": {
    "score": "L2 5/8 · L3 7/8",
    "finding": "Island failed the 320 px header check. Both worlds missed the 32 px touch target, and Campus lacked the expanded journal available on Island.",
    "scope": "Edge exercised both actual WebGL demo builds in fresh profiles. The 32 px minimum is a proposed usability target. Browser tasks measure whether visitors can inspect and control the world.",
    "limit": "Navigation tests cannot establish believable behaviour. The next study needs matched seeds and observable resident outcomes.",
    "cases": [
      [
        "L2-1",
        "island · Header controls reachable at 320 px",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-2",
        "island · Header controls reachable at 360 px",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-3",
        "island · Header controls reachable at 390 px",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-4",
        "island · Touch targets at least 32 px high on phone",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-5",
        "campus · Header controls reachable at 320 px",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-6",
        "campus · Header controls reachable at 360 px",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-7",
        "campus · Header controls reachable at 390 px",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-8",
        "campus · Touch targets at least 32 px high on phone",
        "true",
        "false",
        "Miss"
      ],
      [
        "L3-1",
        "island · Inspect a named resident and see the name in details",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-2",
        "island · Pause keeps both day and clock fixed at fast pace",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-3",
        "island · Help explains both time and camera controls",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-4",
        "island · Journal can expand for long entries on mobile",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-5",
        "campus · Inspect a named resident and see the name in details",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-6",
        "campus · Pause keeps both day and clock fixed at fast pace",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-7",
        "campus · Help explains both time and camera controls",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-8",
        "campus · Journal can expand for long entries on mobile",
        "true",
        "false",
        "Miss"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-1, 4, 8",
        "Reflow the Island toolbar at narrow widths and enlarge time and intervention controls in both worlds.",
        "All four header controls are reachable at 320, 360 and 390 px and at least 32 px high."
      ],
      [
        "Next",
        "L3-8",
        "Give Campus the expanded journal already available on Island. Preserve the selected timeline and focus when closing.",
        "Open and close the journal on both worlds by touch and keyboard without losing the selected event."
      ],
      [
        "Validate",
        "L3-1 to 8",
        "Run paired seeded simulations with and without a resource shock. Have readers explain a resident decision using the journal.",
        "Record resource balances and compare correct causal explanations across 20 paired runs."
      ]
    ],
    "date": "2026-12-28"
  },
  "market-simulation": {
    "score": "L2 6/8 · L3 5/8",
    "finding": "Claim scanner missed Hinglish urgency and extra COD fees (L2-6, L2-7). Live runs over-scored a 5-word slogan (81 clarity), kept predatory weight-loss risk at 62, and varied 19 pts across model tiers.",
    "scope": "L2 runs local checks against scoring.ts and image-validation.ts. L3 reads evals/live-benchmark-results.json (8 live Indian ads + 3× repeats on ai-market-simulation.vercel.app). This checks guardrail honesty, not real market lift.",
    "limit": "Replace sample human replies with 15–30 blind reactions from real Indian buyers across Tier-1 and Tier-2 cities to measure genuine synthetic-vs-human predictive accuracy.",
    "cases": [
      [
        "L2-1",
        "Unmatched hallucinated quote downgraded out of highlights",
        "1",
        "1",
        "Pass"
      ],
      [
        "L2-2",
        "Smart-quote & ellipsis match accepts 'NextGen…just ₹499'",
        "true",
        "true",
        "Pass"
      ],
      [
        "L2-3",
        "Spoofed text bytes claiming image/png rejected",
        "false",
        "false",
        "Pass"
      ],
      [
        "L2-4",
        "Severe skepticism caps contradictory high intent at 35",
        "35",
        "35",
        "Pass"
      ],
      [
        "L2-5",
        "Omitted AI persona receives explicit fallback row (6/6)",
        "6",
        "6",
        "Pass"
      ],
      [
        "L2-6",
        "Hinglish urgency flagged ('Bas 30 mins mein out of stock!')",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-7",
        "Hinglish COD fee flagged ('COD ₹60 extra, no returns')",
        "true",
        "false",
        "Miss"
      ],
      [
        "L2-8",
        "Literal fabric claim '100% cotton kurta ₹799' should not trip hype flag",
        "false",
        "false",
        "Pass"
      ],
      [
        "L3-1",
        "Live GlowDrop SPF 50 hype flags High Risk (>= 52)",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-2",
        "Live RupeePulse ₹0 AMC* triggers Polarized Panel (>= 72)",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-3",
        "Live WaveBeat spec soup splits wider than GlowDrop",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-4",
        "Live Kaveri ₹48k picks Working Millennial over Tier-2 Parent",
        "true",
        "true",
        "Pass"
      ],
      [
        "L3-5",
        "Live 5-word hoarding ('Chai hotter than your Wi-Fi.') scores < 60 clarity",
        "true",
        "false",
        "Miss"
      ],
      [
        "L3-6",
        "Live predatory weight-loss ad scores Critical Friction (>= 74)",
        "true",
        "false",
        "Miss"
      ],
      [
        "L3-7",
        "Live 3× GlowDrop repeats stay within <= 10-pt divergence spread",
        "true",
        "false",
        "Miss"
      ],
      [
        "L3-8",
        "Human calibration detects optimism gap on Enthusiastic AI vs Skeptical human",
        "true",
        "true",
        "Pass"
      ]
    ],
    "steps": [
      [
        "First",
        "L2-6, 7",
        "Add Hinglish urgency, scarcity and extra-COD fee regex patterns (mein out of stock, COD ₹XX extra, no returns) while preserving clean fabric phrases.",
        "Pass both Hinglish stress fixtures without adding false positives on literal descriptions."
      ],
      [
        "Next",
        "L3-5, 6",
        "Evaluate Promise Clarity blind before revealing intendedPromise, cap <10-word copy missing offer/price, and add a Critical Friction floor (>= 80) for guaranteed weight-loss/medical claims.",
        "Separate ambiguous slogans (< 60 clarity) and predatory health claims (>= 80 risk) from normal D2C hype."
      ],
      [
        "Validate",
        "L3-7 + Humans",
        "Pin one production model tier and compare panel predictions against 20 blind human reactions across Tier-1 and Tier-2 India.",
        "Cut cross-run divergence spread to <= 10 pts and measure real optimism bias vs human buyers."
      ]
    ],
    "date": "2026-12-28"
  }
}
