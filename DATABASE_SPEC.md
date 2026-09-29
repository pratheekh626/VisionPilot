# VisionPilot — Database Specification

## PostgreSQL — Relational Data

### Schema: `users`

```sql
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid  VARCHAR(128) UNIQUE NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'STUDENT', -- STUDENT|MENTOR|RECRUITER|ADMIN
  display_name  VARCHAR(100),
  avatar_url    TEXT,
  is_active     BOOLEAN DEFAULT true,
  created_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE student_profiles (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID REFERENCES users(id) ON DELETE CASCADE,
  institution       VARCHAR(200),
  institution_tier  INTEGER,           -- 1=IIT, 2=NIT, 3=State, etc.
  degree            VARCHAR(100),
  branch            VARCHAR(100),
  year_of_study     INTEGER,
  cgpa              DECIMAL(4,2),
  graduation_year   INTEGER,
  city              VARCHAR(100),
  state             VARCHAR(100),
  profile_complete  INTEGER DEFAULT 0, -- 0-100 completion %
  onboarding_step   INTEGER DEFAULT 0,
  created_at        TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at        TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE skills (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  skill_name    VARCHAR(100) NOT NULL,
  category      VARCHAR(50),           -- programming|framework|tool|soft|domain
  proficiency   INTEGER,               -- 0-100
  verified      BOOLEAN DEFAULT false,
  source        VARCHAR(50),           -- self|test|mentor|certificate
  created_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE career_recommendations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  career_title    VARCHAR(200) NOT NULL,
  match_score     DECIMAL(5,4),        -- 0.0 - 1.0
  xai_scores      JSONB,               -- {technical_skills, career_interest, ...}
  rank            INTEGER,             -- 1=top recommendation
  is_active       BOOLEAN DEFAULT true,
  generated_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE roadmaps (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE,
  career_id   UUID REFERENCES career_recommendations(id),
  title       VARCHAR(200) NOT NULL,
  description TEXT,
  total_hours INTEGER,
  is_active   BOOLEAN DEFAULT true,
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE roadmap_milestones (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  roadmap_id      UUID REFERENCES roadmaps(id) ON DELETE CASCADE,
  title           VARCHAR(200) NOT NULL,
  description     TEXT,
  order_index     INTEGER NOT NULL,
  status          VARCHAR(20) DEFAULT 'not_started', -- not_started|in_progress|completed
  progress        INTEGER DEFAULT 0,   -- 0-100
  estimated_hours INTEGER,
  skills_gained   TEXT[],
  resources       JSONB,
  completed_at    TIMESTAMP WITH TIME ZONE
);

CREATE TABLE mentor_profiles (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID REFERENCES users(id) ON DELETE CASCADE,
  title             VARCHAR(200),      -- "Senior ML Engineer at Google"
  company           VARCHAR(200),
  experience_years  INTEGER,
  bio               TEXT,
  expertise         TEXT[],            -- skill tags
  rating            DECIMAL(3,2),
  session_count     INTEGER DEFAULT 0,
  hourly_rate       INTEGER,           -- 0 = free
  is_available      BOOLEAN DEFAULT true,
  linkedin_url      TEXT,
  github_url        TEXT,
  created_at        TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE mentor_sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id      UUID REFERENCES users(id),
  mentor_id       UUID REFERENCES users(id),
  status          VARCHAR(20),         -- pending|confirmed|completed|cancelled
  scheduled_at    TIMESTAMP WITH TIME ZONE,
  duration_mins   INTEGER,
  notes           TEXT,
  student_rating  INTEGER,
  mentor_rating   INTEGER,
  created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE placement_records (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID REFERENCES users(id) ON DELETE CASCADE,
  readiness_score       INTEGER,       -- 0-100
  coding_score          INTEGER,
  aptitude_score        INTEGER,
  communication_score   INTEGER,
  resume_score          INTEGER,
  project_score         INTEGER,
  interview_score       INTEGER,
  company               VARCHAR(200),
  role                  VARCHAR(200),
  package_lpa           DECIMAL(6,2),
  status                VARCHAR(30),   -- seeking|offer_received|placed
  placed_at             TIMESTAMP WITH TIME ZONE,
  updated_at            TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## MongoDB — Document Data

### Collection: `resumes`
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "file_url": "string",
  "parsed_at": "ISO8601",
  "raw_text": "string",
  "structured": {
    "contact": {},
    "summary": "string",
    "education": [],
    "experience": [],
    "projects": [],
    "skills": [],
    "certifications": [],
    "achievements": []
  },
  "ats_score": 0,
  "keyword_density": {},
  "missing_keywords": [],
  "improvements": [],
  "career_match": {}
}
```

### Collection: `assessments`
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "type": "personality|aptitude|technical|communication",
  "taken_at": "ISO8601",
  "answers": [],
  "scores": {},
  "percentile": 0,
  "insights": "string"
}
```

### Collection: `ai_conversations`
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "session_id": "UUID",
  "messages": [
    {"role": "user|assistant", "content": "string", "timestamp": "ISO8601"}
  ],
  "context": {
    "career": "string",
    "roadmap_stage": "string",
    "recent_activity": []
  },
  "created_at": "ISO8601",
  "updated_at": "ISO8601"
}
```

### Collection: `interview_sessions`
```json
{
  "_id": "ObjectId",
  "user_id": "UUID",
  "role": "string",
  "difficulty": "easy|medium|hard",
  "questions": [],
  "answers": [],
  "evaluation": {
    "overall_score": 0,
    "per_question_scores": [],
    "strengths": [],
    "improvements": [],
    "readiness_score": 0
  },
  "completed_at": "ISO8601"
}
```

---

## Redis — Cache Layer

| Key Pattern | Value | TTL |
|---|---|---|
| `session:{user_id}` | JWT + role claims | 24h |
| `recommendation:{user_id}` | Career recommendations JSON | 6h |
| `roadmap:{user_id}` | Active roadmap data | 1h |
| `rate:{ip}:{endpoint}` | Request count | 1min |
| `mentor_list:page:{n}` | Paginated mentor list | 15min |
| `job_feed:{career}` | Job recommendations | 30min |

---

## Pinecone — Vector Indexes

| Index | Dimension | Metric | Content |
|---|---|---|---|
| `student-profiles` | 1536 | cosine | Student embedding (skills + interests + profile) |
| `career-knowledge` | 1536 | cosine | Career descriptions, requirements, growth info |
| `course-catalog` | 1536 | cosine | Course descriptions and learning outcomes |
| `mentor-profiles` | 1536 | cosine | Mentor expertise embeddings |
| `job-postings` | 1536 | cosine | Job and internship descriptions |
| `industry-knowledge` | 1536 | cosine | Reports, trend data, technology forecasts |
