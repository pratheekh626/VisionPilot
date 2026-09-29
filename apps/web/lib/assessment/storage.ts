import { AssessmentAnswers, DiagnosticResult } from "./types";

const ANSWERS_KEY = "visionpilot-assessment-answers";
const RESULT_KEY = "visionpilot-diagnostic-result";

export function readAnswers(): AssessmentAnswers {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(window.localStorage.getItem(ANSWERS_KEY) ?? "{}"); } catch { return {}; }
}

export function saveAnswers(answers: AssessmentAnswers) {
  window.localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
}

export function saveDiagnosticResult(result: DiagnosticResult) {
  window.localStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function readDiagnosticResult(): DiagnosticResult | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(window.localStorage.getItem(RESULT_KEY) ?? "null"); } catch { return null; }
}
