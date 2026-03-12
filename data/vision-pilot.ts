export type NavItem = {
  label: string;
  href: string;
};

export type EntryPathId = "choose" | "explore" | "confused";

export type EntryPath = {
  id: EntryPathId;
  title: string;
  description: string;
  badge: string;
};

export type Domain = {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  demand: number;
  difficulty: number;
  mascot: string;
  quote: string;
  videoLabel: string;
  audioLabel: string;
  licensedMediaNote?: string;
  palette: string;
  tags: string[];
  subdomains: string[];
  careerPaths: string[];
  roadmapFocus: string[];
  metrics: { label: string; value: number }[];
  beginnerQuestions: string[];
  advancedQuestions: string[];
};

export const landingNav: NavItem[] = [
  { label: "About Us", href: "#about" },
  { label: "Usage of App", href: "#flow" },
  { label: "Community Reviews", href: "#community" },
  { label: "Premium", href: "/pricing" },
  { label: "Developers", href: "#developers" },
  { label: "Safety", href: "#safety" },
  { label: "What Our Platform Does", href: "#features" },
];

export const tickerWords = ["Learn", "Play", "Chat", "Succeed"];

export const featureCards = [
  {
    title: "Personalized Learning Paths",
    body:
      "Choose between Upskill, Discover Your Interest, or Accelerate Your Career so every learner enters the platform in a way that feels natural.",
  },
  {
    title: "Skill Assessment and Adaptive Roadmaps",
    body:
      "Vision Pilot scores challenge performance, highlights skill gaps, and dims topics you already know so the roadmap stays focused.",
  },
  {
    title: "Multi-Domain Learning Platform",
    body:
      "Students can compare Coding, Music, Art, Writing, Photography, and Language Learning without losing structure.",
  },
  {
    title: "Community and Collaboration",
    body:
      "Vision Hub combines channels, peer feedback, mentor presence, and level badges to keep progress social.",
  },
  {
    title: "Career Opportunities and Growth",
    body:
      "Vision Hiring unlocks when users reach milestone-ready skill levels, with resume uploads, advanced tests, and shortlist tracking.",
  },
];

export const entryPaths: EntryPath[] = [
  {
    id: "choose",
    title: "Choose Your Path",
    description:
      "Ideal for users who already know the domain they want to test and grow in.",
    badge: "Focused",
  },
  {
    id: "explore",
    title: "Explore Interests",
    description:
      "Best for users with 3 to 5 interests who want AI to compare real performance signals.",
    badge: "Discovery",
  },
  {
    id: "confused",
    title: "I'm Confused - Help Me Discover",
    description:
      "A quiz plus mini tasks route that reveals thinking style, strengths, and domain fit.",
    badge: "Guided",
  },
];

