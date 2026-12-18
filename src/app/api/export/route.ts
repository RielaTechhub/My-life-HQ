import { q } from "@/lib/db";

export async function GET() {
  const tables = ["goals", "tasks", "task_reviews", "habits", "habit_logs", "thoughts", "daily_reviews"];
  const data: Record<string, unknown[]> = {};
  for (const t of tables) data[t] = await q(`SELECT * FROM ${t} ORDER BY 1`);
  const ai = await q("SELECT value FROM settings WHERE key = 'ai_access'");
  return new Response(JSON.stringify({ exported_at: new Date().toISOString(), ai_access: ai[0]?.value ?? null, ...data }, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": `attachment; filename="my-life-hq-export-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
