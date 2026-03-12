create extension if not exists "pgcrypto";
create extension if not exists "vector";

create type public.entry_path as enum ('choose', 'explore', 'confused');
create type public.familiarity_level as enum ('beginner', 'familiar', 'experienced');
create type public.skill_level as enum ('beginner', 'intermediate', 'advanced');
create type public.subscription_plan as enum ('basic', 'pro', 'elite');
create type public.subscription_status as enum ('inactive', 'active', 'past_due', 'cancelled');
create type public.hiring_status as enum ('locked', 'eligible', 'shortlisted', 'hired');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  bio text,
  current_city text,
  education_level text,
  headline text,
  preferred_learning_style text,
  current_plan public.subscription_plan not null default 'basic',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.domains (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  market_demand integer not null default 0,
  difficulty integer not null default 1,
  media_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.subdomains (
  id uuid primary key default gen_random_uuid(),
  domain_id uuid not null references public.domains(id) on delete cascade,
  slug text not null,
  name text not null,
  description text,
  order_index integer not null default 0,
  unique (domain_id, slug)
);

create table public.user_domain_choices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_path public.entry_path not null,
  domain_id uuid references public.domains(id) on delete set null,
  subdomain_id uuid references public.subdomains(id) on delete set null,
  familiarity public.familiarity_level,
  confidence_score numeric(5,2),
  created_at timestamptz not null default now()
);

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  domain_id uuid references public.domains(id) on delete set null,
  subdomain_id uuid references public.subdomains(id) on delete set null,
  title text not null,
  mode public.entry_path not null,
  is_active boolean not null default true,
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.assessment_questions (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  question_type text not null,
  prompt text not null,
  difficulty integer not null default 1,
  order_index integer not null default 0,
  metadata jsonb not null default '{}'::jsonb
);

create table public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  accuracy_score numeric(5,2),
  speed_score numeric(5,2),
  creativity_score numeric(5,2),
  confidence_score numeric(5,2),
  consistency_score numeric(5,2),
  overall_score numeric(5,2),
  skill_level public.skill_level,
  learning_style text,
  summary jsonb not null default '{}'::jsonb
);

create table public.user_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.assessment_attempts(id) on delete cascade,
  question_id uuid not null references public.assessment_questions(id) on delete cascade,
  answer_text text,
  answer_numeric numeric(6,2),
  answer_json jsonb,
  created_at timestamptz not null default now()
);

create table public.voice_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.assessment_attempts(id) on delete cascade,
  storage_path text not null,
  transcript text,
  transcript_confidence numeric(5,2),
  noise_reduction_status text,
  analysis jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.portfolio_uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  file_type text not null,
  storage_path text not null,
  source_url text,
  ai_summary jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.ai_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id uuid references public.assessment_attempts(id) on delete set null,
  report_type text not null,
  skill_profile jsonb not null default '{}'::jsonb,
  compatibility_scores jsonb not null default '{}'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  market_insights jsonb not null default '{}'::jsonb,
  embedding vector(1536),
  created_at timestamptz not null default now()
);

create table public.career_recommendations (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.ai_reports(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  title text not null,
  description text,
  confidence_score numeric(5,2),
  created_at timestamptz not null default now()
);

create table public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  report_id uuid references public.ai_reports(id) on delete set null,
  domain_id uuid references public.domains(id) on delete set null,
  subdomain_id uuid references public.subdomains(id) on delete set null,
  current_level public.skill_level,
  current_position text,
  skill_gap text,
  focus_areas jsonb not null default '[]'::jsonb,
  market_snapshot jsonb not null default '{}'::jsonb,
  hiring_readiness numeric(5,2),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roadmap_topics (
  id uuid primary key default gen_random_uuid(),
  roadmap_id uuid not null references public.roadmaps(id) on delete cascade,
  title text not null,
  description text,
  order_index integer not null default 0,
  project_brief text,
  milestone_test jsonb not null default '{}'::jsonb,
  is_dimmed boolean not null default false
);

create table public.roadmap_progress (
  id uuid primary key default gen_random_uuid(),
  roadmap_topic_id uuid not null references public.roadmap_topics(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'not_started',
  progress_percent integer not null default 0,
  mentor_feedback text,
  retest_score numeric(5,2),
  updated_at timestamptz not null default now(),
  unique (roadmap_topic_id, user_id)
);

create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  channel text not null,
  title text not null,
  body text not null,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.community_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table public.mentors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  verified boolean not null default false,
  badge_label text,
  bio text,
  created_at timestamptz not null default now()
);

create table public.user_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_label text not null,
  domain_id uuid references public.domains(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.hiring_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  resume_path text,
  readiness_score numeric(5,2),
  status public.hiring_status not null default 'locked',
  metadata jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.hiring_tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  domain_id uuid references public.domains(id) on delete set null,
  result jsonb not null default '{}'::jsonb,
  passed boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plan public.subscription_plan not null default 'basic',
  status public.subscription_status not null default 'inactive',
  provider text not null default 'razorpay',
  provider_customer_id text,
  provider_subscription_id text,
  renews_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid references public.subscriptions(id) on delete set null,
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  provider_payment_id text,
  amount integer not null,
  currency text not null default 'INR',
  status text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  metadata jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  event_name text not null,
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_domain_choices enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.user_answers enable row level security;
alter table public.voice_answers enable row level security;
alter table public.portfolio_uploads enable row level security;
alter table public.ai_reports enable row level security;
alter table public.roadmaps enable row level security;
alter table public.roadmap_progress enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
alter table public.hiring_profiles enable row level security;
alter table public.hiring_tests enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.notifications enable row level security;

create policy "profiles_select_own" on public.profiles
for select using (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
for update using (auth.uid() = id);

create policy "domain_choices_own" on public.user_domain_choices
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "assessment_attempts_own" on public.assessment_attempts
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "portfolio_uploads_own" on public.portfolio_uploads
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "ai_reports_own" on public.ai_reports
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "roadmaps_own" on public.roadmaps
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "roadmap_progress_own" on public.roadmap_progress
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "community_posts_public_read" on public.community_posts
for select using (true);

create policy "community_posts_own_write" on public.community_posts
for insert with check (auth.uid() = user_id);

create policy "community_comments_public_read" on public.community_comments
for select using (true);

create policy "community_comments_own_write" on public.community_comments
for insert with check (auth.uid() = user_id);

create policy "hiring_profiles_own" on public.hiring_profiles
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "subscriptions_own" on public.subscriptions
for select using (auth.uid() = user_id);

create policy "payments_own" on public.payments
for select using (auth.uid() = user_id);

create policy "notifications_own" on public.notifications
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
