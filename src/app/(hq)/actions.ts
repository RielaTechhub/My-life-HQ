"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { q } from "@/lib/db";
import { currentUser, setUserSetting, uid } from "@/lib/auth";
import { today } from "@/lib/dates";
import { hashPassword, checkUserPassword } from "@/lib/password";

const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim() : null;
};
const num = (f: FormData, k: string) => {
  const v = str(f, k);
  return v && !Number.isNaN(Number(v)) ? Number(v) : null;
};

function refresh() {
  revalidatePath("/", "layout");
}

function back(f: FormData, fallback = "/") {
  const to = str(f, "back") ?? fallback;
  return to.startsWith("/") ? to : fallback;
}

const MAX_MAJOR = 3;

async function majorCount(day: string, exceptId?: number) {
  const rows = await q<{ n: number }>(
    "SELECT count(*)::int AS n FROM tasks WHERE priority = 'major' AND status = 'open' AND due_date = $1 AND ($2::int IS NULL OR id <> $2) AND user_id = $3",
    [day, exceptId ?? null, await uid()],
  );
  return rows[0].n;
}

/* ---------- Tasks ---------- */

export async function createTask(f: FormData) {
  const title = str(f, "title");
  if (!title) return;
  const due = str(f, "due_date");
  let priority = str(f, "priority") === "major" ? "major" : "secondary";
  let note = "";
  if (priority === "major" && due && (await majorCount(due)) >= MAX_MAJOR) {
    priority = "secondary";
    note = "?notice=" + encodeURIComponent("That day already has three major priorities, so this was added as a secondary task.");
  }
  await q(
    `INSERT INTO tasks (title, notes, pillar, goal_id, due_date, start_time, duration_min, next_action, priority, parent_id, user_id)
     VALUES ($1,$2,$3,(SELECT id FROM goals WHERE id = $4 AND user_id = $11),$5,$6,$7,$8,$9,(SELECT id FROM tasks WHERE id = $10 AND user_id = $11),$11)`,
    [title, str(f, "notes"), str(f, "pillar"), num(f, "goal_id"), due, str(f, "start_time"), num(f, "duration_min"), str(f, "next_action"), priority, num(f, "parent_id"), await uid()],
  );
  refresh();
  redirect(back(f) + note);
}

export async function updateTask(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  const due = str(f, "due_date");
  let priority = str(f, "priority") === "major" ? "major" : "secondary";
  let note = "";
  if (priority === "major" && due && (await majorCount(due, id)) >= MAX_MAJOR) {
    priority = "secondary";
    note = "?notice=" + encodeURIComponent("That day already has three major priorities, so this stayed secondary.");
  }
  await q(
    `UPDATE tasks SET title = coalesce($2, title), notes = $3, pillar = $4, goal_id = (SELECT id FROM goals WHERE id = $5 AND user_id = $11), due_date = $6, start_time = $7,
       duration_min = $8, next_action = $9, priority = $10 WHERE id = $1 AND user_id = $11`,
    [id, str(f, "title"), str(f, "notes"), str(f, "pillar"), num(f, "goal_id"), due, str(f, "start_time"), num(f, "duration_min"), str(f, "next_action"), priority, await uid()],
  );
  refresh();
  redirect(back(f, "/planner") + note);
}

export async function setTaskStatus(f: FormData) {
  const id = num(f, "id");
  const status = str(f, "status");
  if (!id || !status || !["open", "done", "cancelled", "archived"].includes(status)) return;
  await q(
    "UPDATE tasks SET status = $2, completed_at = CASE WHEN $2 = 'done' THEN now() ELSE NULL END WHERE id = $1 AND user_id = $3",
    [id, status, await uid()],
  );
  refresh();
}

export async function deleteTask(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("DELETE FROM tasks WHERE id = $1 AND user_id = $2", [id, await uid()]);
  refresh();
  redirect(back(f, "/planner"));
}

