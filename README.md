# VisionPilot

> **AI-Powered Career Intelligence Platform** — Personalized career guidance, skill development, mentorship, and placement preparation powered by ML + LLM + RAG.

## What is VisionPilot?

VisionPilot analyzes a student's academic profile, technical skills, personality, interests, career goals, and resume — and produces explainable career recommendations, personalized learning roadmaps, mentor matches, internship suggestions, and placement readiness scores.

## Monorepo Structure

```
visionpilot/
├── apps/
│   ├── web/          ← Next.js 14 web application (marketing + dashboard)
│   ├── api/          ← Spring Boot core API
│   └── ai-service/   ← FastAPI AI/ML service
├── packages/
│   ├── ui/           ← Shared React components
│   ├── types/        ← Shared TypeScript types
│   ├── config/       ← Shared ESLint, Prettier, TS configs
│   └── design-system/← Design tokens
├── infrastructure/
│   ├── docker/       ← Docker Compose configurations
│   └── deployment/   ← CI/CD and deployment scripts
└── docs/             ← Technical documentation
```

## Documentation

| Document | Description |
|---|---|
| [PRODUCT_SPEC.md](./PRODUCT_SPEC.md) | Product purpose, user roles, features, routes |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System architecture, service responsibilities, data flow |
| [DATABASE_SPEC.md](./DATABASE_SPEC.md) | PostgreSQL schema, MongoDB collections, Redis keys, Pinecone indexes |
| [API_SPEC.md](./API_SPEC.md) | REST endpoint catalog, WebSocket events |
| [AI_SPEC.md](./AI_SPEC.md) | ML pipeline, RAG design, LLM strategy, XAI |
| [UI_SPEC.md](./UI_SPEC.md) | Design tokens, component catalog, page layouts |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Environment variables, Docker, CI/CD, production checklist |

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React, TypeScript, Tailwind CSS |
| Core API | Spring Boot 3, PostgreSQL, MongoDB, Redis |
| AI Service | FastAPI, Python, scikit-learn, XGBoost, LangChain |
| Auth | Firebase Authentication, JWT, Google OAuth |
| Vector DB | Pinecone |
| LLMs | Google Gemini, OpenAI GPT-4o |
| Build | Turborepo, pnpm |

## Quick Start

```bash
# Install dependencies
pnpm install

# Start web app (development)
pnpm dev:web

# Start all services
pnpm dev

# Start infrastructure (Docker)
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d
```

## Build Phases

| Phase | Description | Status |
|---|---|---|
| 0 | Project foundation, monorepo, documentation | ✅ |
| 1 | Design system, SaaS landing page, dashboard shell | 🔄 |
| 2 | Authentication (Firebase, JWT, roles) | ⏳ |
| 3 | Student onboarding + assessments | ⏳ |
| 4 | ML recommendation engine | ⏳ |
| 5 | RAG pipeline + LLM integration | ⏳ |
| 6 | Personalized roadmap | ⏳ |
| 7 | Courses + projects | ⏳ |
| 8 | Mentor marketplace | ⏳ |
| 9 | Resume analysis + mock interviews | ⏳ |
| 10 | Jobs, internships, contests | ⏳ |
| 11 | Placement readiness dashboard | ⏳ |
| 12 | Role dashboards (mentor, recruiter, admin) | ⏳ |
| 13 | Analytics + architecture page | ⏳ |
| 14 | Testing + security hardening | ⏳ |
| 15 | Production deployment | ⏳ |
