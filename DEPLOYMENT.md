# VisionPilot — Deployment Specification

## Environments

| Environment | Purpose | Branch |
|---|---|---|
| Development | Local development | `feature/*` / `develop` |
| Staging | QA + integration testing | `staging` |
| Production | Live users | `main` |

---

## Environment Variables

### `apps/web` (.env.local)
```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# API URLs
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8000/ai/v1

# Feature flags
NEXT_PUBLIC_ENABLE_AI_ASSISTANT=true
NEXT_PUBLIC_ENABLE_MOCK_DATA=true
```

### `apps/api` (application.properties)
```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/visionpilot
spring.datasource.username=
spring.datasource.password=

# MongoDB
spring.data.mongodb.uri=mongodb://localhost:27017/visionpilot

# Redis
spring.redis.host=localhost
spring.redis.port=6379

# Firebase Admin SDK
firebase.project-id=
firebase.service-account-path=

# JWT
jwt.secret=
jwt.expiration=86400000

# AI Service
ai.service.url=http://localhost:8000
```

### `apps/ai-service` (.env)
```env
# LLM Providers
OPENAI_API_KEY=
GOOGLE_GEMINI_API_KEY=

# Pinecone
PINECONE_API_KEY=
PINECONE_ENVIRONMENT=

# Database connections
POSTGRES_URL=postgresql://localhost:5432/visionpilot
MONGODB_URI=mongodb://localhost:27017/visionpilot
REDIS_URL=redis://localhost:6379

# Model config
DEFAULT_LLM_PROVIDER=gemini
EMBEDDING_MODEL=text-embedding-ada-002
```

---

## Docker Compose (Development)

```yaml
# infrastructure/docker/docker-compose.dev.yml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: visionpilot
      POSTGRES_USER: visionpilot
      POSTGRES_PASSWORD: devpassword
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  mongodb:
    image: mongo:7-jammy
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    command: redis-server --maxmemory 256mb --maxmemory-policy allkeys-lru

volumes:
  postgres_data:
  mongo_data:
```

---

## CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/ci.yml
on: [push, pull_request]

jobs:
  web-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: pnpm install
      - run: pnpm --filter @visionpilot/web lint
      - run: pnpm --filter @visionpilot/web typecheck
      - run: pnpm --filter @visionpilot/web build
```

---

## Production Checklist

- [ ] Environment variables set (not committed to git)
- [ ] Firebase project configured (auth domains, rules)
- [ ] PostgreSQL production database provisioned + migrated
- [ ] MongoDB Atlas cluster connected
- [ ] Redis cluster connected
- [ ] Pinecone indexes created
- [ ] LLM API keys configured
- [ ] HTTPS / TLS certificate configured
- [ ] CORS origins configured
- [ ] Rate limiting enabled
- [ ] Health check endpoints tested
- [ ] Logging aggregation configured
- [ ] Error monitoring (Sentry) configured
- [ ] CDN configured for static assets
- [ ] Backup schedule configured for databases
