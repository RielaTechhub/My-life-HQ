import Link from "next/link";
import { captureThought, createTask, saveDailyReview, toggleHabit } from "./actions";
import { doneToday, goals, habits, metrics, missedTasks, todaysTasks } from "@/lib/data";
import { getTimeZone, greeting, prettyDate, today } from "@/lib/dates";
import { q } from "@/lib/db";
import { PILLARS } from "@/lib/pillars";
import { challengeFor } from "@/lib/prompts";
import { TaskItem } from "@/components/task-item";
import { FocusTimer } from "@/components/focus-timer";
import { Empty, GoalSelect, Notice, PillarSelect, Stat } from "@/components/ui";

export default async function Dashboard({ searchParams }: PageProps<"/">) {
  const sp = await searchParams;
  const day = await today();
  const tz = await getTimeZone();
  const [tasks, missed, done, goalList, habitList, m, hello, [review]] = await Promise.all([
    todaysTasks(day),
    missedTasks(day),
    doneToday(day, tz),
    goals(),
    habits(day),
    metrics(day),
    greeting(),
    q<{ morning_intention: string | null }>("SELECT morning_intention FROM daily_reviews WHERE day = $1", [day]),
  ]);
  const majors = tasks.filter((t) => t.priority === "major");
  const secondary = tasks.filter((t) => t.priority !== "major");
  const minutes = tasks.reduce((s, t) => s + (t.duration_min ?? 0), 0);
  const maxPillar = Math.max(1, ...Object.values(m.pillarDone));

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm muted">{prettyDate(day)}</p>
        <h1 className="font-serif text-3xl sm:text-4xl">{hello}.</h1>
        <div className="mt-3 card !bg-[var(--accent-soft)]">
          <h2 className="text-sm font-semibold uppercase tracking-wide">Daily briefing</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              {majors.length === 0
                ? "You haven't chosen today's major priorities yet. Pick up to three."
                : `${majors.length} major ${majors.length === 1 ? "priority" : "priorities"} and ${secondary.length} secondary ${secondary.length === 1 ? "task" : "tasks"} planned${minutes ? `, about ${Math.round(minutes / 6) / 10} hours of work` : ""}.`}
            </li>
            {missed.length > 0 && (
              <li className="text-[var(--warn)]">
                {missed.length} missed {missed.length === 1 ? "task needs" : "tasks need"} a short review before {missed.length === 1 ? "it moves" : "they move"}.{" "}
                <Link href="/review" className="underline">Review now</Link>
              </li>
            )}
            {done.length > 0 && <li>{done.length} done today. Well done.</li>}
            <li className="muted">Today&apos;s challenge (original prompt): {challengeFor(day)}</li>
          </ul>
        </div>
      </section>
      <Notice text={sp.notice} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="card">
            <h2 className="h2">Morning commitment</h2>
            <form action={saveDailyReview} className="mt-3 flex gap-2">
              <input type="hidden" name="day" value={day} />
              <input type="hidden" name="back" value="/" />
              <input name="morning_intention" className="input" placeholder="What would make today a good day, realistically?" defaultValue={review?.morning_intention ?? ""} />
              <button className="btn">Save</button>
            </form>
          </section>

          <section className="card">
            <div className="flex items-baseline justify-between">
              <h2 className="h2">Today</h2>
              <span className="text-sm muted">{majors.length}/3 major</span>
            </div>
            {tasks.length === 0 && done.length === 0 ? (
              <div className="mt-3"><Empty>Nothing planned for today yet. Add your first priority below.</Empty></div>
            ) : (
              <ul className="divide-y divide-[var(--line)]">
                {tasks.map((t) => <TaskItem key={t.id} task={t} />)}
                {done.map((t) => <TaskItem key={t.id} task={t} />)}
              </ul>
            )}
            <details className="mt-3 rounded-lg border border-[var(--line)] p-3" open={tasks.length === 0}>
              <summary className="cursor-pointer text-sm font-medium">Add a task for today</summary>
              <form action={createTask} className="mt-3 grid gap-2 sm:grid-cols-2">
                <input type="hidden" name="due_date" value={day} />
                <input type="hidden" name="back" value="/" />
                <input name="title" required placeholder="What needs doing?" className="input sm:col-span-2" />
                <input name="next_action" placeholder="First concrete step" className="input sm:col-span-2" />
                <select name="priority" className="input" defaultValue={majors.length < 3 ? "major" : "secondary"}>
                  <option value="major">Major priority</option>
                  <option value="secondary">Secondary</option>
                </select>
                <PillarSelect />
                <input name="start_time" type="time" className="input" aria-label="Start time" />
                <input name="duration_min" type="number" min={5} step={5} placeholder="Minutes" className="input" />
                <div className="sm:col-span-2"><GoalSelect goals={goalList} /></div>
                <button className="btn btn-primary sm:col-span-2">Add task</button>
              </form>
            </details>
          </section>

          <FocusTimer />
        </div>

        <div className="space-y-6">
          <section className="card">
            <h2 className="h2">Quick capture</h2>
            <form action={captureThought} className="mt-3 space-y-2">
              <input type="hidden" name="back" value="/" />
              <textarea name="content" required rows={3} className="input" placeholder="Anything on your mind. Sort it later." />
              <button className="btn w-full">Capture</button>
            </form>
          </section>

          <section className="card">
            <div className="flex items-baseline justify-between">
              <h2 className="h2">Habits today</h2>
              <Link href="/habits" className="text-sm muted hover:underline">Manage</Link>
            </div>
            {habitList.length === 0 ? (
              <div className="mt-3"><Empty href="/habits" cta="Add a habit.">No habits yet.</Empty></div>
            ) : (
              <ul className="mt-2 space-y-1">
                {habitList.map((h) => {
                  const on = h.days.includes(day);
                  return (
                    <li key={h.id}>
                      <form action={toggleHabit} className="flex items-center gap-3">
                        <input type="hidden" name="id" value={h.id} />
                        <input type="hidden" name="day" value={day} />
                        <button className={`flex h-5 w-5 items-center justify-center rounded border ${on ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)]" : "border-[var(--muted)]"}`} aria-label={`Toggle ${h.name}`}>
                          {on && <span className="text-xs">✓</span>}
                        </button>
                        <span className={on ? "muted line-through" : ""}>{h.name}</span>
                      </form>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="grid grid-cols-2 gap-3">
            <Stat label="Follow-through" value={m.followThrough === null ? "–" : `${m.followThrough}%`} hint="Done or consciously cancelled, last 7 days" />
            <Stat label="Recovery" value={m.recovery === null ? "–" : `${m.recovery}%`} hint="Missed tasks reviewed, last 7 days" />
            <Stat label="Habits" value={m.habitConsistency === null ? "–" : `${m.habitConsistency}%`} hint="Consistency, last 7 days" />
            <Stat label="Done" value={String(m.done7)} hint="Tasks completed, last 7 days" />
          </section>

          <section className="card">
            <h2 className="h2">Pillar balance</h2>
            <p className="text-xs muted">Completed tasks per pillar, last 30 days</p>
            <ul className="mt-3 space-y-2">
              {PILLARS.map((p) => {
                const n = m.pillarDone[p.id] ?? 0;
                return (
                  <li key={p.id} className="text-sm">
                    <div className="flex justify-between"><span>{p.name}</span><span className="muted">{n}</span></div>
                    <div className="mt-1 h-1.5 rounded-full bg-[var(--line)]">
                      <div className="h-1.5 rounded-full" style={{ width: `${(n / maxPillar) * 100}%`, background: p.color }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
