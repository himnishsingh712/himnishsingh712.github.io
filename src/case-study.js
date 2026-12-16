'use strict';
const caseStudies = {
  "health": {
    "tag": "Personal product • Health & lifestyle",
    "problem": "Daily nutrition, habits and recovery are often spread across separate apps. HimFit brings them into one logging and review workflow.",
    "capabilities": [
      [
        "Daily tracking",
        "Meals, hydration, supplements, sleep, weight and training in one place."
      ],
      [
        "Nutrition engine",
        "Ingredient-level macro and micronutrient calculations, targets and nutrient contributors."
      ],
      [
        "Trend analysis",
        "7-, 30- and 90-day views, weekly reviews and rule-based insights."
      ],
      [
        "Energy modelling",
        "A versioned rule-based score with time-dependent inputs and self-reported feedback."
      ],
      [
        "Offline access",
        "Installable progressive web app, local-first logging and cloud synchronisation."
      ]
    ],
    "flow": [
      "Log daily inputs",
      "Calculate nutrients and targets",
      "Store locally and sync",
      "Review trends and adjust"
    ],
    "approach": [
      "Design around quick daily logging rather than a complicated data-entry form.",
      "Separate calculations from interface code and use deterministic rules where explainability matters.",
      "Build offline-first persistence, account-based sync and versioned energy models.",
      "Iterate on the interface and model; the repository documents changes and includes unit and app tests."
    ],
    "stack": [
      "JavaScript",
      "Vite",
      "PWA / service worker",
      "Supabase Auth & Postgres",
      "Vercel",
      "Rule-based analytics"
    ],
    "skills": [
      "Product requirements",
      "Data modelling",
      "UX prioritisation",
      "Statistical reasoning",
      "AI-assisted development",
      "Testing and iteration"
    ],
    "learning": "The project illustrates the trade-off between frictionless logging and data completeness, and between personalised estimates and explainable rules. Confirm personal learning reflections with the creator.",
    "limitations": "Nutrition values and energy scores are estimates, not clinical measurements. Test files are present, but current test results and accuracy metrics are not independently verified here.",
    "roadmap": "Validate model performance against feedback, refine data quality and publish a privacy-safe walkthrough.",
    "repo": "https://github.com/himnishsingh712/him-fit",
    "evidence": "Capabilities based on the linked repository's README and technical documentation."
  },
  "prep": {
    "tag": "Personal product • Career decision support",
    "problem": "Placement preparation involves competing company deadlines, revision, CV stories and interview practice. A single workspace can make those priorities more actionable.",
    "capabilities": [
      [
        "Preparation planner",
        "Study modules, progress tracking and a daily preparation queue."
      ],
      [
        "Company tracking",
        "Company status, role category, preparation priority and company-specific tasks."
      ],
      [
        "CV board",
        "Maps relevant CV points to company and role requirements."
      ],
      [
        "JD reading",
        "Client-side text extraction from supported PDF, DOCX and TXT files."
      ],
      [
        "Mock interview",
        "Question and response-evaluation workflows; microphone setup is present in the code."
      ],
      [
        "EOI decision support",
        "A preference-based model uses weighted inputs and regularised logistic fitting to support opportunity comparisons."
      ]
    ],
    "flow": [
      "Add profile and opportunities",
      "Map role requirements",
      "Prioritise preparation",
      "Practise and track progress"
    ],
    "approach": [
      "Represent preparation as modules, tasks and company-specific requirements.",
      "Weight current opportunities using stage, preferences and role fit.",
      "Connect CV evidence and JD text to preparation tasks.",
      "Keep user state and profile in a signed-in Supabase workspace."
    ],
    "stack": [
      "JavaScript ES modules",
      "Supabase",
      "PDF.js",
      "Mammoth.js",
      "Preference modelling",
      "Vercel"
    ],
    "skills": [
      "Workflow design",
      "Prioritisation logic",
      "Decision modelling",
      "Information architecture",
      "Product experimentation",
      "AI-assisted development"
    ],
    "learning": "The implementation demonstrates how a recommendation workflow can translate broad career preferences into concrete tasks. Personal reflections and the precise division of human and AI work need creator confirmation.",
    "limitations": "Sign-in is required. The preference score is decision support, not a guarantee of interview or placement outcomes. No placement uplift or model accuracy has been established here.",
    "roadmap": "Validate prioritisation against real preparation outcomes, improve onboarding and add a sample-data product tour.",
    "repo": "https://github.com/himnishsingh712/placement-prep",
    "evidence": "Capabilities based on the linked repository's interface and application source."
  },
  "kinetic-lab": {
    "tag": "Lab experiment • Movement intelligence",
    "problem": "Explore whether visual movement analysis can make self-guided movement assessment more useful and easier to understand.",
    "capabilities": [
      [
        "Current status",
        "Technical validation is underway; working features are not yet independently verified."
      ]
    ],
    "flow": [
      "Define movement task",
      "Prototype visual guidance",
      "Validate position checks",
      "Review reliability"
    ],
    "approach": [
      "Proposed: establish what movement or position needs to be assessed.",
      "Proposed: test visual feedback and position verification before expanding the scope.",
      "Proposed: document failure cases and distinguish measured values from inferred estimates."
    ],
    "stack": [],
    "skills": [
      "Experiment design",
      "Human-centred interaction",
      "Computer vision exploration",
      "Validation planning"
    ],
    "learning": "To be documented after prototype validation and creator review.",
    "limitations": "The source repository, actual screenshots, model stack and validation results are not connected here. This is not a clinical assessment tool.",
    "roadmap": "Connect the working prototype, capture approved screenshots or a motion demo, and replace proposed steps with verified implementation details.",
    "evidence": "Project listing confirms in-development status; the workflow above is a proposed direction, not a claim of completed functionality."
  },
  "geo": {
    "tag": "Selected work • Marketing intelligence",
    "problem": "As consumers ask AI systems for recommendations, brands need a way to understand their visibility beyond conventional search rankings.",
    "capabilities": [
      [
        "AI visibility tracking",
        "The existing portfolio describes tracking brand visibility in AI-generated answers."
      ],
      [
        "Improvement direction",
        "The stated purpose is to help marketers identify where visibility could improve."
      ]
    ],
    "flow": [
      "Define brand and queries",
      "Review AI answers",
      "Assess visibility",
      "Identify opportunities"
    ],
    "approach": [
      "Frame AI search as a marketing intelligence problem.",
      "Use a brand and query-led workflow to connect visibility observations with decisions."
    ],
    "stack": [],
    "skills": [
      "Marketing strategy",
      "Search visibility",
      "Competitive intelligence",
      "Product framing"
    ],
    "learning": "Creator reflection and build history to be added after source review.",
    "limitations": "The portfolio marks GEO Ready; the underlying implementation, coverage, screenshots and performance metrics were not available to verify.",
    "roadmap": "Connect the source or live demo, document actual data collection and metrics, and publish sample outputs.",
    "evidence": "Based on the existing portfolio summary; the workflow is illustrative."
  },
  "brand": {
    "tag": "Brand strategy • Planned",
    "problem": "Brands need consistency when creative work crosses channels.",
    "capabilities": [
      [
        "Brand memory and guidelines",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Campaign review",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Creative generation and correction",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Define brand identity",
      "Evaluate campaign assets",
      "Generate alternatives",
      "Review against brand rules"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Brand strategy",
      "Creative evaluation",
      "Campaign design"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "civilisation": {
    "tag": "Simulation • Planned",
    "problem": "Explore how autonomous agents might shape a shared society over time.",
    "capabilities": [
      [
        "Agent behaviour",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "World state",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Simulation and observation",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Define world rules",
      "Create agents",
      "Simulate decisions",
      "Observe emergence"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Systems thinking",
      "Agent design",
      "Experiment design"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "commerce": {
    "tag": "Commerce • Planned",
    "problem": "Explore how online stores can support shoppers that are AI agents.",
    "capabilities": [
      [
        "Agent-readable product information",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Sandbox shopping journeys",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Workflow testing",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Prepare product information",
      "Simulate agent discovery",
      "Test shopping workflow",
      "Review outcomes"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Commerce strategy",
      "Product data design",
      "Agent workflows"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "export": {
    "tag": "Market intelligence • Planned",
    "problem": "Help export teams identify opportunities worthy of further investigation.",
    "capabilities": [
      [
        "Opportunity discovery",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "White-label and wholesale lead qualification",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Human-approved outreach",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Discover signals",
      "Qualify opportunities",
      "Prioritise leads",
      "Human review"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Market research",
      "Opportunity assessment",
      "Decision support"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "multiverse": {
    "tag": "Lab • Planned",
    "problem": "Explore how changing one decision could produce alternative fictional realities.",
    "capabilities": [
      [
        "Branching narrative",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Alternative timelines",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Choose premise",
      "Branch decisions",
      "Generate outcomes",
      "Compare worlds"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Narrative design",
      "Generative AI exploration"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "council": {
    "tag": "Lab • Planned",
    "problem": "Explore structured disagreement between multiple AI agents.",
    "capabilities": [
      [
        "Multi-agent discussion",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Comparison of viewpoints",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Set a question",
      "Assign viewpoints",
      "Compare reasoning",
      "Summarise trade-offs"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Agent orchestration",
      "Critical reasoning"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  },
  "engine": {
    "tag": "Lab • Planned",
    "problem": "Explore how a prompt can become an interactive generated experience.",
    "capabilities": [
      [
        "Generated media",
        "Proposed capability; not yet verified as implemented."
      ],
      [
        "Interactive experience assembly",
        "Proposed capability; not yet verified as implemented."
      ]
    ],
    "flow": [
      "Define experience",
      "Generate media",
      "Compose interaction",
      "Test playability"
    ],
    "approach": [
      "Define a narrow MVP and its success criteria.",
      "Prototype the core workflow before expanding its scope.",
      "Test the resulting experience and document what works and what does not."
    ],
    "stack": [],
    "skills": [
      "Interaction design",
      "Multimodal AI exploration"
    ],
    "learning": "To be documented once the experiment is built and reviewed.",
    "limitations": "Concept stage. No implemented functionality, screenshots, measured outcomes or final technical stack are claimed.",
    "roadmap": "Build and validate an MVP; capture approved product visuals and record the development journey.",
    "evidence": "Based on the existing project concept. All capabilities, workflow and skills are prospective."
  }
};
const root=document.querySelector('#showcase');
function el(parent,tag,text,props={}){const node=document.createElement(tag);if(text)node.textContent=text;Object.assign(node,props);parent.append(node);return node;}
const id=new URLSearchParams(location.search).get('id');
const p=projects.find(x=>x.id===id);
const d=caseStudies[id];
function external(parent,label,url){if(typeof url==='string'&&url.startsWith('https://'))el(parent,'a',label+' ↗',{href:url,target:'_blank',rel:'noopener noreferrer'});}
function localMedia(path){return typeof path==='string'&&path.startsWith('assets/approved/')&&!path.split('/').includes('..');}
if(!p){el(root,'h1','Project not found');el(root,'a','Return to all projects',{href:'./'});}
else {
document.title=p.title+' — Himnish Singh';
const hero=el(root,'div','',{className:'hero'});
const eyebrow=el(hero,'div',d?.tag||p.category,{className:'eyebrow'});el(eyebrow,'span',p.status,{className:'status'});
el(hero,'h1',p.title);el(hero,'p',p.utility,{className:'lead'});el(hero,'p',p.summary);
const actions=el(hero,'div','',{className:'actions'});
if(p.status==='Ready'){external(actions,'Visit live product',p.url);external(actions,'Open demo',p.demo);external(actions,'View source',p.repo||d?.repo);}
const sections=[['overview','Problem & opportunity'],['walkthrough','Product walkthrough'],['capabilities','Key capabilities'],['approach','Approach & development'],['architecture','Architecture & tools'],['skills','Skills & contribution'],['learning','Challenges & learnings'],['roadmap','Results & roadmap']];
const nav=el(root,'nav','',{className:'toc'});nav.setAttribute('aria-label','On this page');for(const [anchor,title] of sections)el(nav,'a',title,{href:'#'+anchor});
function section(i){const [anchor,title]=sections[i];const s=el(root,'section','',{className:'section',id:anchor});const h=el(s,'h2');el(h,'small',String(i+1).padStart(2,'0'));h.append(document.createTextNode(title));return s;}
const overview=section(0);el(overview,'p',d?.problem||p.summary);el(overview,'p',d?.evidence||'Project details are pending creator review.',{className:'evidence'});
const walk=section(1);const images=[p.cover,...(p.gallery||[])].filter(x=>x&&localMedia(x.src));const hasVideo=p.video&&localMedia(p.video.src);if(images.length||hasVideo){const media=el(walk,'div','',{className:'media'});for(const img of images){const f=el(media,'figure');el(f,'img','',{src:img.src,alt:img.alt||p.title+' screenshot',loading:'lazy'});el(f,'figcaption',img.alt||'Product screenshot');}if(hasVideo){const f=el(media,'figure');const v=el(f,'video','',{src:p.video.src,controls:true,preload:'none',playsInline:true});if(localMedia(p.video.captions))el(v,'track','',{src:p.video.captions,kind:'captions',srclang:'en',label:'English',default:true});el(f,'figcaption','Product walkthrough');}}
else el(walk,'p','Approved screenshots or a demo recording have not yet been added. The workflow below is a conceptual guide, not a screenshot.',{className:'muted'});
const flow=el(walk,'ol','',{className:'flow'});for(const [i,step] of (d?.flow||['Document the product workflow']).entries()){const li=el(flow,'li');el(li,'span','STEP '+(i+1));el(li,'strong',step);}
const cap=section(2);const grid=el(cap,'div','',{className:'grid'});for(const [name,desc] of d?.capabilities||[[p.utility,p.summary]]){const tile=el(grid,'div','',{className:'tile'});el(tile,'h3',name);el(tile,'p',desc);}
const approach=section(3);const list=el(approach,'ol');for(const step of d?.approach||['Development notes to be added.'])el(list,'li',step);
const arch=section(4);if(d?.stack?.length){const tags=el(arch,'div','',{className:'tags'});for(const item of d.stack)el(tags,'span',item);}else el(arch,'p','Technical stack and architecture to be confirmed.');
const skills=section(5);el(skills,'p',p.status==='Planned'||p.status==='In development'?'Relevant or intended skills; not a claim of completed work.':'Skills reflected in the project design; individual contribution and AI-tool usage require creator confirmation.');const tags=el(skills,'div','',{className:'tags'});for(const item of d?.skills||[])el(tags,'span',item);el(skills,'p','Personal role, AI collaboration and build decisions will be expanded with creator-verified notes.',{className:'muted'});
const learning=section(6);el(learning,'p',d?.learning||'Learning notes pending.');
const roadmap=section(7);el(roadmap,'h3','Current evidence & limitations');el(roadmap,'p',d?.limitations||'No verified results supplied.');el(roadmap,'h3','Next steps');el(roadmap,'p',d?.roadmap||'Document the next milestone.');
}