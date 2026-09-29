export type UserRole = "STUDENT" | "MENTOR" | "RECRUITER" | "ADMIN";

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  institution: string;
  degree: string;
  branch: string;
  yearOfStudy: number;
  cgpa: number;
  graduationYear: number;
  profileCompletion: number;
  targetCareerId?: string;
}

export interface XAIScores {
  technicalSkills: number;
  careerInterest: number;
  personalityFit: number;
  academicProfile: number;
  projectExperience: number;
  industryDemand: number;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  matchScore: number;
  rank: number;
  icon?: string;
  description: string;
  xaiScores: XAIScores;
  topSkills: string[];
  salaryRange: string;
  growthRate: string;
  companies: string[];
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  status: "not_started" | "in_progress" | "completed";
  progress: number;
  estimatedHours: number;
  skills: string[];
  resources?: { title: string; url: string; type: string }[];
}

export interface Roadmap {
  id: string;
  userId: string;
  career: string;
  totalMilestones: number;
  completedMilestones: number;
  milestones: RoadmapMilestone[];
}

export interface SkillGapItem {
  name: string;
  current: number;
  required: number;
}

export interface SkillGapCategory {
  name: string;
  current: number;
  required: number;
  gap: number;
  skills: SkillGapItem[];
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  experience: number;
  rating: number;
  sessions: number;
  expertise: string[];
  available: boolean;
  hourlyRate: number;
  bio: string;
  avatarUrl?: string;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  instructor: string;
  rating: number;
  students: string;
  duration: string;
  level: string;
  price: string;
  tags: string[];
  relevance: number;
  thumbnail: string;
}

export interface PlacementReadinessDimension {
  name: string;
  score: number;
  icon: string;
  action: string;
}

export interface PlacementReadiness {
  overall: number;
  dimensions: PlacementReadinessDimension[];
  recommendations: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  icon: string;
  x: number;
  y: number;
  color: string;
  detail: {
    purpose: string;
    technology: string;
    responsibilities: string[];
    dataIn: string;
    dataOut: string;
  };
}
