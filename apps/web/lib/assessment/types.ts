export type AssessmentSection =
  | "personality"
  | "aptitude"
  | "technical"
  | "interests"
  | "communication"
  | "preferences"
  | "workstyle";

export type QuestionType = "single" | "multi" | "scale" | "preference";

export interface AssessmentOption {
  id: string;
  label: string;
  score?: number;
  tags?: string[];
}

export interface AssessmentQuestion {
  id: string;
  section: AssessmentSection;
  prompt: string;
  type: QuestionType;
  options: AssessmentOption[];
  helper?: string;
}

export type AssessmentAnswers = Record<string, string | string[]>;

export interface DimensionScore {
  section: AssessmentSection;
  label: string;
  score: number;
}

export interface CareerMatch {
  title: string;
  score: number;
  reason: string;
}

export interface DiagnosticResult {
  completedAt: string;
  answers: AssessmentAnswers;
  dimensions: DimensionScore[];
  careers: CareerMatch[];
  factors: { label: string; score: number }[];
  skillGaps: { label: string; priority: "High" | "Medium" }[];
}
