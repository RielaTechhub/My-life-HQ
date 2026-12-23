import Link from "next/link";
import { captureThought, createHabit, createTask, saveDailyReview, saveLifeVision, toggleHabit } from "./actions";
import { doneToday, habits, lifeVision, metrics, missedTasks, todaysTasks } from "@/lib/data";
import { getTimeZone, greeting, prettyDate, today } from "@/lib/dates";
import { q } from "@/lib/db";
import { currentUser, uid } from "@/lib/auth";
import { PILLARS } from "@/lib/pillars";
import { challengeFor } from "@/lib/prompts";
import { quoteFor, verseFor } from "@/lib/inspiration";
import { wordFor } from "@/lib/learning";
import { TaskItem } from "@/components/task-item";
import { FocusTimer } from "@/components/focus-timer";
import { InspirationTabs } from "@/components/inspiration-tabs";
import { Notice, SectionTitle, Stat } from "@/components/ui";

export default async function Today({ searchParams }: PageProps<"/">) {
  const sp = await searchParams;
  const day = await today();
  const tz = await getTimeZone();
  const me = await currentUser();
  const u = await uid();
  const [tasks, missed, done, habitList, hello, [review], vision, [counts]] = await Promise.all([
    todaysTasks(day),
    missedTasks(day),
    doneToday(day, tz),
    habits(day),
    greeting(),
    q<{ morning_intention: string | null }>("SELECT morning_intention FROM daily_reviews WHERE day = $1 AND user_id = $2", [day, u]),
    lifeVision(),
    q<{ tasks: number }>("SELECT count(*)::int AS tasks FROM tasks WHERE user_id = $1", [u]),
  ]);
  const firstName = me.name ? me.name.split(" ")[0] : "";
  const total = tasks.length + done.length;

  // "Start here": three simple first steps for a new member. Hidden once all are done.
  const steps = [
    { done: !!vision, label: "Write where you want to be" },
    { done: counts.tasks > 0, label: "Add one thing to do today" },
    { done: habitList.length > 0, label: "Pick one daily habit" },
  ];
  const stepsDone = steps.filter((s) => s.done).length;
  const next = steps.findIndex((s) => !s.done);

  const verse = verseFor(day);
  const quote = quoteFor(day, u);
  const word = wordFor(day, u);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <header className="card-grad arch text-center">
        <p className="eyebrow opacity-70">{prettyDate(day)}</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl">{hello}{firstName ? `, ${firstName}` : ""}</h1>
        <p className="tagline mt-2 text-lg opacity-90 sm:text-xl">
          {total === 0 ? "plan your day, keep your habits & grow a little every day" : `${done.length} of ${total} done today${done.length === total ? ". Well done." : ". Keep going."}`}
        </p>
        {vision && next === -1 && (
          <p className="mx-auto mt-5 max-w-md border-t border-white/20 pt-4 text-sm opacity-85"><span className="eyebrow mr-2 opacity-70">Where I&apos;m heading</span><span className="tagline">{vision.length > 160 ? vision.slice(0, 160) + "…" : vision}</span></p>
        )}
      </header>
      <div className="beige-band -mt-3 flex justify-between gap-2 px-4 py-3 font-serif text-xs font-semibold sm:text-base" aria-hidden>
        {["Faith", "Mind", "Health", "Work", "Money", "Self"].map((w) => <span key={w} className="whitespace-nowrap">{w}</span>)}
      </div>
      <Notice text={sp.notice} />

      {next !== -1 && (
        <section className="card-grad">
          <div className="relative z-[1]">
            <div className="flex items-center justify-between">
              <h2 className="h2">Start here</h2>
              <span className="eyebrow">{stepsDone} of 3</span>
            </div>
            <p className="tagline mt-1 opacity-85">Three small steps to set up your space. It takes about two minutes.</p>
            <ol className="mt-4 space-y-2">
              {steps.map((s, i) => (
                <li key={s.label} className={`flex items-center gap-3 rounded-full px-3 py-2 ${i === next ? "bg-white/10" : ""}`}>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold ${s.done ? "bg-[var(--hero-fg)] text-[var(--hero-bg)]" : "border border-current opacity-80"}`}>{s.done ? "✓" : i + 1}</span>
                  <span className={s.done ? "line-through opacity-70" : "font-semibold"}>{s.label}</span>
                </li>
              ))}
            </ol>
            <div className="panel-light mt-4 rounded-[20px] bg-[var(--surface)] p-4">
              {next === 0 && (
                <form action={saveLifeVision} className="space-y-2">
                  <input type="hidden" name="back" value="/" />
                  <label className="text-sm font-semibold" htmlFor="vision">Picture yourself a few years from now. Where do you want to be?</label>
                  <textarea id="vision" name="vision" required rows={3} className="input" placeholder="e.g. I am healthy, debt-free and doing work I love." />
                  <button className="btn btn-primary w-full">Save</button>
                </form>
              )}
              {next === 1 && (
                <form action={createTask} className="space-y-2">
                  <input type="hidden" name="due_date" value={day} />
                  <input type="hidden" name="priority" value="major" />
                  <input type="hidden" name="back" value="/" />
                  <label className="text-sm font-semibold" htmlFor="first-task">What is one thing you want to get done today?</label>
                  <input id="first-task" name="title" required className="input" placeholder="e.g. Go for a 20-minute walk" />
                  <button className="btn btn-primary w-full">Add</button>
                </form>
              )}
              {next === 2 && (
                <form action={createHabit} className="space-y-2">
                  <label className="text-sm font-semibold" htmlFor="first-habit">What small thing do you want to do every day?</label>
                  <input id="first-habit" name="name" required className="input" placeholder="e.g. Read 10 pages" />
                  <button className="btn btn-primary w-full">Add habit</button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="card">
        <SectionTitle icon="★" color="var(--tone-1)" aside={<Link href="/planner" className="text-sm font-semibold text-[var(--accent)] hover:underline">Plan ahead</Link>}>Today</SectionTitle>
        {missed.length > 0 && (
          <Link href="/review" className="mt-3 flex items-center justify-between rounded-xl border border-[var(--line)] px-3 py-2 text-sm hover:border-[var(--accent)]">
            <span>{missed.length} {missed.length === 1 ? "task" : "tasks"} from earlier {missed.length === 1 ? "is" : "are"} waiting for you to decide</span>
            <span className="font-semibold text-[var(--accent)]">Sort →</span>
          </Link>
        )}
        {total === 0 ? (
          <p className="mt-3 text-sm muted">Nothing planned yet. Add one thing below.</p>
        ) : (
          <ul className="divide-y divide-[var(--line)]">
            {tasks.map((t) => <TaskItem key={t.id} task={t} />)}
            {done.map((t) => <TaskItem key={t.id} task={t} />)}
          </ul>
        )}
        <form action={createTask} className="mt-3 flex gap-2">
          <input type="hidden" name="due_date" value={day} />
          <input type="hidden" name="priority" value={tasks.filter((t) => t.priority === "major").length < 3 ? "major" : "secondary"} />
          <input type="hidden" name="back" value="/" />
          <input name="title" required placeholder="Add something for today…" className="input" aria-label="New task for today" />
          <button className="btn btn-primary">Add</button>
        </form>
      </section>

      {habitList.length > 0 && (
        <section className="card">
          <SectionTitle icon="✦" color="var(--tone-5)" aside={<Link href="/habits" className="text-sm font-semibold text-[var(--accent)] hover:underline">Edit</Link>}>Daily habits</SectionTitle>
          <ul className="mt-3 flex flex-wrap gap-2">
            {habitList.map((h) => {
              const on = h.days.includes(day);
              return (
                <li key={h.id}>
                  <form action={toggleHabit} data-react={on ? undefined : "habit-done"}>
                    <input type="hidden" name="id" value={h.id} />
                    <input type="hidden" name="day" value={day} />
                    <button className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? "border-transparent bg-[image:var(--grad)] text-[var(--on-grad)]" : "border-[var(--line)] hover:border-[var(--accent)]"}`}>
                      {on ? "✓ " : ""}{h.name}
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <InspirationTabs
        panels={[
          { id: "verse", label: "Verse", title: `${verse.ref} (KJV)`, text: verse.text, note: verse.meaning, href: "/learn", cta: "Study it" },
          { id: "quote", label: "Quote", title: `Quote of the day · ${quote.author}`, text: `“${quote.text}”` },
          { id: "word", label: "Word", title: `Word of the day · ${word.pos}`, text: `${word.word}: ${word.meaning}`, note: `“${word.example}”`, href: "/learn", cta: "Today's lesson and quiz" },
        ]}
      />

      <MoreForToday day={day} intention={review?.morning_intention ?? ""} />
    </div>
  );
}

/** Everything else from the old Today page, folded away until someone wants it. */
async function MoreForToday({ day, intention }: { day: string; intention: string }) {
  const m = await metrics(day);
  const maxPillar = Math.max(1, ...Object.values(m.pillarDone));
  return (
    <details className="card group">
      <summary className="cursor-pointer list-none font-semibold">
        <span className="flex items-center justify-between gap-3">More for today <span className="text-right text-sm font-normal muted group-open:hidden">focus timer, notes, progress ▾</span></span>
      </summary>
      <div className="mt-4 space-y-5">
        <p className="rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm"><b>Today&apos;s challenge:</b> {challengeFor(day)}</p>
        <form action={saveDailyReview} className="flex gap-2">
          <input type="hidden" name="day" value={day} />
          <input type="hidden" name="back" value="/" />
          <input name="morning_intention" className="input" placeholder="What would make today a good day?" defaultValue={intention} aria-label="Morning commitment" />
          <button className="btn">Save</button>
        </form>
        <form action={captureThought} className="flex gap-2">
          <input type="hidden" name="back" value="/" />
          <input name="content" required className="input" placeholder="Jot down a thought…" aria-label="Quick note" />
          <button className="btn">Save</button>
        </form>
        <FocusTimer />
        <div className="grid grid-cols-2 gap-3">
          <Stat color="var(--tone-1)" label="Follow-through" value={m.followThrough === null ? "–" : `${m.followThrough}%`} hint="Last 7 days" />
          <Stat color="var(--tone-5)" label="Habits" value={m.habitConsistency === null ? "–" : `${m.habitConsistency}%`} hint="Last 7 days" />
        </div>
        <div>
          <p className="text-sm font-semibold">Balance across your life areas <span className="muted font-normal">(last 30 days)</span></p>
          <ul className="mt-2 space-y-1.5">
            {PILLARS.map((p) => {
              const n = m.pillarDone[p.id] ?? 0;
              return (
                <li key={p.id} className="text-xs">
                  <div className="flex justify-between"><span>{p.name}</span><span className="muted">{n}</span></div>
                  <div className="mt-0.5 h-2 rounded-full bg-[var(--line)]"><div className="h-2 rounded-full" style={{ width: `${Math.max(n ? 6 : 0, (n / maxPillar) * 100)}%`, background: p.color }} /></div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </details>
  );
}
