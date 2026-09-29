# VisionPilot — AI Specification

## AI Pipeline Overview

```
Student Data Input
      ↓
Data Cleaning & Validation
      ↓
Feature Engineering
      ↓
Student Profiling (ML)
      ↓
Skill Gap Analysis
      ↓
Career Prediction (ML Ensemble)
      ↓
Industry Knowledge Retrieval (RAG)
      ↓
LLM Reasoning & Enrichment
      ↓
Explainable AI (XAI)
      ↓
Personalized Recommendation Output
      ↓
Roadmap → Courses → Projects → Mentors → Internships
```

## ML Models

### Career Prediction Ensemble
| Model | Role | Library |
|---|---|---|
| Random Forest | Primary classifier — handles non-linear feature interactions | scikit-learn |
| XGBoost | Boosted tree — high accuracy on structured data | xgboost |
| Logistic Regression | Baseline + interpretability | scikit-learn |
| Decision Tree | Rule extraction for XAI | scikit-learn |

**Ensemble strategy**: Soft voting with learned weights per student profile type.

### Student Profiling
- Clustering (K-Means + DBSCAN) to identify profile archetypes
- PCA for dimensionality reduction of skill vectors

### Skill Gap Analysis
- Vector distance between student skill vector and target career skill vector
- Identifies specific missing skills, skill level gaps, and priority order

## Feature Engineering

### Input Features
| Feature Group | Features |
|---|---|
| Academic | institution_tier, cgpa_normalized, year, branch_encoded |
| Skills | skill_vector (500-dim), top_skill_count, skill_depth_score |
| Personality | openness, conscientiousness, extraversion, agreeableness, neuroticism |
| Interests | career_interest_vector (50-dim), domain_affinity_scores |
| Projects | project_count, avg_complexity, tech_stack_variety, outcome_score |
| Certifications | cert_count, cert_quality_score, cert_recency |
| Aptitude | logical_score, numerical_score, verbal_score, spatial_score |
| Communication | comm_score, writing_score |
| Resume | ats_score, keyword_density, experience_years, action_verb_score |
| Learning | course_completion_rate, learning_velocity, topic_diversity |
| Industry | market_demand_score (per career), salary_trend, growth_rate |

### Career Prediction Output
```json
{
  "recommendations": [
    {
      "career": "AI/ML Engineer",
      "match_score": 0.92,
      "xai_scores": {
        "technical_skills": 0.91,
        "career_interest": 0.94,
        "personality_fit": 0.88,
        "academic_profile": 0.79,
        "project_experience": 0.86,
        "industry_demand": 0.93
      },
      "confidence": 0.89,
      "alternative_careers": ["Data Scientist", "ML Research Engineer"]
    }
  ]
}
```

## RAG Pipeline

### Knowledge Base
| Source | Content |
|---|---|
| Job postings (LinkedIn, Naukri, Indeed) | Required skills, salary ranges, demand trends |
| Course platforms (Coursera, Udemy, edX) | Course metadata, learning outcomes, ratings |
| Company career pages | Role descriptions, culture, requirements |
| Industry reports | Growth projections, in-demand technologies |
| GitHub trending repos | Emerging technologies, project patterns |
| Contest platforms (Devpost, HackerEarth) | Relevant competitions by skill |

### RAG Architecture
```
Query (student profile + target career)
      ↓
Embedding (text-embedding-ada-002 or Gemini Embedding)
      ↓
Pinecone Similarity Search (top-k=20)
      ↓
Re-ranking (cross-encoder for relevance)
      ↓
Context Assembly (token budget management)
      ↓
LLM Prompt Construction
      ↓
LLM Completion
      ↓
Response Parsing + Validation
```

### Pinecone Indexes
| Index | Dimensions | Content |
|---|---|---|
| `student-profiles` | 1536 | Student profile embeddings |
| `career-knowledge` | 1536 | Career descriptions + requirements |
| `course-catalog` | 1536 | Course + learning resource embeddings |
| `mentor-profiles` | 1536 | Mentor expertise embeddings |
| `job-postings` | 1536 | Job + internship descriptions |
| `industry-knowledge` | 1536 | Industry reports + trend data |

## LLM Layer

### Model Strategy
| Use Case | Model | Reason |
|---|---|---|
| Career reasoning + recommendation narrative | Gemini Pro / GPT-4o | Complex multi-step reasoning |
| Career assistant chat | Gemini Flash / GPT-4o-mini | Fast, cost-efficient |
| Resume analysis | GPT-4o | Structured output, high accuracy |
| Interview question generation | Gemini Pro | Domain knowledge + variety |
| Interview evaluation | GPT-4o | Rubric-based scoring |
| Fast guidance | Phi-3 / Gemma (local SLM) | Low latency, no API cost |

### Key Prompts
- Career recommendation narrative (with XAI context)
- Skill gap explanation
- Roadmap milestone generation
- Resume feedback + ATS optimization
- Mock interview question generation
- Interview answer evaluation
- Chat conversation (career assistant)

## Explainable AI (XAI)

### Methods
| Method | Use |
|---|---|
| SHAP (SHapley Additive exPlanations) | Feature importance per career recommendation |
| LIME | Local interpretability for individual predictions |
| Decision Tree path extraction | Human-readable rule explanation |
| LLM narration | Natural language explanation of XAI values |

### XAI Output Format
```
Why AI/ML Engineer — 92% Match?

The recommendation is based on your profile across 6 dimensions:

Technical Skills       ████████████ 91%  (Python ✓, Math ✓, Stats ✓)
Career Interest        █████████████ 94% (Expressed strong ML interest)
Personality Fit        ████████████ 88%  (High openness, conscientiousness)
Academic Profile       ███████████  79%  (CS background, strong CGPA)
Project Experience     ████████████ 86%  (2 ML projects completed)
Industry Demand        █████████████ 93% (AI/ML demand ↑ 40% YoY)

What this means: Your technical foundation and expressed interest align 
exceptionally well with AI/ML Engineering. The primary growth area is 
formalizing your statistical knowledge with structured courses.
```

## AI Career Assistant

The AI assistant is a conversational interface backed by:
1. RAG retrieval from the student's personal knowledge context (profile + roadmap + history)
2. Industry knowledge base retrieval
3. LLM completion with structured system prompt (student context injected)

### Assistant Capabilities
- Answer career questions in the context of the student's specific profile
- Explain recommendation decisions
- Suggest next actions on the roadmap
- Help compare career paths
- Provide course and resource recommendations
- Assist with resume and interview preparation
- Track and acknowledge progress

## Model Training (Future Phases)

Phase 4 ships with pre-trained models + RAG. Phase 5+ adds:
- Fine-tuning on VisionPilot-specific career data
- Feedback loop from student outcomes (placement success)
- Continuous learning from mentor assessments
- A/B testing of recommendation strategies
