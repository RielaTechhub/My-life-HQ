import { q } from "./db";
import { getUserSetting, uid } from "./auth";
import { addDays } from "./dates";

export type Task = {
  id: number;
  title: string;
  notes: string | null;
  pillar: string | null;
  goal_id: number | null;
  goal_title: string | null;
  parent_id: number | null;
  due_date: string | null;
  start_time: string | null;
  duration_min: number | null;
  next_action: string | null;
  priority: "major" | "secondary";
  status: "open" | "done" | "cancelled" | "archived";
  postpone_count: number;
};

export type Goal = {
  id: number;
  title: string;
  description: string | null;
  vision: string | null;
  pillar: string;
  horizon: string;
  target_date: string | null;
  status: string;
  open_tasks: number;
  done_tasks: number;
};

const TASK_COLS = `t.id, t.title, t.notes, t.pillar, t.goal_id, g.title AS goal_title, t.parent_id, t.due_date::text AS due_date,
  t.start_time, t.duration_min, t.next_action, t.priority, t.status, t.postpone_count`;

/** Tasks of the signed-in user. The user id is always the last parameter. */
export async function tasksWhere(where: string, params: unknown[], order = "t.due_date NULLS LAST, t.priority, t.start_time NULLS LAST, t.id") {
  const u = await uid();
  return q<Task>(
    `SELECT ${TASK_COLS} FROM tasks t LEFT JOIN goals g ON g.id = t.goal_id WHERE t.user_id = $${params.length + 1} AND (${where}) ORDER BY ${order}`,
    [...params, u],
  );
}

export function todaysTasks(day: string) {
  return tasksWhere("t.status = 'open' AND t.due_date = $1", [day], "CASE t.priority WHEN 'major' THEN 0 ELSE 1 END, t.start_time NULLS LAST, t.id");
}

export function missedTasks(day: string) {
  return tasksWhere("t.status = 'open' AND t.due_date < $1", [day], "t.due_date, t.id");
}

export function doneToday(day: string, tz: string) {
  return tasksWhere("t.status = 'done' AND (t.completed_at AT TIME ZONE $2)::date = $1", [day, tz], "t.completed_at DESC");
}

export async function getTask(id: number) {
  const rows = await tasksWhere("t.id = $1", [id]);
  return rows[0];
}

export async function goals(status = "active") {
  const u = await uid();
  return q<Goal>(
    `SELECT g.id, g.title, g.description, g.vision, g.pillar, g.horizon, g.target_date::text AS target_date, g.status,
       count(t.id) FILTER (WHERE t.status = 'open')::int AS open_tasks,
       count(t.id) FILTER (WHERE t.status = 'done')::int AS done_tasks
     FROM goals g LEFT JOIN tasks t ON t.goal_id = g.id
     WHERE g.status = $1 AND g.user_id = $2 GROUP BY g.id
     ORDER BY array_position(ARRAY['long-term','annual','quarterly','monthly','weekly','daily'], g.horizon), g.target_date NULLS LAST, g.id`,
    [status, u],
  );
}

export type Habit = { id: number; name: string; pillar: string | null; active: boolean; days: string[] };

export async function habits(from: string, includeInactive = false) {
  const u = await uid();
  return q<Habit>(
    `SELECT h.id, h.name, h.pillar, h.active,
       coalesce(array_agg(l.day::text ORDER BY l.day) FILTER (WHERE l.day IS NOT NULL), '{}') AS days
     FROM habits h LEFT JOIN habit_logs l ON l.habit_id = h.id AND l.day >= $1
     WHERE ($2 OR h.active) AND h.user_id = $3 GROUP BY h.id ORDER BY h.active DESC, h.id`,
    [from, includeInactive, u],
  );
}

export type Metrics = {
  followThrough: number | null;
  recovery: number | null;
  habitConsistency: number | null;
  pillarDone: Record<string, number>;
  done7: number;
  planned7: number;
};

/** The blueprint's "is it helping" measures, over the last 7 days (pillar balance over 30). */
export async function metrics(day: string): Promise<Metrics> {
  const from = addDays(day, -6);
  const u = await uid();
  const [ft] = await q<{ done: number; cancelled: number; missed: number }>(
    `SELECT
       count(*) FILTER (WHERE status = 'done' AND completed_at::date >= $1)::int AS done,
       count(*) FILTER (WHERE status = 'cancelled' AND id IN (SELECT task_id FROM task_reviews WHERE created_at::date >= $1))::int AS cancelled,
       count(*) FILTER (WHERE status = 'open' AND due_date >= $1 AND due_date < $2)::int AS missed
     FROM tasks WHERE user_id = $3`,
    [from, day, u],
  );
  const [rv] = await q<{ reviewed: number }>("SELECT count(DISTINCT r.task_id)::int AS reviewed FROM task_reviews r JOIN tasks t ON t.id = r.task_id WHERE r.created_at::date >= $1 AND t.user_id = $2", [from, u]);
  const [hb] = await q<{ logs: number; habits: number }>(
    `SELECT (SELECT count(*) FROM habit_logs l JOIN habits h ON h.id = l.habit_id WHERE h.active AND l.day >= $1 AND h.user_id = $2)::int AS logs,
            (SELECT count(*) FROM habits WHERE active AND user_id = $2)::int AS habits`,
    [from, u],
  );
  const pillarRows = await q<{ pillar: string; n: number }>(
    "SELECT coalesce(pillar,'none') AS pillar, count(*)::int AS n FROM tasks WHERE status = 'done' AND completed_at::date >= $1 AND user_id = $2 GROUP BY 1",
    [addDays(day, -29), u],
  );
  const planned = ft.done + ft.cancelled + ft.missed + rv.reviewed;
  return {
    followThrough: planned ? Math.round(((ft.done + ft.cancelled) / planned) * 100) : null,
    recovery: ft.missed + rv.reviewed ? Math.round((rv.reviewed / (ft.missed + rv.reviewed)) * 100) : null,
    habitConsistency: hb.habits ? Math.round((hb.logs / (hb.habits * 7)) * 100) : null,
    pillarDone: Object.fromEntries(pillarRows.map((r) => [r.pillar, r.n])),
    done7: ft.done,
    planned7: planned,
  };
}

export type Thought = {
  id: number;
  content: string;
  category: string;
  tags: string[];
  favourite: boolean;
  archived: boolean;
  created_at: string;
};

/** The owner's overall life vision: where they want to be. */
export async function lifeVision() {
  return getUserSetting<string>("life_vision", "");
}
