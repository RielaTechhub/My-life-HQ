# My Life HQ

A private personal growth and life management app: Phase 1 (personal MVP) of the My Life HQ blueprint.

## What's in it

- **Private sign-in**: one owner, password only, no public registration.
- **Today dashboard**: daily briefing, morning commitment, up to three major priorities, quick capture, habits, focus timer with the five-minute start rule, follow-through / recovery / habit consistency stats and pillar balance.
- **Planner**: tasks with next action, due date, start time, realistic duration, pillar and goal; smaller steps; complete, reschedule, cancel, archive, delete.
- **Goals**: long-term to daily horizons, organised by the six pillars, with progress.
- **Habits**: 14-day grid, pause and resume.
- **Review**: no silent rollover. Missed tasks need a short review (obstacle, avoidable?) and then reschedule, break down, cancel or excuse (illness, rest, emergencies). Evening review and weekly stats.
- **Thought organiser**: capture first, organise later; categories, tags, search, favourites, archive, turn into a task.
- **AI companion**: Companion, Instructor, Examiner and Accountability modes via Vercel AI Gateway. It only sees the data areas you allow in Settings.
- **Export**: download all your data as JSON.

## Stack

Next.js (App Router) on Vercel, Neon Postgres, AI SDK with Vercel AI Gateway.

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string |
| `SESSION_SECRET` | Random string used to sign the sign-in cookie |
| `OWNER_PASSWORD` | Initial password (you can change it in Settings) |
| `AI_MODEL` | Optional. AI Gateway model id, default `openai/gpt-oss-120b` (free tier). Set e.g. `anthropic/claude-sonnet-5.5` once AI Gateway has credit |

The database schema is in `db/schema.sql`.

## Local development

```bash
npm install
npm run dev
```

## Hosting

Deployed on Vercel (project `my-life-hq-app`), linked to this repository: every push to `main` goes live automatically.
