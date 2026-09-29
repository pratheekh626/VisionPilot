# VisionPilot — UI Specification

## Design Philosophy

VisionPilot should feel like a premium AI product — not a college project.

Visual qualities:
- **Sophisticated** — refined, thoughtful, intentional
- **Clean** — generous whitespace, clear hierarchy
- **Modern** — contemporary typography, subtle depth
- **Intelligent** — data is central, visualized beautifully
- **Trustworthy** — consistent, predictable, stable
- **Slightly futuristic** — without being gimmicky

Do NOT use: Bootstrap defaults, generic shadows, neon glows, excessive animations, heavy gradients, dark-only UI.

---

## Design Tokens

### Color System

```css
/* Primary — Indigo */
--color-primary-50:  #eef2ff;
--color-primary-100: #e0e7ff;
--color-primary-200: #c7d2fe;
--color-primary-300: #a5b4fc;
--color-primary-400: #818cf8;
--color-primary-500: #6366f1;
--color-primary-600: #4f46e5;  /* Main primary */
--color-primary-700: #4338ca;
--color-primary-800: #3730a3;
--color-primary-900: #312e81;
--color-primary-950: #1e1b4b;

/* Accent — Cyan */
--color-accent-400: #22d3ee;
--color-accent-500: #06b6d4;   /* Main accent */
--color-accent-600: #0891b2;

/* Surface */
--color-surface-dark:  #0f0f1a;
--color-surface-card:  #1a1a2e;
--color-surface-light: #f8f9ff;

/* Text */
--color-text-primary:   #e2e8f0;
--color-text-secondary: #94a3b8;
--color-text-dark:      #1e293b;

/* Status */
--color-success: #10b981;
--color-warning: #f59e0b;
--color-error:   #ef4444;
--color-info:    #3b82f6;

/* Chart palette (accessible, 6 colors) */
--color-chart-1: #6366f1;
--color-chart-2: #06b6d4;
--color-chart-3: #10b981;
--color-chart-4: #f59e0b;
--color-chart-5: #ef4444;
--color-chart-6: #8b5cf6;
```

### Typography
```css
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Scale */
--text-xs:   0.75rem  / 1rem;
--text-sm:   0.875rem / 1.25rem;
--text-base: 1rem     / 1.5rem;
--text-lg:   1.125rem / 1.75rem;
--text-xl:   1.25rem  / 1.75rem;
--text-2xl:  1.5rem   / 2rem;
--text-3xl:  1.875rem / 2.25rem;
--text-4xl:  2.25rem  / 2.5rem;
--text-5xl:  3rem     / 1;
--text-6xl:  3.75rem  / 1;
--text-7xl:  4.5rem   / 1;
```

### Spacing
Tailwind default 4px base grid. Key spacings: 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.

### Border Radius
```css
--radius-sm:   4px;
--radius-md:   8px;
--radius-lg:   12px;
--radius-xl:   16px;
--radius-2xl:  24px;
--radius-full: 9999px;
```

### Shadows
```css
--shadow-sm:         0 1px 2px rgba(0,0,0,0.05);
--shadow-md:         0 4px 6px rgba(0,0,0,0.07);
--shadow-lg:         0 10px 15px rgba(0,0,0,0.10);
--shadow-xl:         0 20px 25px rgba(0,0,0,0.10);
--shadow-glow-indigo: 0 0 40px rgba(79,70,229,0.15);
--shadow-glow-cyan:  0 0 40px rgba(6,182,212,0.15);
```

### Transitions
```css
--transition-fast:   150ms ease-out;
--transition-normal: 250ms ease-out;
--transition-slow:   400ms ease-out;
```

---

## Component Catalog

### Primitives
- `Button` — variant: primary | secondary | ghost | danger | outline; size: sm | md | lg; state: loading | disabled
- `Input` — type: text | email | password | search; state: default | focus | error | disabled
- `Select` — single/multi; searchable
- `Textarea` — auto-resize option
- `Checkbox`, `Radio`, `Switch`
- `Avatar` — size: xs | sm | md | lg | xl; with status dot
- `Badge` — variant: default | success | warning | error | outline; size: sm | md
- `Tooltip` — top | bottom | left | right

### Data Display
- `Card` — base container; `MetricCard` — icon + value + delta + trend; `FeatureCard` — icon + title + description
- `Progress` — variant: bar | ring; with label option
- `RoadmapNode` — status: not_started | in_progress | completed; with skill tags
- `SkillBadge` — proficiency: 0-100; verified indicator
- `AICard` — match score + XAI bar chart breakdown
- `MentorCard` — avatar + title + rating + expertise tags + CTA
- `CourseCard` — thumbnail + title + provider + rating + CTA
- `JobCard` — company + role + location + salary + tags

### Charts (Recharts)
- `AreaChart` — progress over time
- `RadarChart` — skill comparison / personality
- `BarChart` — score comparisons
- `ProgressRing` — circular progress with percentage

### Navigation
- `Sidebar` — collapsible; sections with badges; active state
- `Topbar` — search | notifications | user avatar
- `Breadcrumb`
- `Tabs`
- `CommandPalette` — ⌘K; navigation + AI query

### Feedback
- `Modal` — base; confirm; sheet (mobile)
- `Toast` — success | warning | error | info
- `EmptyState` — icon + title + description + CTA
- `LoadingState` — skeleton variants per component type
- `ErrorState` — with retry action

### AI-Specific
- `XAIBreakdown` — score bars for each XAI dimension
- `AIAssistantBubble` — floating AI chat trigger
- `ChatMessage` — user | assistant variants with typing indicator
- `CareerMatchCard` — career title + match% + top matching factors
- `SkillGapItem` — skill name + current level + required level + gap bar

---

## Page Layouts

### Marketing Layout
- Fixed navbar (transparent → solid on scroll)
- Full-width sections with alternating backgrounds
- Footer with links, social, legal

### App Layout
- Collapsible sidebar (260px expanded, 64px collapsed)
- Fixed topbar (64px height)
- Main content area with scroll
- AI assistant bubble (bottom-right, sticky)

---

## Responsive Breakpoints
```
sm:  640px   — mobile landscape
md:  768px   — tablet
lg:  1024px  — laptop
xl:  1280px  — desktop
2xl: 1536px  — large desktop
```

Mobile-first approach. Sidebar collapses to sheet on < lg.
