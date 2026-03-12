# Vision Pilot MVP

Vision Pilot is a challenge-based AI career discovery and adaptive learning platform built as a Next.js MVP shell.

## What is included

- immersive landing page
- discovery dashboard with three entry flows
- domain cards with music and futuristic coding immersive states
- assessment UI with voice and portfolio placeholders
- AI output cards and radar reports
- roadmap, pricing, community, hiring, profile, admin, and auth screens
- mock API routes for domains, reports, roadmap, and assessment scoring
- Supabase schema draft and architecture documentation

## Tech direction

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- GSAP
- Recharts
- Howler.js
- Supabase-ready backend design
- OpenAI + FastAPI-ready AI layer

## Routes

- `/`
- `/dashboard`
- `/demo`
- `/pricing`
- `/reports`
- `/roadmap`
- `/community`
- `/hiring`
- `/profile`
- `/admin`
- `/sign-in`
- `/sign-up`

## API routes

- `GET /api/domains`
- `POST /api/assessment`
- `GET /api/report`
- `GET /api/roadmap`

## Notes

- Music immersive mode is wired for licensed performance video and audio assets. The current UI uses an asset slot pattern instead of embedding copyrighted media directly.
- The repository currently uses mock data so the product flow is demo-ready before Supabase, Cloudinary, payments, and AI services are connected.
- Architecture details live in `docs/vision-pilot-architecture.md`.
- Database starter schema lives in `supabase/migrations/0001_vision_pilot.sql`.
