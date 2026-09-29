import { assessmentQuestions, sectionMeta } from "./data";
import { AssessmentAnswers, AssessmentQuestion, AssessmentSection, DiagnosticResult } from "./types";

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

function scoreQuestion(question: AssessmentQuestion, answer: string | string[] | undefined) {
  if (!answer) return 0;
  if (question.type === "scale") {
    const selected = question.options.find((option) => option.id === answer);
    return selected?.score ?? 0;
  }
  const ids = Array.isArray(answer) ? answer : [answer];
  const selected = question.options.filter((option) => ids.includes(option.id));
  if (selected.some((option) => option.tags?.includes("correct"))) return 100;
  if (question.type === "multi") return selected.length ? 70 + Math.min(selected.length * 5, 25) : 0;
  return selected.length ? 78 : 0;
}

export function getSectionQuestions(section: AssessmentSection) {
  return assessmentQuestions.filter((question) => question.section === section);
}

export function getQuestionIndex(questionId: string) {
  return assessmentQuestions.findIndex((question) => question.id === questionId);
}

export function calculateDiagnostic(answers: AssessmentAnswers): DiagnosticResult {
  const dimensions = sectionMeta.map((section) => {
    const questions = getSectionQuestions(section.id);
    const answered = questions.map((question) => scoreQuestion(question, answers[question.id])).filter(Boolean);
    const score = answered.length ? clamp(answered.reduce((sum, value) => sum + value, 0) / answered.length) : 0;
    return { section: section.id, label: section.label, score };
  });

  const bySection = (section: AssessmentSection) => dimensions.find((dimension) => dimension.section === section)?.score ?? 0;
  const technical = bySection("technical");
  const aptitude = bySection("aptitude");
  const interests = bySection("interests");
  const communication = bySection("communication");
  const workstyle = bySection("workstyle");
  const personality = bySection("personality");
  const preferences = bySection("preferences");
  const selectedDirection = String(answers.f1 ?? "ai");
  const directionBonus = selectedDirection === "data" ? 3 : selectedDirection === "cloud" ? 2 : selectedDirection === "product" ? 1 : 4;

  const careers = [
    { title: "AI / ML Engineer", score: clamp(technical * 0.25 + aptitude * 0.22 + interests * 0.18 + personality * 0.11 + workstyle * 0.1 + preferences * 0.14 + directionBonus), reason: "Analytical problem solving and technical curiosity align with model-building work." },
    { title: "Data Scientist", score: clamp(technical * 0.18 + aptitude * 0.22 + interests * 0.22 + communication * 0.12 + workstyle * 0.08 + preferences * 0.18 + (selectedDirection === "data" ? 5 : 0)), reason: "Your evidence-seeking mindset fits experimentation, data stories, and decisions." },
    { title: "Cloud / DevOps Architect", score: clamp(technical * 0.22 + aptitude * 0.15 + interests * 0.18 + personality * 0.14 + workstyle * 0.12 + preferences * 0.19 + (selectedDirection === "cloud" ? 5 : 0)), reason: "Systems thinking and execution signals point toward reliable platforms at scale." },
  ].sort((a, b) => b.score - a.score);

  const factors = [
    { label: "Analytical thinking", score: clamp(aptitude * 0.7 + personality * 0.3) },
    { label: "Technical foundation", score: technical },
    { label: "Problem solving", score: clamp(aptitude * 0.6 + technical * 0.4) },
    { label: "Interest alignment", score: interests },
  ];
  const skillGaps = [
    { label: "Deep learning & applied projects", priority: technical < 70 ? "High" as const : "Medium" as const },
    { label: "Statistics and experimentation", priority: aptitude < 70 ? "High" as const : "Medium" as const },
    { label: "Deployment and systems practice", priority: preferences < 70 ? "High" as const : "Medium" as const },
    { label: "Technical communication", priority: communication < 70 ? "High" as const : "Medium" as const },
  ];

  return { completedAt: new Date().toISOString(), answers, dimensions, careers, factors, skillGaps };
}

export function isAssessmentComplete(answers: AssessmentAnswers) {
  return assessmentQuestions.every((question) => answers[question.id] !== undefined);
}
