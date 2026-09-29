import { AssessmentQuestion } from "./types";

const scaleOptions = [
  { id: "1", label: "Strongly disagree", score: 20 },
  { id: "2", label: "Disagree", score: 40 },
  { id: "3", label: "Not sure yet", score: 60 },
  { id: "4", label: "Agree", score: 80 },
  { id: "5", label: "Strongly agree", score: 100 },
];

const choice = (id: string, label: string, tags: string[] = []) => ({ id, label, tags });

export const assessmentQuestions: AssessmentQuestion[] = [
  { id: "p1", section: "personality", prompt: "I enjoy turning a complex problem into a clear sequence of smaller decisions.", type: "scale", options: scaleOptions },
  { id: "p2", section: "personality", prompt: "When a project changes direction, I can stay curious instead of getting stuck on the original plan.", type: "scale", options: scaleOptions },
  { id: "p3", section: "personality", prompt: "Which working rhythm gives you the most energy?", type: "single", options: [choice("deep", "Long, focused blocks of independent work", ["analytical"]), choice("team", "A collaborative studio with frequent feedback", ["communication"]), choice("variety", "Several short challenges with room to experiment", ["creative"]), choice("structure", "A clear process with measurable checkpoints", ["execution"]) ] },
  { id: "p4", section: "personality", prompt: "I would rather test an idea with a small prototype than debate it indefinitely.", type: "scale", options: scaleOptions },
  { id: "p5", section: "personality", prompt: "How do you usually respond to difficult feedback?", type: "single", options: [choice("seek", "I actively ask for it and use it to improve", ["growth"]), choice("reflect", "I take time to reflect, then make a plan", ["execution"]), choice("context", "I compare it with other evidence first", ["analytical"]), choice("avoid", "I prefer to keep working independently", ["independent"]) ] },
  { id: "a1", section: "aptitude", prompt: "A sequence doubles, then adds 3: 2, 7, 17, 37. What comes next?", type: "single", options: [choice("57", "57"), choice("63", "63"), choice("77", "77", ["correct"]), choice("80", "80")] },
  { id: "a2", section: "aptitude", prompt: "A service handles 120 requests in 4 minutes. At the same rate, how many in 15 minutes?", type: "single", options: [choice("300", "300"), choice("450", "450", ["correct"]), choice("480", "480"), choice("600", "600")] },
  { id: "a3", section: "aptitude", prompt: "Which structure is best for first-in, first-out processing?", type: "single", options: [choice("stack", "Stack"), choice("queue", "Queue", ["correct"]), choice("tree", "Tree"), choice("graph", "Graph")] },
  { id: "a4", section: "aptitude", prompt: "If all APIs are services and some services are public, which statement is definitely true?", type: "single", options: [choice("all", "All APIs are public"), choice("some", "Some APIs may be public"), choice("none", "No APIs are public"), choice("both", "All public things are APIs")], helper: "Choose the most logically defensible statement." },
  { id: "a5", section: "aptitude", prompt: "Which approach usually reduces repeated work when solving overlapping subproblems?", type: "single", options: [choice("random", "Randomized search"), choice("memo", "Memoization", ["correct"]), choice("render", "Extra rendering"), choice("serial", "Serializing all inputs")] },
  { id: "t1", section: "technical", prompt: "Which language have you used most for projects or coursework?", type: "single", options: [choice("python", "Python", ["python"]), choice("js", "JavaScript / TypeScript", ["web"]), choice("java", "Java / Kotlin", ["systems"]), choice("other", "Another language or just getting started", ["foundation"]) ] },
  { id: "t2", section: "technical", prompt: "What does a database index primarily help with?", type: "single", options: [choice("storage", "Reducing all storage costs"), choice("query", "Speeding up selected queries", ["correct"]), choice("security", "Replacing authentication"), choice("backup", "Creating backups automatically")] },
  { id: "t3", section: "technical", prompt: "Which concepts are you interested in exploring?", type: "multi", options: [choice("ml", "Machine learning", ["analytical"]), choice("data", "Data and experimentation", ["analytical"]), choice("cloud", "Cloud infrastructure", ["systems"]), choice("product", "Product and user experience", ["communication"]), choice("security", "Security and reliability", ["systems"]) ] },
  { id: "t4", section: "technical", prompt: "A function should return a value but sometimes returns nothing. What would you inspect first?", type: "single", options: [choice("input", "Only the input color"), choice("paths", "Every conditional return path", ["correct"]), choice("font", "The UI font"), choice("network", "Only the network speed")] },
  { id: "t5", section: "technical", prompt: "How comfortable are you reading code you did not write?", type: "scale", options: scaleOptions },
  { id: "i1", section: "interests", prompt: "Which activities would you willingly spend a weekend learning?", type: "multi", options: [choice("models", "Train a small predictive model", ["analytical"]), choice("apps", "Build an app people can use", ["product"]), choice("infra", "Automate a cloud deployment", ["systems"]), choice("stories", "Turn data into a compelling story", ["communication"]), choice("research", "Read and reproduce a research paper", ["analytical"]) ] },
  { id: "i2", section: "interests", prompt: "Which outcome feels most satisfying?", type: "single", options: [choice("insight", "Finding a pattern others missed", ["analytical"]), choice("reliable", "Making a system dependable", ["systems"]), choice("useful", "Making a tool simple and useful", ["product"]), choice("influence", "Helping a team make a better decision", ["communication"]) ] },
  { id: "i3", section: "interests", prompt: "Pick the topics you want to see in your first roadmap.", type: "multi", options: [choice("math", "Math and statistics", ["analytical"]), choice("python", "Python and data", ["analytical"]), choice("design", "Product design", ["product"]), choice("distributed", "Distributed systems", ["systems"]), choice("speaking", "Technical communication", ["communication"]) ] },
  { id: "i4", section: "interests", prompt: "Which environment sounds most compelling?", type: "preference", options: [choice("lab", "An applied research lab", ["analytical"]), choice("startup", "A fast-moving product team", ["product"]), choice("platform", "A platform or infrastructure team", ["systems"]), choice("consulting", "A team solving varied client problems", ["communication"]) ] },
  { id: "c1", section: "communication", prompt: "I can explain a technical idea using an example for a non-technical audience.", type: "scale", options: scaleOptions },
  { id: "c2", section: "communication", prompt: "When presenting a project, what do you lead with?", type: "single", options: [choice("why", "The user problem and why it matters", ["communication"]), choice("how", "The architecture and implementation", ["systems"]), choice("proof", "The evidence and results", ["analytical"]), choice("demo", "A quick demonstration", ["product"]) ] },
  { id: "c3", section: "communication", prompt: "How comfortable are you asking a precise question when blocked?", type: "scale", options: scaleOptions },
  { id: "w1", section: "workstyle", prompt: "Which environment helps you do your best work?", type: "preference", options: [choice("focus", "Quiet, focused time with clear goals", ["analytical"]), choice("studio", "A collaborative team with quick feedback", ["communication"]), choice("flex", "Flexible work with room to experiment", ["creative"]), choice("cadence", "A steady process with visible milestones", ["execution"]) ] },
  { id: "w2", section: "workstyle", prompt: "When planning a project, what do you naturally protect first?", type: "single", options: [choice("quality", "A thoughtful, reliable result", ["systems"]), choice("momentum", "A fast first version", ["execution"]), choice("clarity", "Shared understanding across the team", ["communication"]), choice("discovery", "Space to explore better approaches", ["analytical"]) ] },
  { id: "w3", section: "workstyle", prompt: "How much structure should your first career roadmap provide?", type: "scale", options: scaleOptions },
  { id: "f1", section: "preferences", prompt: "Which career direction would you like VisionPilot to investigate first?", type: "preference", options: [choice("ai", "AI / ML Engineer", ["analytical", "python"]), choice("data", "Data Scientist", ["analytical"]), choice("cloud", "Cloud / DevOps Architect", ["systems"]), choice("product", "Product Engineer", ["product", "communication"])] },
  { id: "f2", section: "preferences", prompt: "Which trade-off sounds most like your next step?", type: "single", options: [choice("depth", "Go deep on one technical specialty", ["analytical"]), choice("breadth", "Build broad product fluency", ["product"]), choice("scale", "Learn to operate systems at scale", ["systems"]), choice("people", "Grow through collaboration and leadership", ["communication"]) ] },
  { id: "f3", section: "preferences", prompt: "How much structure would you like in your roadmap?", type: "scale", options: scaleOptions },
  { id: "f4", section: "preferences", prompt: "Which opportunity matters most in the next six months?", type: "single", options: [choice("portfolio", "A portfolio project I can show", ["product"]), choice("internship", "An internship-ready skill set", ["execution"]), choice("research", "A research or experimentation path", ["analytical"]), choice("interview", "Interview preparation and confidence", ["communication"]) ] },
];

export const sectionMeta = [
  { id: "personality" as const, label: "Personality", shortLabel: "Mindset" },
  { id: "aptitude" as const, label: "Aptitude", shortLabel: "Logic" },
  { id: "technical" as const, label: "Technical", shortLabel: "Skills" },
  { id: "interests" as const, label: "Interests", shortLabel: "Curiosity" },
  { id: "communication" as const, label: "Communication", shortLabel: "Voice" },
  { id: "workstyle" as const, label: "Work Style", shortLabel: "Rhythm" },
  { id: "preferences" as const, label: "Career Fit", shortLabel: "Direction" },
];
