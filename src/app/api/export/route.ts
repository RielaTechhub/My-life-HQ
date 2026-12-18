import { q } from "@/lib/db";
import { currentUser, getUserSetting } from "@/lib/auth";

export async function GET() {
  const me = await currentUser();
  const u = me.id;
  const data: Record<string, unknown[]> = {};
  for (const t of ["goals", "tasks", "habits", "thoughts", "daily_reviews", "quiz_results"]) {
    data[t] = await q(`SELECT * FROM ${t} WHERE user_id = $1 ORDER BY 1`, [u]);
  }
  data.task_reviews = await q("SELECT r.* FROM task_reviews r JOIN tasks t ON t.id = r.task_id WHERE t.user_id = $1 ORDER BY 1", [u]);
  data.habit_logs = await q("SELECT l.* FROM habit_logs l JOIN habits h ON h.id = l.habit_id WHERE h.user_id = $1 ORDER BY 1, 2", [u]);
  const body = {
    exported_at: new Date().toISOString(),
    account: { name: me.name, email: me.email },
    ai_access: await getUserSetting("ai_access", null),
    life_vision: await getUserSetting("life_vision", ""),
    ...data,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": `attachment; filename="my-life-hq-export-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
