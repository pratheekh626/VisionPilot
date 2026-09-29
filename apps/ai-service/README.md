# VisionPilot — FastAPI AI Service

## Overview

AI/ML orchestration service built with FastAPI.

## Tech Stack

- Python 3.11+
- FastAPI
- scikit-learn, XGBoost
- LangChain (RAG pipeline)
- OpenAI / Google Gemini SDK
- Pinecone SDK
- Motor (async MongoDB)
- Redis (aioredis)

## Status

**Phase 0 Stub** — This service will be fully implemented in Phase 4+.

## Setup (when implemented)

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Port

Default: `8000`
