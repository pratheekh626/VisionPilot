# VisionPilot — API Specification

## Base URLs

| Environment | Spring Boot | FastAPI |
|---|---|---|
| Development | `http://localhost:8080/api/v1` | `http://localhost:8000/ai/v1` |
| Production | `https://api.visionpilot.ai/v1` | `https://ai.visionpilot.ai/v1` |

## Authentication

All protected endpoints require:
```
Authorization: Bearer <firebase-jwt>
```

---

## Spring Boot REST API

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/verify` | Verify Firebase token, return user role + profile |
| POST | `/auth/register` | Create user record after Firebase registration |
| GET | `/auth/me` | Return current user profile |

### Student Profile
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/profile` | Get full student profile |
| PUT | `/students/{id}/profile` | Update profile fields |
| GET | `/students/{id}/profile/completion` | Profile completion % |
| POST | `/students/{id}/skills` | Add skill |
| DELETE | `/students/{id}/skills/{skill_id}` | Remove skill |

### Career
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/recommendations` | Get career recommendations |
| POST | `/students/{id}/recommendations/refresh` | Trigger AI re-recommendation |
| GET | `/students/{id}/recommendations/{rec_id}/explanation` | XAI explanation |
| GET | `/careers` | List all career paths |
| GET | `/careers/{id}` | Career detail + requirements |

### Roadmap
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/roadmap` | Get active roadmap |
| PUT | `/students/{id}/roadmap/milestones/{mid}` | Update milestone progress |
| POST | `/students/{id}/roadmap/regenerate` | Regenerate roadmap via AI |

### Courses
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/courses/recommended` | Personalized course list |
| GET | `/courses` | Full catalog (paginated) |
| GET | `/courses/{id}` | Course detail |
| POST | `/students/{id}/courses/{id}/enroll` | Track enrollment |
| PUT | `/students/{id}/courses/{id}/progress` | Update progress |

### Mentors
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/mentors/recommended` | AI-matched mentors |
| GET | `/mentors` | Browse all mentors (paginated, filterable) |
| GET | `/mentors/{id}` | Mentor profile |
| POST | `/students/{id}/mentors/{id}/request` | Request session |
| GET | `/sessions` | List sessions |
| PUT | `/sessions/{id}` | Update session status |

### Jobs & Internships
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/jobs/recommended` | Personalized job recommendations |
| GET | `/students/{id}/internships/recommended` | Personalized internship list |
| GET | `/jobs` | Full job board (paginated, filterable) |
| GET | `/internships` | Full internship board |
| POST | `/students/{id}/jobs/{id}/apply` | Track application |

### Placement
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students/{id}/placement` | Placement readiness record |
| GET | `/students/{id}/placement/score` | Computed readiness score |

### Admin
| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | List all users |
| GET | `/admin/analytics` | Platform analytics |
| GET | `/admin/health` | System health |

---

## FastAPI AI Service

### Career Recommendation
| Method | Endpoint | Description |
|---|---|---|
| POST | `/recommend/career` | Generate career recommendations from profile |
| POST | `/recommend/career/explain` | Generate XAI explanation |
| GET | `/recommend/career/{user_id}/cached` | Return cached recommendation |

### Skill Gap
| Method | Endpoint | Description |
|---|---|---|
| POST | `/analysis/skill-gap` | Compute skill gap for target career |
| GET | `/analysis/skill-gap/{user_id}/{career_id}` | Cached skill gap analysis |

### Roadmap
| Method | Endpoint | Description |
|---|---|---|
| POST | `/roadmap/generate` | Generate personalized roadmap |
| POST | `/roadmap/update` | Re-generate with current progress |

### Resume
| Method | Endpoint | Description |
|---|---|---|
| POST | `/resume/parse` | Parse uploaded resume (PDF/DOCX) |
| POST | `/resume/analyze` | Full resume + ATS analysis |
| POST | `/resume/improve` | Generate improvement suggestions |

### Interview
| Method | Endpoint | Description |
|---|---|---|
| POST | `/interview/start` | Initialize interview session |
| POST | `/interview/answer` | Evaluate answer + get next question |
| POST | `/interview/complete` | Generate full evaluation report |

### AI Assistant
| Method | Endpoint | Description |
|---|---|---|
| POST | `/assistant/chat` | Chat message + response (streaming) |
| GET | `/assistant/sessions/{user_id}` | Chat history |
| DELETE | `/assistant/sessions/{session_id}` | Clear session |

### Embeddings
| Method | Endpoint | Description |
|---|---|---|
| POST | `/embeddings/student` | Generate/update student embedding |
| POST | `/embeddings/search` | Similarity search |

---

## WebSocket Events

| Channel | Event | Direction | Payload |
|---|---|---|---|
| `/ws/assistant/{user_id}` | `message` | Client → Server | `{content, session_id}` |
| `/ws/assistant/{user_id}` | `response.chunk` | Server → Client | `{chunk, done}` |
| `/ws/notifications/{user_id}` | `notification` | Server → Client | `{type, title, body, action_url}` |
