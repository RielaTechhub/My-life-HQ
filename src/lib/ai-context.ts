import { q } from "./db";
import { getUserSetting, uid } from "./auth";
import { goals, habits, lifeVision, metrics, missedTasks, todaysTasks } from "./data";
import { addDays } from "./dates";

export type AiAccess = { tasks: boolean; goals: boolean; habits: boolean; thoughts: boolean; reviews: boolean };
export const DEFAULT_ACCESS: AiAccess = { tasks: true, goals: true, habits: true, thoughts: false, reviews: false };

export async function getAiAccess() {
  return { ...DEFAULT_ACCESS, ...(await getUserSetting<Partial<AiAccess>>("ai_access", {})) };
}

/** Builds the context the companion may see, limited to the areas the owner allowed. */
export async function buildContext(day: string) {
  const access = await getAiAccess();
  const parts: string[] = [`Today is ${day}.`];
  if (access.tasks) {
    const [today, missed, m] = await Promise.all([todaysTasks(day), missedTasks(day), metrics(day)]);
    parts.push(
      "TODAY'S TASKS:\n" + (today.map((t) => `- [${t.priority}] ${t.title}${t.duration_min ? ` (${t.duration_min} min)` : ""}${t.next_action ? `; next step: ${t.next_action}` : ""}${t.pillar ? `; pillar: ${t.pillar}` : ""}`).join("\n") || "(none planned)"),
      "MISSED, NOT YET REVIEWED:\n" + (missed.map((t) => `- ${t.title} (due ${t.due_date}, moved ${t.postpone_count} times before)`).join("\n") || "(none)"),
      `LAST 7 DAYS: follow-through ${m.followThrough ?? "n/a"}%, recovery ${m.recovery ?? "n/a"}%, habit consistency ${m.habitConsistency ?? "n/a"}%, tasks done ${m.done7}.`,
    );
  }
  if (access.goals) {
    const [g, vision] = await Promise.all([goals(), lifeVision()]);
    if (vision) parts.push("THE OWNER'S LIFE VISION (where they want to be; gently connect advice back to it):\n" + vision);
    parts.push("ACTIVE GOALS:\n" + (g.map((x) => `- ${x.title} [${x.pillar}, ${x.horizon}${x.target_date ? `, by ${x.target_date}` : ""}] ${x.done_tasks}/${x.open_tasks + x.done_tasks} tasks done${x.vision ? `; where they want to be: ${x.vision}` : ""}`).join("\n") || "(none)"));
  }
  if (access.habits) {
    const h = await habits(addDays(day, -6));
    parts.push("HABITS (days done in last 7):\n" + (h.map((x) => `- ${x.name}: ${x.days.length}/7`).join("\n") || "(none)"));
  }
  if (access.thoughts) {
    const t = await q<{ content: string; category: string }>("SELECT content, category FROM thoughts WHERE NOT archived AND user_id = $1 ORDER BY created_at DESC LIMIT 15", [await uid()]);
    parts.push("RECENT CAPTURED THOUGHTS:\n" + (t.map((x) => `- (${x.category}) ${x.content.slice(0, 300)}`).join("\n") || "(none)"));
  }
  if (access.reviews) {
    const r = await q<{ day: string; wins: string | null; lesson: string | null; missed_notes: string | null }>(
      "SELECT day::text, wins, lesson, missed_notes FROM daily_reviews WHERE day >= $1 AND user_id = $2 ORDER BY day DESC",
      [addDays(day, -6), await uid()],
    );
    parts.push("RECENT DAILY REVIEWS:\n" + (r.map((x) => `- ${x.day}: wins: ${x.wins ?? "-"}; lesson: ${x.lesson ?? "-"}; missed: ${x.missed_notes ?? "-"}`).join("\n") || "(none)"));
  }
  const allowed = Object.entries(access).filter(([, v]) => v).map(([k]) => k);
  return { text: parts.join("\n\n"), allowed };
}

export const MODES = {
  companion: "Companion: help the owner explore thoughts, talk through ideas, reflect and organise decisions, without taking over their judgement. Ask good questions.",
  instructor: "Instructor: teach the chosen subject in manageable steps, with clear explanations, examples and short checks for understanding. Adjust the level to the owner's answers.",
  examiner: "Examiner: test understanding with a few questions at a time (mix recall and application). After each answer, say what was right, explain any mistake, and keep track of weak areas to revisit. Only quiz on material the owner supplies in the chat or that you genuinely know well.",
  accountability: "Accountability partner: review commitments, notice patterns (repeated postponements, overloaded days, neglected pillars), respectfully challenge avoidable excuses and help plan a realistic recovery. Kind but firm. Never shame.",
} as const;

export type Mode = keyof typeof MODES;

export function systemPrompt(mode: Mode, context: string, allowed: string[], person: { name: string | null; isOwner: boolean } = { name: null, isOwner: true }) {
  return `You are the AI companion inside "My Life HQ", a private personal growth and life management app. You are talking with one member (called "the owner" below)${person.name ? `, whose name is ${person.name}` : ""}. Each member's data is private to them. ${person.isOwner ? "The owner works a full-time 9 to 5 job, so suggestions must be small, realistic and fit around work, rest and responsibilities." : "Suggestions must be small, realistic and fit around the owner's work, rest and responsibilities."}

The app organises growth around six pillars: spiritual, intellectual, physical health & wellness, professional, financial and personal development.

Current mode. ${MODES[mode]}

Rules you must follow:
- Be truthful. Never invent Bible verses, references, book content, quotations or attributions. If you quote scripture, give the reference and say which translation if you are confident; if unsure of exact wording, paraphrase and say so. Label your own ideas as your own.
- Never claim to have read material you cannot access. Base quizzes and summaries on what the owner gives you or well-established knowledge.
- Do not reproduce large portions of copyrighted books.
- Health: you can remind and educate but must not diagnose, prescribe or replace a clinician.
- Respect the owner's judgement. Suggest, don't take over. Ask before changing the meaning of their notes.
- Support consistency without shaming. Allow for illness, emergencies and rest.
- When it helps, end with one concrete next action, ideally something that can be started in five minutes.
- Keep replies concise and warm. Use short paragraphs or brief lists.

You may only use these areas of the owner's data: ${allowed.length ? allowed.join(", ") : "none"}. If asked about other areas, say they can enable access in Settings.

OWNER'S DATA (read-only snapshot):
${context}`;
}
