# VisionPilot — System Architecture

## Architecture Philosophy

VisionPilot uses a **service-oriented monorepo** architecture. Each service has a single clear responsibility. Services communicate via well-defined REST APIs (and WebSocket where real-time is required). No service is a "pass-through" to another.

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USERS                                    │
│          Students │ Mentors │ Recruiters │ Admins              │
└─────────────────────────┬───────────────────────────────────────┘
                          │ HTTPS
┌─────────────────────────▼───────────────────────────────────────┐
│                   NEXT.JS WEB APP                               │
│         Marketing Site + Authenticated Application              │
│         Server Components │ Client Components │ API Routes      │
└──────────┬──────────────────────────────┬──────────────────────┘
           │ REST / WebSocket             │ Firebase Auth SDK
┌──────────▼──────────────┐   ┌──────────▼──────────────────────┐
│    SPRING BOOT API      │   │     FIREBASE AUTHENTICATION     │
│   Core Business Logic   │   │  Google OAuth │ Email │ JWT      │
│                         │   └─────────────────────────────────┘
│  • User management      │
│  • Career data          │
│  • Mentor management    │
│  • Roadmap management   │
│  • Job/internship data  │
│  • Notification service │
│  • Course catalog       │
│  • Badge/cert tracking  │
└──────────┬──────────────┘
           │ Internal REST
┌──────────▼──────────────────────────────────────────────────────┐
│                    FASTAPI AI SERVICE                           │
│                  AI/ML Orchestration Layer                      │
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐  │
│  │   ML Pipeline   │  │  RAG Pipeline   │  │  LLM Service   │  │
│  │                 │  │                 │  │                │  │
│  │ Feature Eng.    │  │ Embedding Gen.  │  │ Career Reason. │  │
│  │ Skill Profiling │  │ Vector Search   │  │ Resume Analyze │  │
│  │ Career Predict. │  │ Context Fetch   │  │ Interview Gen. │  │
│  │ Skill Gap Calc  │  │ Source Rank     │  │ Chat/Assistant │  │
│  │ XAI Explainer   │  │                 │  │ XAI Narration  │  │
│  └─────────────────┘  └─────────────────┘  └────────────────┘  │
└──────────┬───────────────────────┬──────────────────────────────┘
           │                       │
┌──────────▼──────────┐  ┌─────────▼──────────────────────────────┐
│    DATABASES        │  │         EXTERNAL KNOWLEDGE              │
│                     │  │                                         │
│ PostgreSQL          │  │ Job APIs (LinkedIn, Naukri, Indeed)     │
│  • users            │  │ Course APIs (Coursera, Udemy, edX)      │
│  • careers          │  │ Company career pages                    │
│  • roadmaps         │  │ GitHub (project trends)                 │
│  • sessions         │  │ Contest APIs (Devpost, HackerEarth)     │
│  • placements       │  │ Industry reports                        │
│                     │  │                                         │
│ MongoDB             │  └─────────────────────────────────────────┘
│  • resumes          │
│  • assessments      │
│  • ai_chat_history  │
│  • interview_data   │
│  • recommendations  │
│                     │
│ Redis               │
│  • session cache    │
│  • rate limiting    │
│  • recommendation   │
│    cache            │
│                     │
│ Pinecone            │
│  • student vectors  │
│  • career vectors   │
│  • knowledge base   │
│  • course vectors   │
└─────────────────────┘
```

## Service Responsibilities

### Next.js Web App (`apps/web`)
- Server-side rendering + static generation for marketing pages
- Client-side interactivity for dashboard application
- Authentication state management (Firebase SDK)
- API route handlers (BFF pattern for auth-sensitive calls)
- Real-time updates via WebSocket client

### Spring Boot API (`apps/api`)
- User account and profile management
- Career data and roadmap CRUD
- Mentor profiles and session scheduling
- Job/internship/contest catalog management
- Course and certification catalog
- Badge issuance and verification
- Notification delivery (email + in-app)
- Webhook consumer (Firebase auth events)

### FastAPI AI Service (`apps/ai-service`)
- Student feature extraction and profiling
- Career prediction (ML ensemble)
- Skill gap calculation
- Explainable AI (SHAP/LIME values)
- RAG pipeline orchestration
- Embedding generation
- LLM prompt construction and response parsing
- Resume NLP analysis
- Mock interview question generation + evaluation
- AI career assistant (chat completions)

### Firebase Authentication
- Google OAuth 2.0
- Email/password with verification
- JWT token issuance
- Role claim management

## Data Flow — Career Recommendation

```
Student submits profile data
         ↓
Spring Boot validates + stores profile in PostgreSQL
         ↓
Spring Boot calls FastAPI /recommend endpoint
         ↓
FastAPI: Feature extraction + normalization
         ↓
FastAPI: ML ensemble (RF + XGB + LR) → career scores
         ↓
FastAPI: Pinecone similarity search (student vector vs career vectors)
         ↓
FastAPI: RAG — retrieve industry context from knowledge base
         ↓
FastAPI: LLM — reason over ML scores + RAG context → enriched recommendation
         ↓
FastAPI: SHAP values → XAI explanation
         ↓
FastAPI returns: {careers[], xai_scores{}, roadmap_seed{}}
         ↓
Spring Boot stores recommendation in MongoDB
         ↓
Next.js renders recommendation with XAI visualization
```

## Infrastructure

- **Container**: Docker (each service containerized)
- **Orchestration**: Docker Compose (dev) / Kubernetes (prod)
- **Reverse Proxy**: Nginx
- **CI/CD**: GitHub Actions
- **Environments**: development → staging → production
- **Monitoring**: Health check endpoints + structured logging

## Security

- All API communication over HTTPS/TLS 1.3
- Firebase JWT validated on every authenticated API request
- Role-based access control enforced at API gateway layer
- Secrets managed via environment variables (never committed)
- Rate limiting on all public endpoints (Redis-backed)
- Input validation + sanitization on all endpoints
- CORS configured to allow only known origins