export const domains: Domain[] = [
  {
    id: "coding",
    name: "Coding",
    shortDescription: "Build products, solve systems, and think like a creator-engineer.",
    longDescription:
      "A futuristic path for builders who enjoy problem solving, experimentation, and shipping working solutions.",
    demand: 95,
    difficulty: 4,
    mascot: "Nova",
    quote:
      "You do not need perfect answers. You need strong iteration energy and the courage to debug.",
    videoLabel: "Futuristic developer desk, neon terminals, AI particles, moving code walls",
    audioLabel: "Low-fi cyber pulse with optional UI sound bed",
    palette: "from-cyan-400/40 via-sky-500/25 to-slate-950",
    tags: ["High demand", "Hands-on", "Future-proof"],
    subdomains: ["Web Dev", "App Dev", "AI/ML", "Data Science", "Game Dev"],
    careerPaths: [
      "Software Engineer",
      "Machine Learning Engineer",
      "Creative Technologist",
      "Data Analyst",
    ],
    roadmapFocus: ["Core syntax", "Problem solving", "Projects", "System thinking"],
    metrics: [
      { label: "Logic", value: 88 },
      { label: "Speed", value: 72 },
      { label: "Consistency", value: 79 },
      { label: "Creativity", value: 68 },
      { label: "Confidence", value: 76 },
    ],
    beginnerQuestions: [
      "How excited are you to turn an idea into something real on a screen?",
      "When a problem feels hard, do you want to break it down and solve it step by step?",
      "Would you rather debug patiently or switch quickly when something fails?",
    ],
    advancedQuestions: [
      "Predict the output of a small function with state changes.",
      "Choose the best debugging path for a broken API response.",
      "Explain how you would structure a feature from UI to database.",
    ],
  },
  {
    id: "music",
    name: "Music",
    shortDescription: "Perform, compose, produce, and shape emotional experiences.",
    longDescription:
      "A performance-driven path for creators who feel rhythm, storytelling, stage energy, and sonic identity.",
    demand: 74,
    difficulty: 3,
    mascot: "Lyra",
    quote:
      "Your voice, rhythm, and stage presence can become a career when talent meets consistency.",
    videoLabel:
      "Immersive performance screen with a licensed pop or R&B music video when the music domain is selected",
    audioLabel: "Background track enabled with mute and volume controls",
    licensedMediaNote:
      "For production, use licensed or owned performance footage. The UI is wired so a Sabrina Carpenter or The Weeknd style clip can be dropped in through Cloudinary without changing the product flow.",
    palette: "from-pink-300/45 via-fuchsia-500/30 to-amber-300/20",
    tags: ["Performance", "Creative", "Audience driven"],
    subdomains: ["Singing", "Music Production", "Songwriting", "Sound Design", "Live Performance"],
    careerPaths: [
      "Singer-Songwriter",
      "Music Producer",
      "Game Audio Designer",
      "Sound Engineer",
    ],
    roadmapFocus: ["Ear training", "Performance reps", "Production tools", "Portfolio releases"],
    metrics: [
      { label: "Rhythm", value: 84 },
      { label: "Creativity", value: 91 },
      { label: "Confidence", value: 69 },
      { label: "Consistency", value: 65 },
      { label: "Collaboration", value: 77 },
    ],
    beginnerQuestions: [
      "How comfortable are you expressing emotion in front of other people?",
      "Do you notice patterns in songs like layers, drops, or vocal textures?",
      "How often do you create or replay ideas until they sound right?",
    ],
    advancedQuestions: [
      "Describe how you would arrange a hook, verse, and drop for a viral track.",
      "Choose the best mix adjustment for muddy vocals in a crowded chorus.",
      "Explain how you would build a release-ready artist portfolio in 90 days.",
    ],
  },
  {
    id: "art",
    name: "Art",
    shortDescription: "Translate imagination into visual worlds and personal style.",
    longDescription:
      "For learners who love composition, experimentation, symbolism, and visual storytelling.",
    demand: 66,
    difficulty: 3,
    mascot: "Mira",
    quote:
      "Style grows after repetition. Talent becomes undeniable when your taste meets disciplined practice.",
    videoLabel: "Digital canvas studio, brush streaks, layered illustrations, animated sketches",
    audioLabel: "Ambient studio textures and soft brush sound design",
    palette: "from-rose-300/40 via-violet-400/25 to-indigo-900/30",
    tags: ["Portfolio first", "Visual", "Creative"],
    subdomains: ["Digital Art", "Illustration", "Concept Art", "Animation Basics", "Brand Design"],
    careerPaths: ["Illustrator", "Concept Artist", "Motion Designer", "Brand Visual Designer"],
    roadmapFocus: ["Observation", "Composition", "Style", "Portfolio"],
    metrics: [
      { label: "Observation", value: 78 },
      { label: "Creativity", value: 89 },
      { label: "Patience", value: 73 },
      { label: "Consistency", value: 70 },
      { label: "Visual Storytelling", value: 86 },
    ],
    beginnerQuestions: [
      "Do you enjoy turning a vague idea into a visual mood board or sketch?",
      "How often do you notice colors, balance, and framing in daily life?",
      "Would you rather copy to learn first or experiment immediately?",
    ],
    advancedQuestions: [
      "Explain how you would design a character that communicates personality at first glance.",
      "Select the strongest composition choice for a cover illustration.",
      "Describe how you would curate a portfolio for internships or freelance work.",
    ],
  },
  {
    id: "editing",
    name: "Editing",
    shortDescription: "Shape raw footage into pace, impact, and narrative momentum.",
    longDescription:
      "A cinematic craft for storytellers who notice timing, rhythm, transitions, and emotional build.",
    demand: 71,
    difficulty: 3,
    mascot: "Cutter",
    quote:
      "Editing is invisible power. Great editors control emotion, timing, and attention without shouting.",
    videoLabel: "Fast-cut timeline, cinematic transitions, color grade overlays, motion graphics",
    audioLabel: "Trailer-inspired risers with click-to-mute controls",
    palette: "from-orange-300/40 via-amber-500/25 to-stone-950",
    tags: ["Cinematic", "Portfolio first", "Freelance friendly"],
    subdomains: ["Video Editing", "Motion Graphics", "Color Grading", "Short-form Content", "Cinematic Editing"],
    careerPaths: ["Video Editor", "Motion Graphics Designer", "Content Producer", "Creative Editor"],
    roadmapFocus: ["Story pacing", "Software mastery", "Sound design", "Client delivery"],
    metrics: [
      { label: "Timing", value: 82 },
      { label: "Taste", value: 80 },
      { label: "Speed", value: 67 },
      { label: "Detail", value: 78 },
      { label: "Consistency", value: 74 },
    ],
    beginnerQuestions: [
      "Do you naturally notice where a video gets boring or exciting?",
      "How interested are you in polishing something until it feels sharp?",
      "Would you rather create a vibe or explain a story clearly?",
    ],
    advancedQuestions: [
      "Choose the best pacing strategy for a 30-second vertical reel.",
      "Explain how you would rescue flat footage with color and sound.",
      "Describe a workflow for handling client revisions without losing quality.",
    ],
  },
  {
    id: "photography",
    name: "Photography",
    shortDescription: "Capture moments, mood, and identity through framing and light.",
    longDescription:
      "A visual field for observers who enjoy perspective, patience, composition, and storytelling through stills.",
    demand: 62,
    difficulty: 3,
    mascot: "Iris",
    quote:
      "Light is the language. Your job is to notice what most people walk past.",
    videoLabel: "Cinematic camera pans, editing previews, mood boards, lens flare motion",
    audioLabel: "Soft shutter clicks with atmospheric backing audio",
    palette: "from-emerald-300/35 via-teal-400/25 to-slate-950",
    tags: ["Visual", "Field work", "Portfolio driven"],
    subdomains: ["Portrait", "Wildlife", "Event", "Photo Editing", "Cinematography Basics"],
    careerPaths: ["Portrait Photographer", "Visual Content Creator", "Event Shooter", "Cinematic Editor"],
    roadmapFocus: ["Framing", "Light control", "Editing", "Client shoots"],
    metrics: [
      { label: "Observation", value: 85 },
      { label: "Patience", value: 74 },
      { label: "Creativity", value: 82 },
      { label: "Consistency", value: 71 },
      { label: "Taste", value: 80 },
    ],
    beginnerQuestions: [
      "Do you often pause because a scene looks beautiful or visually interesting?",
      "How comfortable are you learning through repeated practice and review?",
      "Would you rather capture emotion, detail, or motion first?",
    ],
    advancedQuestions: [
      "Select the best lens and lighting plan for an indoor portrait shoot.",
      "Explain how you would edit a shoot for a consistent visual identity.",
      "Describe how to turn a photo portfolio into paid opportunities.",
    ],
  },
  {
    id: "writing",
    name: "Writing",
    shortDescription: "Use words to explain, persuade, entertain, and move people.",
    longDescription:
      "A path for storytellers and clear thinkers who love language, structure, and emotional resonance.",
    demand: 68,
    difficulty: 3,
    mascot: "Quill",
    quote:
      "Strong writers do not wait for inspiration. They build voice through revision and sharp observation.",
    videoLabel: "Story room desk, animated type, notebook overlays, cinematic paper textures",
    audioLabel: "Warm study ambience with optional narrative cue sounds",
    palette: "from-yellow-200/40 via-orange-300/20 to-stone-950",
    tags: ["Storytelling", "Communication", "Versatile"],
    subdomains: ["Creative Writing", "Copywriting", "Technical Writing", "Script Writing", "Content Writing"],
    careerPaths: ["Copywriter", "Script Writer", "Technical Writer", "Content Strategist"],
    roadmapFocus: ["Voice", "Structure", "Clarity", "Publishing"],
    metrics: [
      { label: "Expression", value: 87 },
      { label: "Clarity", value: 78 },
      { label: "Creativity", value: 86 },
      { label: "Consistency", value: 72 },
      { label: "Research", value: 68 },
    ],
    beginnerQuestions: [
      "Do you enjoy explaining ideas or telling stories in your own style?",
      "How much do you care about choosing exactly the right words?",
      "Would you rather write for emotion, clarity, or persuasion?",
    ],
    advancedQuestions: [
      "Rewrite a dull paragraph so it feels sharper and more human.",
      "Explain how you would structure a technical guide for beginners.",
      "Describe how to build a writing portfolio that proves range and consistency.",
    ],
  },
  {
    id: "language-learning",
    name: "Language Learning",
    shortDescription: "Learn to connect across cultures, ideas, and opportunities.",
    longDescription:
      "A global communication path for users who enjoy expression, memory, listening, and social learning.",
    demand: 59,
    difficulty: 2,
    mascot: "Globe",
    quote:
      "Fluency is not one giant leap. It is confidence built through hundreds of small conversations.",
    videoLabel: "Global cityscapes, dialogue bubbles, language prompts, interactive conversation scenes",
    audioLabel: "Conversation snippets with pronunciation and mute controls",
    palette: "from-lime-200/35 via-cyan-300/20 to-slate-950",
    tags: ["Global", "Social", "Consistent practice"],
    subdomains: ["Speaking", "Listening", "Grammar", "Vocabulary", "Business Communication"],
    careerPaths: ["Translator", "Language Coach", "Global Support Specialist", "International Communicator"],
    roadmapFocus: ["Listening", "Speaking reps", "Vocabulary systems", "Cultural fluency"],
    metrics: [
      { label: "Listening", value: 81 },
      { label: "Memory", value: 69 },
      { label: "Confidence", value: 64 },
      { label: "Consistency", value: 71 },
      { label: "Communication", value: 83 },
    ],
    beginnerQuestions: [
      "Do you enjoy learning through conversation, repetition, or patterns?",
      "How comfortable are you making mistakes while speaking?",
      "Would you rather learn through music, stories, or structured drills?",
    ],
    advancedQuestions: [
      "Choose the best correction for a real-world communication scenario.",
      "Explain how you would build a daily system to improve speaking confidence.",
      "Describe how you would prove language proficiency to employers.",
    ],
  },
];

