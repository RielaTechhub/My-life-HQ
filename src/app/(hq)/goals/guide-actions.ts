"use server";

import { generateText } from "ai";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { q } from "@/lib/db";
import { uid } from "@/lib/auth";
import { addDays, today } from "@/lib/dates";
import { lookupVideos, searchVideos, youtubeEnabled, type Video } from "@/lib/youtube";

export type GuideStep = { title: string; detail: string; week: number; minutes: number; added?: boolean };

const num = (f: FormData, k: string) => {
  const n = Number(f.get(k));
  return Number.isInteger(n) && n > 0 ? n : null;
};
const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" ? v.trim().slice(0, 300) : "";
};

async function ownGoal(id: number) {
  const [g] = await q<{ id: number; title: string; description: string | null; vision: string | null; pillar: string; horizon: string; target_date: string | null }>(
    "SELECT id, title, description, vision, pillar, horizon, target_date::text FROM goals WHERE id = $1 AND user_id = $2",
    [id, await uid()],
  );
  return g ?? null;
}

/** Pulls the first JSON object out of a model reply and checks its shape. */
function parseGuide(text: string): { steps: GuideStep[]; queries: string[] } | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const raw = JSON.parse(text.slice(start, end + 1)) as { steps?: unknown[]; searches?: unknown[] };
    const steps = (raw.steps ?? [])
      .map((s) => s as Record<string, unknown>)
      .filter((s) => typeof s.title === "string" && s.title.trim())
      .slice(0, 12)
      .map((s, i) => ({
        title: String(s.title).trim().slice(0, 140),
        detail: typeof s.detail === "string" ? s.detail.trim().slice(0, 600) : "",
        week: Math.min(52, Math.max(1, Math.round(Number(s.week) || i + 1))),
        minutes: Math.min(240, Math.max(5, Math.round(Number(s.minutes) || 30))),
      }));
    const queries = (raw.searches ?? []).filter((x): x is string => typeof x === "string" && x.trim().length > 2).slice(0, 3).map((x) => x.trim().slice(0, 100));
    return steps.length >= 3 ? { steps, queries } : null;
  } catch {
    return null;
  }
}

export async function generateGuide(f: FormData) {
  const id = num(f, "goal_id");
  const goal = id ? await ownGoal(id) : null;
  if (!goal) redirect("/goals");
  const level = ["beginner", "some experience", "advanced"].includes(str(f, "level")) ? str(f, "level") : "beginner";
  const time = str(f, "time") || "about 2 hours a week";
  const details = [
    `Goal: ${goal.title}`,
    goal.vision && `Where they want to be: ${goal.vision}`,
    goal.description && `Why it matters: ${goal.description}`,
    `Life area: ${goal.pillar}. Horizon: ${goal.horizon}.${goal.target_date ? ` Target date: ${goal.target_date}.` : ""}`,
    `Their level: ${level}. Time they can give: ${time}.`,
  ].filter(Boolean).join("\n");

  let parsed: ReturnType<typeof parseGuide> = null;
  try {
    const { text } = await generateText({
      model: process.env.AI_MODEL || "openai/gpt-oss-120b",
      instructions:
        "You are a practical, encouraging coach. Turn a personal goal into a realistic step-by-step plan of 6 to 10 small, concrete steps, " +
        "ordered from first to last, each doable in one sitting. Spread them over weeks. Be specific and safe; for health, money or legal topics give general guidance and suggest a professional where it matters. " +
        "Also give 3 short YouTube search phrases that would find helpful, beginner-friendly how-to videos for this goal. " +
        'Reply with JSON only, no other text, in this shape: {"steps":[{"title":"...","detail":"one or two sentences on how","week":1,"minutes":30}],"searches":["...","...","..."]}',
      prompt: details,
    });
    parsed = parseGuide(text);
  } catch {
    parsed = null;
  }
  if (!parsed) redirect(`/goals/${goal.id}?notice=${encodeURIComponent("Your companion couldn't write the guide just now. Please try again.")}`);

  await q(
    `INSERT INTO goal_guides (goal_id, user_id, steps, queries, level) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5)
     ON CONFLICT (goal_id) DO UPDATE SET steps = EXCLUDED.steps, queries = EXCLUDED.queries, level = EXCLUDED.level, created_at = now()`,
    [goal.id, await uid(), JSON.stringify(parsed.steps), JSON.stringify(parsed.queries.length ? parsed.queries : [goal.title]), level],
  );
  revalidatePath(`/goals/${goal.id}`);
  redirect(`/goals/${goal.id}#guide`);
}

/** Adds one guide step to the planner as a task linked to the goal. */
export async function addStepToPlanner(f: FormData) {
  const id = num(f, "goal_id");
  const index = Number(f.get("index"));
  const goal = id ? await ownGoal(id) : null;
  if (!goal || !Number.isInteger(index) || index < 0) return;
  const me = await uid();
  const [guide] = await q<{ steps: GuideStep[] }>("SELECT steps FROM goal_guides WHERE goal_id = $1 AND user_id = $2", [goal.id, me]);
  const step = guide?.steps[index];
  if (!step || step.added) return;
  const due = addDays(await today(), (step.week - 1) * 7);
  await q(
    "INSERT INTO tasks (title, notes, pillar, goal_id, due_date, duration_min, priority, user_id) VALUES ($1, $2, $3, $4, $5, $6, 'secondary', $7)",
    [step.title, step.detail || null, goal.pillar, goal.id, due, step.minutes, me],
  );
  guide.steps[index] = { ...step, added: true };
  await q("UPDATE goal_guides SET steps = $3::jsonb WHERE goal_id = $1 AND user_id = $2", [goal.id, me, JSON.stringify(guide.steps)]);
  revalidatePath("/", "layout");
}

