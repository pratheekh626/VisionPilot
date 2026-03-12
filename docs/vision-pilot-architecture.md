# Vision Pilot Architecture

## Product shape

Vision Pilot is structured as a challenge-first AI career discovery platform with four major surfaces:

1. Landing and conversion
2. Discovery dashboard and assessments
3. AI reports and adaptive roadmap
4. Community, hiring, premium, and admin operations

## Frontend architecture

- Framework: Next.js App Router with TypeScript
- Styling: Tailwind CSS with shadcn-style reusable primitives
- Motion: Framer Motion for section and card transitions, GSAP for hero animation
- Charts: Recharts for talent radar and report graphics
- Audio: Howler.js for immersive domain sound controls

### Main routes

- `/`: Landing page
- `/dashboard`: Authenticated discovery flow
- `/demo`: Demo walkthrough
- `/pricing`: Pricing and premium conversion
- `/reports`: AI output and analytics
- `/roadmap`: Adaptive roadmap view
- `/community`: Vision Hub
- `/hiring`: Vision Hiring
- `/profile`: User profile
- `/admin`: Admin overview
- `/sign-in`, `/sign-up`: Auth entry points

### Frontend component structure

- `components/chrome.tsx`
  - top navigation
  - theme toggle
  - footer and feedback area
- `components/hero-scene.tsx`
  - animated hero preview
  - mascot cards
  - landing page platform preview
- `components/discovery-flow.tsx`
  - path chooser
  - domain cards
  - immersive domain mode
  - assessment UI
  - AI result cards
- `components/skill-radar-chart.tsx`
  - radar chart for report and explore flow

## Backend architecture

### Core platform stack

- Supabase Auth
  - email and Google login
  - session persistence
  - protected routes
- Supabase Postgres
  - main relational store
  - assessment, roadmap, report, community, premium, hiring, analytics
- Supabase Storage
  - profile images
  - portfolio uploads
  - resume files
  - voice answers
  - challenge assets
- Supabase Realtime
  - chat
  - notifications
  - mentor updates
- Supabase Edge Functions
  - webhook validation
  - protected business logic
  - AI job triggers
  - payment event handling
- pgvector
  - domain similarity
  - portfolio matching
  - report memory
  - career recommendation retrieval

### AI layer

- OpenAI API
  - question generation
  - answer interpretation
  - skill level classification
  - learning style detection
  - report writing
  - roadmap drafting
- FastAPI microservice
  - scoring orchestration
  - voice-analysis workflow
  - upload-analysis workflow
  - market-signal fusion
  - recommendation ranking
- Whisper + FFmpeg
  - voice transcript generation
  - cleanup, trimming, normalization
- Background jobs
  - report regeneration
  - embeddings
  - roadmap refresh
  - premium and hiring recalculation

## Assessment engine logic

### Path 1: Choose Your Path

1. user selects familiarity level
2. user selects domain and subdomain
3. engine assembles question bundle:
   - static interest checks
   - behavior questions
   - scenario questions
   - technical questions if experienced
   - optional voice response
4. scoring model outputs:
   - accuracy
   - speed
   - creativity
   - confidence
   - consistency
5. final output:
   - skill level
   - learning style
   - domain compatibility score
   - subdomain suitability
   - roadmap draft

### Path 2: Explore Interests

1. user selects 3 to 5 domains
2. engine serves one micro challenge per domain
3. AI compares performance across domains
4. talent radar is generated
5. career intersections are suggested
6. user selects final direction
7. roadmap is generated

### Path 3: Help Me Discover

1. personality discovery quiz
2. short cognitive and creative tasks
3. behavior patterns captured
4. brain type classification produced
5. recommended domains and future simulations shown
6. user chooses one direction for roadmap generation

## Roadmap engine logic

Inputs:

- assessment attempts
- user familiarity level
- uploaded portfolio and resume evidence
- completion history
- retest history
- mentor feedback
- market demand signals

Outputs:

- current level
- current position
- skill gaps
- focus areas
- topic order
- project suggestions
- weekly goals
- monthly goals
- tests after topic completion
- progress status
- dimmed topics when proficiency already exists
- mentor and community suggestions
- hiring readiness

### Adaptation rules

- if user passes a topic test, mark it complete and unlock the next cluster
- if user demonstrates prior proficiency from upload analysis, dim but do not hide the topic
- if engagement drops, shorten weekly scope and increase guided tasks
- if mentor feedback flags a weakness, reopen the relevant topic group
- if market trend changes significantly, reorder elective modules

## Immersive domain module

Each domain owns:

- a visual scene preset
- optional video asset slot
- optional audio asset slot
- mascot guide identity
- motivational quote
- subdomain collection

### Music-specific media handling

- Music mode should support a licensed performance or music-video style clip
- In production, keep media URLs in Cloudinary or Supabase Storage metadata
- Store flags for:
  - `is_music_mode`
  - `requires_license_review`
  - `autoplay_enabled`
  - `default_volume`

## Community module

### MVP

- channels
- forum-style posts
- comments
- level badges
- verified mentor tags

### Later

- realtime chat rooms
- project-match channels
- mentorship booking
- moderation queue
- contest rooms

## Hiring module

### Eligibility

- domain milestone reached
- advanced test passed
- resume uploaded
- portfolio proof submitted

### Recruiter view

- skill profile
- verified test results
- domain and subdomain tags
- roadmap completion summary
- readiness score

## Admin panel requirements

- user moderation
- content moderation
- mentor verification
- payment override tools
- roadmap template management
- challenge library management
- analytics review
- hiring eligibility override

## MVP delivery plan

### MVP

- landing page
- auth entry pages
- dashboard with three entry paths
- immersive domain mode
- domain assessment shell
- AI output pages
- roadmap page
- reports page
- pricing page

### Phase 2

- voice upload and transcript flow
- portfolio upload analysis
- adaptive roadmap persistence
- community basics
- mentor suggestions

### Phase 3

- Vision Hiring workflows
- advanced community
- AI mentor chat
- contests
- recruiter portal