export const pricingPlans = [
  {
    name: "Basic",
    price: "₹0",
    badge: "Starter",
    perks: ["Path selection", "Basic assessment", "Roadmap preview", "Community read access"],
  },
  {
    name: "Pro",
    price: "₹499",
    badge: "Popular",
    perks: ["Adaptive roadmap", "Voice answers", "Portfolio uploads", "Radar reports", "Mentor suggestions"],
  },
  {
    name: "Elite",
    price: "₹699",
    badge: "Career mode",
    perks: ["Hiring readiness", "Advanced tests", "Premium community", "Priority AI guidance", "Company shortlisting"],
  },
];

export const communityChannels = [
  "Beginner launchpad",
  "Project collabs",
  "Level-up weekly",
  "Mentor office hours",
  "Hiring prep room",
];

export const hiringSteps = [
  "Upload resume and portfolio proof",
  "Pass advanced milestone test",
  "Unlock shortlist-ready badge",
  "Join recruiter-ready pool",
];

export const adminModules = [
  "User moderation and safety reports",
  "Assessment library management",
  "Roadmap template editor",
  "Mentor verification and tags",
  "Subscription and payment overrides",
  "Community channel governance",
];

export const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Discord", href: "#" },
];

export const reportHighlights = [
  { label: "Skill profile depth", value: "5 signal types" },
  { label: "Challenge completion", value: "82%" },
  { label: "Roadmap accuracy", value: "Adaptive" },
  { label: "Market insight cadence", value: "Realtime-ready" },
];

