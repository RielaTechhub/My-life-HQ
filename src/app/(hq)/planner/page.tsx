import Link from "next/link";
import { createTask } from "../actions";
import { goals, lifeVision, tasksWhere } from "@/lib/data";
import { VisionStrip } from "@/components/inspiration";
import { addDays, prettyDate, today } from "@/lib/dates";
import { PILLARS } from "@/lib/pillars";
import { TaskItem } from "@/components/task-item";
import { TaskFields } from "@/components/task-form";
import { Empty, Notice, PageHeader, SectionTitle } from "@/components/ui";

export const metadata = { title: "Planner · My Life HQ" };

export default async function Planner({ searchParams }: PageProps<"/planner">) {
  const sp = await searchParams;
  const day = await today();
  const pillar = typeof sp.pillar === "string" ? sp.pillar : null;
  const pf = "($2::text IS NULL OR t.pillar = $2)";
  const [upcoming, someday, recent, goalList, vision] = await Promise.all([
    tasksWhere(`t.status = 'open' AND t.due_date >= $1 AND ${pf}`, [day, pillar]),
    tasksWhere(`t.status = 'open' AND t.due_date IS NULL AND ${pf} AND $1::date IS NOT NULL`, [day, pillar], "t.created_at DESC"),
    tasksWhere(`t.status IN ('done','cancelled') AND coalesce(t.completed_at, t.created_at) > now() - interval '7 days' AND ${pf} AND $1::date IS NOT NULL`, [day, pillar], "coalesce(t.completed_at, t.created_at) DESC"),
    goals(),
    lifeVision(),
  ]);
  const byDay = new Map<string, typeof upcoming>();
  for (const t of upcoming) byDay.set(t.due_date!, [...(byDay.get(t.due_date!) ?? []), t]);

  return (
    <div className="space-y-6">
      <PageHeader icon="◷" title="Planner" subtitle="Break goals into small, dated actions with realistic durations." />
      <VisionStrip vision={vision} />
      <Notice text={sp.notice} />
      <div className="flex flex-wrap gap-1 text-sm">
        <Link href="/planner" className={`chip ${!pillar ? "!text-[var(--foreground)] !border-[var(--foreground)]" : ""}`}>All pillars</Link>
        {PILLARS.map((p) => (
          <Link key={p.id} href={`/planner?pillar=${p.id}`} className="chip" style={pillar === p.id ? { borderColor: p.color, color: p.color } : {}}>{p.name}</Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="card">
            <SectionTitle icon="◷" color="var(--tone-1)">Scheduled</SectionTitle>
            {upcoming.length === 0 ? (
              <div className="mt-3"><Empty>No dated tasks ahead.</Empty></div>
            ) : (
              [...byDay.entries()].map(([d, list]) => (
                <div key={d} className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {d === day ? "Today" : d === addDays(day, 1) ? "Tomorrow" : prettyDate(d)}
                  </h3>
                  <ul className="divide-y divide-[var(--line)]">{list.map((t) => <TaskItem key={t.id} task={t} />)}</ul>
                </div>
              ))
            )}
          </section>
          <section className="card">
            <SectionTitle icon="…" color="var(--tone-2)">Not yet scheduled</SectionTitle>
            <p className="text-sm muted">Give these a date when you are ready to commit.</p>
            {someday.length === 0 ? <div className="mt-3"><Empty>Nothing here.</Empty></div> : (
              <ul className="divide-y divide-[var(--line)]">{someday.map((t) => <TaskItem key={t.id} task={t} />)}</ul>
            )}
          </section>
          {recent.length > 0 && (
            <section className="card">
              <SectionTitle icon="✓" color="var(--tone-5)">Closed this week</SectionTitle>
              <ul className="divide-y divide-[var(--line)]">{recent.map((t) => <TaskItem key={t.id} task={t} showDate />)}</ul>
            </section>
          )}
        </div>
        <section className="card h-fit">
          <div className="mb-3"><SectionTitle icon="+" color="var(--tone-3)">New task</SectionTitle></div>
          <form action={createTask} className="space-y-3">
            <input type="hidden" name="back" value="/planner" />
            <TaskFields goals={goalList} defaultDue={day} />
            <button className="btn btn-primary w-full">Add task</button>
          </form>
        </section>
      </div>
    </div>
  );
}