/** The "no silent rollover" review for a missed task. */
export async function reviewMissedTask(f: FormData) {
  const id = num(f, "id");
  const outcome = str(f, "outcome");
  const obstacle = str(f, "obstacle") ?? "";
  const avoidable = f.get("avoidable") === "on";
  if (!id || !outcome) return;
  if (!["rescheduled", "broken_down", "cancelled", "excused"].includes(outcome)) return;
  if (outcome !== "excused" && obstacle.length < 3) {
    redirect("/review?notice=" + encodeURIComponent("Please write a short note on what got in the way before moving the task."));
  }
  const u = await uid();
  const [own] = await q("SELECT id FROM tasks WHERE id = $1 AND user_id = $2", [id, u]);
  if (!own) return;
  const newDue = str(f, "new_due") ?? (await today());
  await q(
    "INSERT INTO task_reviews (task_id, obstacle, avoidable, outcome, new_due) VALUES ($1,$2,$3,$4,$5)",
    [id, obstacle || "Rest, illness or an unavoidable responsibility", avoidable, outcome, outcome === "cancelled" ? null : newDue],
  );
  if (outcome === "cancelled") {
    await q("UPDATE tasks SET status = 'cancelled' WHERE id = $1", [id]);
  } else if (outcome === "broken_down") {
    const steps = (str(f, "steps") ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
    const [parent] = await q<{ pillar: string | null; goal_id: number | null }>("SELECT pillar, goal_id FROM tasks WHERE id = $1", [id]);
    for (const [i, step] of steps.entries()) {
      await q(
        "INSERT INTO tasks (title, pillar, goal_id, parent_id, due_date, duration_min, priority, user_id) VALUES ($1,$2,$3,$4,$5,$6,'secondary',$7)",
        [step, parent?.pillar ?? null, parent?.goal_id ?? null, id, i === 0 ? newDue : null, 25, u],
      );
    }
    await q(
      "UPDATE tasks SET due_date = NULL, next_action = $2, postpone_count = postpone_count + 1 WHERE id = $1",
      [id, steps[0] ?? null],
    );
  } else {
    await q(
      `UPDATE tasks SET due_date = $2, next_action = coalesce($3, next_action),
         postpone_count = postpone_count + CASE WHEN $4 THEN 0 ELSE 1 END WHERE id = $1`,
      [id, newDue, str(f, "next_action"), outcome === "excused"],
    );
  }
  refresh();
  redirect("/review");
}

/* ---------- Goals ---------- */

export async function createGoal(f: FormData) {
  const title = str(f, "title");
  const pillar = str(f, "pillar");
  if (!title || !pillar) return;
  await q(
    "INSERT INTO goals (title, description, pillar, horizon, target_date, vision, user_id) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [title, str(f, "description"), pillar, str(f, "horizon") ?? "monthly", str(f, "target_date"), str(f, "vision"), await uid()],
  );
  refresh();
}

export async function updateGoal(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q(
    "UPDATE goals SET title = coalesce($2,title), description = $3, pillar = coalesce($4,pillar), horizon = coalesce($5,horizon), target_date = $6, vision = $7 WHERE id = $1 AND user_id = $8",
    [id, str(f, "title"), str(f, "description"), str(f, "pillar"), str(f, "horizon"), str(f, "target_date"), str(f, "vision"), await uid()],
  );
  refresh();
  redirect("/goals");
}

export async function setGoalStatus(f: FormData) {
  const id = num(f, "id");
  const status = str(f, "status");
  if (!id || !status || !["active", "done", "archived"].includes(status)) return;
  await q("UPDATE goals SET status = $2 WHERE id = $1 AND user_id = $3", [id, status, await uid()]);
  refresh();
}

export async function deleteGoal(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("DELETE FROM goals WHERE id = $1 AND user_id = $2", [id, await uid()]);
  refresh();
}

/* ---------- Habits ---------- */

export async function createHabit(f: FormData) {
  const name = str(f, "name");
  if (!name) return;
  await q("INSERT INTO habits (name, pillar, user_id) VALUES ($1,$2,$3)", [name, str(f, "pillar"), await uid()]);
  refresh();
}

export async function toggleHabit(f: FormData) {
  const id = num(f, "id");
  const day = str(f, "day") ?? (await today());
  if (!id) return;
  const [own] = await q("SELECT id FROM habits WHERE id = $1 AND user_id = $2", [id, await uid()]);
  if (!own) return;
  const removed = await q("DELETE FROM habit_logs WHERE habit_id = $1 AND day = $2 RETURNING habit_id", [id, day]);
  if (removed.length === 0) await q("INSERT INTO habit_logs (habit_id, day) VALUES ($1,$2) ON CONFLICT DO NOTHING", [id, day]);
  refresh();
}

export async function setHabitActive(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("UPDATE habits SET active = $2 WHERE id = $1 AND user_id = $3", [id, f.get("active") === "true", await uid()]);
  refresh();
}

export async function deleteHabit(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("DELETE FROM habits WHERE id = $1 AND user_id = $2", [id, await uid()]);
  refresh();
}

/* ---------- Thoughts ---------- */

function parseTags(raw: string | null) {
  return (raw ?? "")
    .split(/[,#]/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 12);
}

export async function captureThought(f: FormData) {
  const content = str(f, "content");
  if (!content) return;
  await q("INSERT INTO thoughts (content, category, tags, user_id) VALUES ($1,$2,$3,$4)", [
    content,
    str(f, "category") ?? "unsorted",
    parseTags(str(f, "tags")),
    await uid(),
  ]);
  refresh();
  redirect(back(f, "/thoughts"));
}

export async function updateThought(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("UPDATE thoughts SET category = coalesce($2, category), tags = $3 WHERE id = $1 AND user_id = $4", [
    id,
    str(f, "category"),
    parseTags(str(f, "tags")),
    await uid(),
  ]);
  refresh();
}

export async function flagThought(f: FormData) {
  const id = num(f, "id");
  const field = str(f, "field");
  if (!id || (field !== "favourite" && field !== "archived")) return;
  await q(`UPDATE thoughts SET ${field} = NOT ${field} WHERE id = $1 AND user_id = $2`, [id, await uid()]);
  refresh();
}

export async function deleteThought(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  await q("DELETE FROM thoughts WHERE id = $1 AND user_id = $2", [id, await uid()]);
  refresh();
}

export async function thoughtToTask(f: FormData) {
  const id = num(f, "id");
  if (!id) return;
  const u = await uid();
  const [t] = await q<{ content: string }>("SELECT content FROM thoughts WHERE id = $1 AND user_id = $2", [id, u]);
  if (!t) return;
  const title = t.content.length > 120 ? t.content.slice(0, 117) + "…" : t.content;
  await q("INSERT INTO tasks (title, notes, due_date, user_id) VALUES ($1,$2,$3,$4)", [title, `From a captured thought:\n${t.content}`, await today(), u]);
  refresh();
  redirect("/planner?notice=" + encodeURIComponent("Added to today's tasks. The original thought is kept as it was."));
}

/* ---------- Daily review ---------- */

export async function saveDailyReview(f: FormData) {
  const day = str(f, "day") ?? (await today());
  await q(
    `INSERT INTO daily_reviews (day, morning_intention, wins, lesson, missed_notes, tomorrow, updated_at, user_id)
     VALUES ($1,$2,$3,$4,$5,$6, now(), $7)
     ON CONFLICT (user_id, day) DO UPDATE SET
       morning_intention = coalesce(EXCLUDED.morning_intention, daily_reviews.morning_intention),
       wins = coalesce(EXCLUDED.wins, daily_reviews.wins),
       lesson = coalesce(EXCLUDED.lesson, daily_reviews.lesson),
       missed_notes = coalesce(EXCLUDED.missed_notes, daily_reviews.missed_notes),
       tomorrow = coalesce(EXCLUDED.tomorrow, daily_reviews.tomorrow),
       updated_at = now()`,
    [day, str(f, "morning_intention"), str(f, "wins"), str(f, "lesson"), str(f, "missed_notes"), str(f, "tomorrow"), await uid()],
  );
  refresh();
  redirect(back(f, "/review") + "?notice=" + encodeURIComponent("Saved."));
}

/* ---------- Settings ---------- */

export async function saveLifeVision(f: FormData) {
  await setUserSetting("life_vision", (str(f, "vision") ?? "").slice(0, 2000));
  refresh();
  redirect((str(f, "back") ?? "/goals") + "?notice=" + encodeURIComponent("Your vision is saved. You'll see it every day."));
}

export async function saveAiAccess(f: FormData) {
  const areas = ["tasks", "goals", "habits", "thoughts", "reviews"];
  const access = Object.fromEntries(areas.map((a) => [a, f.get(a) === "on"]));
  await setUserSetting("ai_access", access);
  refresh();
  redirect("/settings?notice=" + encodeURIComponent("AI permissions saved."));
}

export async function changePassword(f: FormData) {
  const current = str(f, "current") ?? "";
  const next = str(f, "next") ?? "";
  const me = await currentUser();
  const [row] = await q<{ id: number; password_hash: string | null }>("SELECT id, password_hash FROM users WHERE id = $1", [me.id]);
  if (!row || !checkUserPassword(current, row)) redirect("/settings?notice=" + encodeURIComponent("Your current password wasn't right."));
  if (next.length < 10) redirect("/settings?notice=" + encodeURIComponent("Choose a new password of at least 10 characters."));
  await q("UPDATE users SET password_hash = $2 WHERE id = $1", [me.id, hashPassword(next)]);
  redirect("/settings?notice=" + encodeURIComponent("Password changed."));
}

export async function saveQuizResult(kind: string, score: number, total: number) {
  if (!Number.isInteger(score) || !Number.isInteger(total) || total <= 0 || total > 100 || score < 0 || score > total) return;
  await q("INSERT INTO quiz_results (kind, score, total, user_id) VALUES ($1,$2,$3,$4)", [String(kind).slice(0, 40), score, total, await uid()]);
  revalidatePath("/learn");
}
