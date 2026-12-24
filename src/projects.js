// Order within each category is display order. See README for optional media fields.
const projects = [
  {
    id: 'geo', category: 'work', status: 'Ready',
    title: 'GEO Intelligence Platform', lines: ['GEO', 'Intelligence', 'Platform'],
    utility: 'Does your brand show up when someone asks AI what to buy?',
    summary: 'I built GEO to track brand visibility in AI-generated answers and help marketers decide where to improve it.'
  },
  {
    id: 'brand', category: 'work', status: 'Planned',
    title: 'Brand Digital Twin & Campaign Engine', lines: ['Brand Digital Twin', '& Campaign Engine'],
    utility: 'What should stay consistent when a campaign changes channels?',
    summary: 'The idea is to give a campaign engine a lasting memory of a brand’s voice and visual identity. It could draft new creative, review existing work and suggest corrections when something feels off-brand.'
  },
  {
    id: 'civilisation', category: 'work', status: 'In development',
    title: 'Autonomous AI Civilisation', lines: ['Autonomous', 'AI Civilisation'],
    utility: 'When food runs low, who shares, who trades and who holds out?',
    summary: 'I built two private, playable simulations. An island has finite supplies. A campus can receive deliveries. Each inhabitant weighs needs, personality and past interactions. Early on, the event log said people disagreed but left me guessing why. I changed it so you can inspect the cause of a dispute. Next I want to test how the same personalities respond when supplies change.'
  },
  {
    id: 'commerce', category: 'work', status: 'Planned',
    title: 'Agentic Commerce Engine', lines: ['Agentic', 'Commerce Engine'],
    utility: 'How does a store change when the shopper is an AI agent?',
    summary: 'I plan to design product information that agents can use, then test how they navigate a shopping journey in a sandbox.'
  },
  {
    id: 'export', category: 'work', status: 'Planned',
    title: 'Autonomous Export Opportunity Agent', lines: ['Autonomous Export', 'Opportunity Agent'],
    utility: 'Which export leads deserve a closer look?',
    summary: 'An agent to discover and qualify opportunities for private-label, white-label and wholesale exports. A person would approve any outreach.'
  },
  { id: 'multiverse', category: 'lab', status: 'Planned', title: 'Multiverse Machine',
    utility: 'One decision, several fictional realities.',
    summary: 'Explore how changing a single decision could split a story into different possible worlds.' },
  { id: 'council', category: 'lab', status: 'Planned', title: 'AI Council',
    utility: 'What would a room full of AI agents disagree about?',
    summary: 'An experiment in getting multiple agents to discuss the same question and compare their reasoning.' },
  { id: 'engine', category: 'lab', status: 'Planned', title: 'Generative Experience Engine',
    utility: 'From a prompt to something you can play.',
    summary: 'An experiment in bringing generated media together into interactive, playable experiences.' },
  { id: 'kinetic-lab', category: 'lab', status: 'In development', title: 'Kinetic Lab',
    utility: 'AI Movement Intelligence',
    summary: 'Technical validation is underway.' },
  { id: 'health', category: 'personal', status: 'Ready', title: 'HimFit',
    utility: 'A daily tracker for nutrition, training and habits.',
    summary: 'I built HimFit to log meals, sleep and workouts in one place and spot patterns over time. It works offline and syncs when I reconnect.',
    url: 'https://him-fit7.vercel.app/' },
  { id: 'prep', category: 'personal', status: 'Ready', title: 'Prep Only',
    utility: 'A workspace for campus placement preparation.',
    summary: 'I built Prep Only to organise study sessions, research companies and practise for interviews. The app opens as Placement Prep and requires sign-in.',
    url: 'https://placement-prep-alpha.vercel.app/' }
]
