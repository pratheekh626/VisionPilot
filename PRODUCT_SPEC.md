# VisionPilot — Product Specification

## Overview

VisionPilot is an AI-powered career intelligence SaaS platform that analyzes a student's full academic and professional profile and produces personalized, explainable career recommendations, learning roadmaps, mentor matches, internship suggestions and placement preparation — all powered by a hybrid ML + LLM + RAG pipeline.

## Target Users

| Role | Description |
|---|---|
| **STUDENT** | Primary user. Receives career intelligence, roadmaps, recommendations, mentor access, AI assistant. |
| **MENTOR** | Industry professional. Manages availability, receives student requests, conducts sessions. |
| **RECRUITER** | Company HR/talent team. Posts internships/jobs, views candidate profiles, shortlists. |
| **ADMIN** | Platform administrator. Manages users, content, AI models, analytics, audit logs. |

## Student Input Profile

VisionPilot analyzes:
- Academic profile (institution, CGPA, year, branch)
- Technical skills (self-assessed + test-verified)
- Personality profile (Big Five / MBTI-style assessment)
- Career interests
- Career goals
- Aptitude (logical, numerical, verbal, spatial)
- Communication ability
- Resume (structured parse + NLP analysis)
- Projects (type, tech stack, complexity, outcomes)
- Certifications
- Learning activity (courses completed, in-progress)
- Industry trends (real-time external data)

## Core AI Outputs

| Output | Description |
|---|---|
| Career Recommendation | Top 3–5 career paths with match % |
| Explainable Recommendation | Per-dimension score breakdown (XAI) |
| Skill Gap Analysis | Missing skills vs. target career requirements |
| Learning Roadmap | Ordered milestone path to target career |
| Course Recommendations | Matched to skill gap + learning style |
| Project Recommendations | Practical projects that build target skills |
| Certification Recommendations | High-value certs for target career |
| Mentor Recommendations | Industry professionals matched to goal + personality |
| Internship Recommendations | Active internships matched to profile + location |
| Job Recommendations | Entry-level positions matched to readiness |
| Hackathon/Contest Recommendations | Competitive opportunities to build portfolio |
| Resume Analysis | ATS score, keyword analysis, gap suggestions |
| AI Career Assistant | Conversational agent for all career queries |
| Mock Interview | Role-specific AI-driven interview simulation |
| Interview Feedback | Detailed evaluation + improvement plan |
| Placement Readiness Score | Composite readiness metric across all dimensions |
| Verified Skill Badges | Blockchain-anchored skill verification |
| Analytics Dashboard | Progress, activity, skill growth, recommendation history |
| Placement Tracking | End-to-end placement lifecycle tracking |

## Explainable AI (XAI) — Core Principle

VisionPilot does not just say "AI recommended Data Science."

Every recommendation includes a detailed explanation:

```
Why AI/ML Engineer — 92% Match?

Technical Skills       ████████████ 91%
Career Interest        █████████████ 94%
Personality Fit        ████████████ 88%
Academic Profile       ███████████  79%
Project Experience     ████████████ 86%
Industry Demand        █████████████ 93%

[View Full Explanation]
```

This directly addresses the XAI requirement from Review 1.

## User Journey

```
Register / Login
     ↓
Onboarding Assessment
(Profile → Education → Skills → Interests → Goals → Personality → Aptitude → Communication → Resume)
     ↓
AI Profiling
     ↓
Career Recommendation + XAI
     ↓
Skill Gap Analysis
     ↓
Personalized Roadmap
     ↓
Course + Project + Certification Recommendations
     ↓
Mentor Matching + Sessions
     ↓
Internship + Job Recommendations
     ↓
Resume Analysis + ATS Optimization
     ↓
Mock Interviews + Feedback
     ↓
Placement Readiness Score
     ↓
Job Applications + Tracking
     ↓
Placement + Skill Badge Verification
```

## Platform Routes

### Public (Marketing)
- `/` — Landing page
- `/features` — Features overview
- `/how-it-works` — Product walkthrough
- `/ai-engine` — AI pipeline explanation
- `/architecture` — Interactive system architecture
- `/pricing` — Pricing tiers
- `/login` — Authentication
- `/register` — Sign up

### Authenticated App
- `/dashboard` — Overview + key metrics
- `/profile` — Student profile management
- `/assessment` — Personality, aptitude, technical tests
- `/career` — Career recommendations + XAI
- `/skill-gap` — Skill gap analysis + heatmap
- `/roadmap` — Personalized learning roadmap
- `/courses` — Course recommendations
- `/projects` — Project recommendations
- `/mentors` — Mentor marketplace
- `/internships` — Internship board
- `/jobs` — Job board
- `/contests` — Hackathons and contests
- `/resume` — Resume upload + analysis
- `/interview` — Mock interview sessions
- `/certifications` — Certification tracker
- `/badges` — Verified skill badges
- `/ai-assistant` — AI career copilot
- `/analytics` — Progress analytics
- `/placement` — Placement readiness + tracking
- `/settings` — Account settings

## Non-Functional Requirements

| Requirement | Target |
|---|---|
| Page load | < 2s (LCP) |
| API response | < 500ms (cached) / < 3s (AI inference) |
| Availability | 99.5% uptime |
| Concurrent users | 10,000+ |
| Data security | AES-256 at rest, TLS 1.3 in transit |
| Accessibility | WCAG 2.1 AA |
| Mobile support | Responsive, PWA-ready |
