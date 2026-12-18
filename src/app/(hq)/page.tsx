import Link from "next/link";
import { captureThought, createTask, saveDailyReview, toggleHabit } from "./actions";
import { doneToday, goals, habits, lifeVision, metrics, missedTasks, todaysTasks } from "@/lib/data";
import { LearnToday, VisionCard, WordForToday } from "@/components/inspiration";
import { getTimeZone, greeting, prettyDate, today } from "@/lib/dates";
import { q } from "@/lib/db";
import { currentUser, uid } from "@/lib/auth";
import { PILLARS } from "@/lib/pillars";
import { challengeFor } from "@/lib/prompts";
import { TaskItem } from "@/components/task-item";
import { FocusTimer } from "@/components/focus-timer";
import { Empty, GoalSelect, Notice, PillarSelect, SectionTitle, Stat } from "@/components/ui";
import { ProgressRing } from "@/components/progress-ring";

export default async function Dashboard({ searchParams }: PageProps<"/">) {
  const sp = await searchParams;
  const day = await today();
  const tz = await getTimeZone();
  const me = await currentUser();
  const [tasks, missed, done, goalList, habitList, m, hello, [review], vision] = await Promise.all([
    todaysTasks(day),
    missedTasks(day),
    doneToday(day, tz),
    goals(),
    habits(day),
    metrics(day),
    greeting(),
    q<{ morning_intention: string | null }>("SELECT morning_intention FROM daily_reviews WHERE day = $1 AND user_id = $2", [day, await uid()]),
    lifeVision(),
  ]);
  const majors = tasks.filter((t) => t.priority === "major");
  const secondary = tasks.filter((t) => t.priority !== "major");
  const minutes = tasks.reduce((s, t) => s + (t.duration_min ?? 0), 0);
  const maxPillar = Math.max(1, ...Object.values(m.pillarDone));

  return (
    <div className="space-y-6">
      <section className="card-grad">
        <div className="relative z-[1] grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f7f1ea]/75">{prettyDate(day)}</p>
            <h1 className="mt-1 font-serif text-4xl font-semibold sm:text-5xl">{hello}{me.name && me.name !== "Owner" ? `, ${me.name.split(" ")[0]}` : ""}.</h1>
            <ul className="mt-4 space-y-1.5 text-[0.95rem] text-[#f7f1ea]/95">
              <li>
                {majors.length === 0
                  ? "You haven't chosen today's major priorities yet. Pick up to three."
                  : `${majors.length} major ${majors.length === 1 ? "priority" : "priorities"} and ${secondary.length} secondary ${secondary.length === 1 ? "task" : "tasks"} planned${minutes ? `, about ${Math.round(minutes / 6) / 10} hours of work` : ""}.`}
              </li>
              {missed.length > 0 && (
                <li>
                  ⚠ {missed.length} missed {missed.length === 1 ? "task needs" : "tasks need"} a short review before {missed.length === 1 ? "it moves" : "they move"}.{" "}
                  <Link href="/review" className="font-semibold underline underline-offset-2">Review now</Link>
                </li>
              )}
              {done.length > 0 && <li>✓ {done.length} done today. Well done.</li>}
            </ul>
            <div className="mt-4 rounded-2xl bg-white/15 px-4 py-3 text-sm backdrop-blur">
              <span className="font-semibold">Today&apos;s challenge</span> <span className="text-[#f7f1ea]/70">(original prompt)</span>: {challengeFor(day)}
            </div>
          </div>
          <ProgressRing done={done.length} total={done.length + tasks.length} />
        </div>
      </section>
      <Notice text={sp.notice} />
      <VisionCard vision={vision} goals={goalList} day={day} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="card">
            <SectionTitle icon="☀" color="var(--tone-4)">Morning commitment</SectionTitle>
            <form action={saveDailyReview} className="mt-3 flex gap-2">
              <input type="hidden" name="day" value={day} />
              <input type="hidden" name="back" value="/" />
              <input name="morning_intention" className="input" placeholder="What would make today a good day, realistically?" defaultValue={review?.morning_intention ?? ""} />
              <button className="btn">Save</button>
            </form>
          </section>

          <section className="card">
            <SectionTitle icon="★" color="var(--tone-1)" aside={<span className="chip">{majors.length}/3 major</span>}>Today</SectionTitle>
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
          <WordForToday day={day} />
          <LearnToday day={day} />

          <section className="card">
            <SectionTitle icon="✎" color="var(--tone-3)">Quick capture</SectionTitle>
            <form action={captureThought} className="mt-3 space-y-2">
              <input type="hidden" name="back" value="/" />
              <textarea name="content" required rows={3} className="input" placeholder="Anything on your mind. Sort it later." />
              <button className="btn w-full">Capture</button>
            </form>
          </section>

          <section className="card">
            <SectionTitle icon="✦" color="var(--tone-5)" aside={<Link href="/habits" className="text-sm font-semibold text-[var(--accent)] hover:underline">Manage</Link>}>Habits today</SectionTitle>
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
                        <button className={`flex h-5 w-5 items-center justify-center rounded border ${on ? "border-transparent bg-[image:var(--grad)] text-[#f7f1ea]" : "border-[var(--muted)]"}`} aria-label={`Toggle ${h.name}`}>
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
            <Stat color="var(--tone-1)" label="Follow-through" value={m.followThrough === null ? "–" : `${m.followThrough}%`} hint="Done or consciously cancelled, last 7 days" />
            <Stat color="var(--tone-3)" label="Recovery" value={m.recovery === null ? "–" : `${m.recovery}%`} hint="Missed tasks reviewed, last 7 days" />
            <Stat color="var(--tone-5)" label="Habits" value={m.habitConsistency === null ? "–" : `${m.habitConsistency}%`} hint="Consistency, last 7 days" />
            <Stat color="var(--tone-4)" label="Done" value={String(m.done7)} hint="Tasks completed, last 7 days" />
          </section>

          <section className="card">
            <SectionTitle icon="◈" color="var(--tone-2)">Pillar balance</SectionTitle>
            <p className="text-xs muted">Completed tasks per pillar, last 30 days</p>
            <ul className="mt-3 space-y-2">
              {PILLARS.map((p) => {
                const n = m.pillarDone[p.id] ?? 0;
                return (
                  <li key={p.id} className="text-sm">
                    <div className="flex justify-between font-medium"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name}</span><span className="muted">{n}</span></div>
                    <div className="mt-1 h-2.5 rounded-full bg-[var(--line)]">
                      <div className="h-2.5 rounded-full transition-all" style={{ width: `${Math.max(n ? 6 : 0, (n / maxPillar) * 100)}%`, background: `linear-gradient(90deg, ${p.color}aa, ${p.color})` }} />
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