/** Adds every step that isn't in the planner yet. */
export async function addAllSteps(f: FormData) {
  const id = num(f, "goal_id");
  const goal = id ? await ownGoal(id) : null;
  if (!goal) return;
  const me = await uid();
  const [guide] = await q<{ steps: GuideStep[] }>("SELECT steps FROM goal_guides WHERE goal_id = $1 AND user_id = $2", [goal.id, me]);
  if (!guide) return;
  const day = await today();
  for (const [i, step] of guide.steps.entries()) {
    if (step.added) continue;
    await q(
      "INSERT INTO tasks (title, notes, pillar, goal_id, due_date, duration_min, priority, user_id) VALUES ($1, $2, $3, $4, $5, $6, 'secondary', $7)",
      [step.title, step.detail || null, goal.pillar, goal.id, addDays(day, (step.week - 1) * 7), step.minutes, me],
    );
    guide.steps[i] = { ...step, added: true };
  }
  await q("UPDATE goal_guides SET steps = $3::jsonb WHERE goal_id = $1 AND user_id = $2", [goal.id, me, JSON.stringify(guide.steps)]);
  revalidatePath("/", "layout");
  redirect(`/goals/${goal.id}?notice=${encodeURIComponent("All steps are in your planner.")}#guide`);
}

/* ---------------- YouTube watchlist ---------------- */

async function candidates(goalId: number, me: number): Promise<Video[]> {
  const [guide] = await q<{ queries: string[] }>("SELECT queries FROM goal_guides WHERE goal_id = $1 AND user_id = $2", [goalId, me]);
  const goal = await ownGoal(goalId);
  const queries = guide?.queries?.length ? guide.queries : goal ? [`how to ${goal.title}`] : [];
  const seen = new Set<string>();
  const out: Video[] = [];
  for (const query of queries) {
    for (const v of await searchVideos(query)) if (!seen.has(v.id)) { seen.add(v.id); out.push(v); }
  }
  // Mix the searches so the list isn't all from one phrase.
  return out;
}

async function fill(goalId: number, me: number, want: number) {
  const have = await q<{ video_id: string; hidden: boolean }>("SELECT video_id, hidden FROM goal_videos WHERE goal_id = $1 AND user_id = $2", [goalId, me]);
  const visible = have.filter((h) => !h.hidden).length;
  if (visible >= want) return;
  const known = new Set(have.map((h) => h.video_id));
  const fresh = (await candidates(goalId, me)).filter((v) => !known.has(v.id)).slice(0, want - visible);
  for (const v of fresh) {
    await q(
      "INSERT INTO goal_videos (goal_id, user_id, video_id, title, channel, thumb) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING",
      [goalId, me, v.id, v.title, v.channel, v.thumb],
    );
  }
}

const watchErr = (goalId: number, e: unknown) =>
  redirect(`/goals/${goalId}?notice=${encodeURIComponent(e instanceof Error && e.message === "quota" ? "YouTube's daily search limit was reached. Please try again tomorrow." : "Videos couldn't be loaded just now. Please try again.")}#watchlist`);

export async function findVideos(f: FormData) {
  const id = num(f, "goal_id");
  const goal = id ? await ownGoal(id) : null;
  if (!goal || !youtubeEnabled()) return;
  try { await fill(goal.id, await uid(), 4); } catch (e) { watchErr(goal.id, e); }
  revalidatePath(`/goals/${goal.id}`);
}

export async function swapVideo(f: FormData) {
  const id = num(f, "goal_id");
  const video = str(f, "video_id");
  const goal = id ? await ownGoal(id) : null;
  if (!goal || !/^[\w-]{11}$/.test(video)) return;
  const me = await uid();
  await q("UPDATE goal_videos SET hidden = true WHERE goal_id = $1 AND user_id = $2 AND video_id = $3", [goal.id, me, video]);
  try { await fill(goal.id, me, 4); } catch (e) { watchErr(goal.id, e); }
  revalidatePath(`/goals/${goal.id}`);
}

export async function toggleWatched(f: FormData) {
  const id = num(f, "goal_id");
  const video = str(f, "video_id");
  if (!id || !/^[\w-]{11}$/.test(video)) return;
  await q("UPDATE goal_videos SET watched = NOT watched WHERE goal_id = $1 AND user_id = $2 AND video_id = $3", [id, await uid(), video]);
  revalidatePath(`/goals/${id}`);
}

/** Keeps saved video details no older than 30 days, as YouTube's policies require. */
export async function refreshStaleVideos(goalId: number) {
  const me = await uid();
  const stale = await q<{ video_id: string }>(
    "SELECT video_id FROM goal_videos WHERE goal_id = $1 AND user_id = $2 AND fetched_at < now() - interval '30 days'",
    [goalId, me],
  );
  if (stale.length === 0) return;
  if (!youtubeEnabled()) {
    await q("DELETE FROM goal_videos WHERE goal_id = $1 AND user_id = $2 AND fetched_at < now() - interval '30 days'", [goalId, me]);
    return;
  }
  try {
    const found = await lookupVideos(stale.map((s) => s.video_id));
    const ids = new Set(found.map((v) => v.id));
    for (const v of found) {
      await q("UPDATE goal_videos SET title = $4, channel = $5, thumb = $6, fetched_at = now() WHERE goal_id = $1 AND user_id = $2 AND video_id = $3", [goalId, me, v.id, v.title, v.channel, v.thumb]);
    }
    for (const s of stale) if (!ids.has(s.video_id)) await q("DELETE FROM goal_videos WHERE goal_id = $1 AND user_id = $2 AND video_id = $3", [goalId, me, s.video_id]);
  } catch {
    // Try again next visit.
  }
}