export const roadmapPreview = [
  {
    phase: "Current Position",
    detail: "You are strong in curiosity and baseline logic, but still building repeatable practice habits.",
  },
  {
    phase: "Skill Gap",
    detail: "Confidence under timed challenges and structured project delivery are the biggest gaps.",
  },
  {
    phase: "Focus Areas",
    detail: "Foundations, one guided project, one independent project, then a timed retest.",
  },
  {
    phase: "Hiring Readiness",
    detail: "Unlock after portfolio proof, community endorsement, and a final milestone assessment.",
  },
];

export function getDomain(domainId: string) {
  return domains.find((domain) => domain.id === domainId) ?? domains[0];
}

export function buildRadarData(domainIds: string[]) {
  const selected = domainIds.length ? domainIds : domains.slice(0, 4).map((domain) => domain.id);

  return selected.map((domainId, index) => {
    const domain = getDomain(domainId);
    return {
      subject: domain.name,
      score: Math.max(38, domain.metrics[0]?.value - index * 4),
      fullMark: 100,
    };
  });
}

export function buildChoosePathResult(domainId: string, familiarity: string) {
  const domain = getDomain(domainId);
  const levelMap: Record<string, string> = {
    beginner: "Beginner",
    familiar: "Intermediate",
    experienced: "Advanced",
  };

  const strongestSignal = [...domain.metrics].sort((left, right) => right.value - left.value)[0];
  const weakestSignal = [...domain.metrics].sort((left, right) => left.value - right.value)[0];

  return {
    skillLevel: levelMap[familiarity] ?? "Intermediate",
    learningStyle:
      domain.id === "coding"
        ? "Analytical + Visual"
        : domain.id === "music"
          ? "Creative + Auditory"
          : "Hybrid",
    compatibility: Math.min(97, domain.demand - 6 + domain.metrics[0].value / 6),
    strength: strongestSignal?.label ?? "Curiosity",
    weakness: weakestSignal?.label ?? "Confidence",
    careers: domain.careerPaths.slice(0, 3),
  };
}

export function buildConfusedResult() {
  return {
    brainType: "Analytical Storyteller",
    dna: [
      { label: "Problem Solving", value: 80 },
      { label: "Creativity", value: 72 },
      { label: "Communication", value: 67 },
      { label: "Focus", value: 74 },
    ],
    recommendations: ["Coding", "Game Design", "Technical Writing", "Interactive Media"],
  };
}
