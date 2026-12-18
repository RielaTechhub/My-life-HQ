import { reviewMissedTask, saveDailyReview } from "../actions";
import { doneToday, metrics, missedTasks } from "@/lib/data";
import { addDays, getTimeZone, prettyDate, today } from "@/lib/dates";
import { q } from "@/lib/db";
import { uid } from "@/lib/auth";
import { Notice, PageHeader, PillarChip, Stat } from "@/components/ui";

export const metadata = { title: "Review · My Life HQ" };

type DailyReview = { day: string; morning_intention: string | null; wins: string | null; lesson: string | null; missed_notes: string | null; tomorrow: string | null };

export default async function Review({ searchParams }: PageProps<"/review">) {
  const sp = await searchParams;
  const day = await today();
  const tz = await getTimeZone();
  const u = await uid();
  const [missed, done, m, past, stalled] = await Promise.all([
    missedTasks(day),
    doneToday(day, tz),
    metrics(day),
    q<DailyReview>("SELECT day::text, morning_intention, wins, lesson, missed_notes, tomorrow FROM daily_reviews WHERE day >= $1 AND user_id = $2 ORDER BY day DESC", [addDays(day, -13), u]),
    q<{ id: number; title: string; postpone_count: number }>("SELECT id, title, postpone_count FROM tasks WHERE status = 'open' AND postpone_count >= 2 AND user_id = $1 ORDER BY postpone_count DESC LIMIT 5", [u]),
  ]);
  const todayReview = past.find((r) => r.day === day);

  return (
    <div className="space-y-6">
      <PageHeader icon="↺" title="Review" subtitle="No silent rollover. Missed commitments get a short, honest review, then a clear next step." />
      <Notice text={sp.notice} />

      <section className="space-y-3">
        <h2 className="h2">Missed tasks {missed.length > 0 && <span className="text-base muted">({missed.length})</span>}</h2>
        {missed.length === 0 ? (
          <p className="card text-sm muted">Nothing missed. Everything past is done, moved or consciously cancelled.</p>
        ) : missed.map((t) => (
          <form key={t.id} action={reviewMissedTask} className="card space-y-3">
            <input type="hidden" name="id" value={t.id} />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium">{t.title}</span>
              <span className="chip !border-[var(--warn)] !text-[var(--warn)]">Due {prettyDate(t.due_date)}</span>
              <PillarChip id={t.pillar} />
              {t.postpone_count > 0 && <span className="chip">Moved {t.postpone_count}× before</span>}
            </div>
            <div>
              <label className="label">What got in the way?</label>
              <input name="obstacle" className="input" placeholder="Be honest and specific, without beating yourself up" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="avoidable" /> This delay was avoidable
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className="label">New date (for reschedule, break down or excused)</label>
                <input type="date" name="new_due" className="input" defaultValue={day} />
              </div>
              <div>
                <label className="label">Revised next step</label>
                <input name="next_action" className="input" defaultValue={t.next_action ?? ""} />
              </div>
            </div>
            <div>
              <label className="label">If breaking it down: one smaller step per line</label>
              <textarea name="steps" rows={2} className="input" />
            </div>
            <div className="flex flex-wrap gap-2">
              <button name="outcome" value="rescheduled" className="btn btn-primary btn-sm">Reschedule</button>
              <button name="outcome" value="broken_down" className="btn btn-sm">Break down</button>
              <button name="outcome" value="cancelled" className="btn btn-sm">Cancel consciously</button>
              <button name="outcome" value="excused" className="btn btn-sm" title="Illness, rest, emergencies and unavoidable responsibilities don't count against you">Excused: rest, illness or emergency</button>
            </div>
          </form>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card">
          <h2 className="h2">Evening review · {prettyDate(day)}</h2>
          {done.length > 0 && (
            <p className="mt-1 text-sm muted">Completed today: {done.map((t) => t.title).join(", ")}</p>
          )}
          {todayReview?.morning_intention && <p className="mt-1 text-sm">This morning you said: “{todayReview.morning_intention}”</p>}
          <form action={saveDailyReview} className="mt-3 space-y-3">
            <input type="hidden" name="day" value={day} />
            <div><label className="label">What went well?</label><textarea name="wins" rows={2} className="input" defaultValue={todayReview?.wins ?? ""} /></div>
            <div><label className="label">What didn&apos;t happen, and why?</label><textarea name="missed_notes" rows={2} className="input" defaultValue={todayReview?.missed_notes ?? ""} /></div>
            <div><label className="label">One lesson from today</label><textarea name="lesson" rows={2} className="input" defaultValue={todayReview?.lesson ?? ""} /></div>
            <div><label className="label">Tomorrow&apos;s first action</label><input name="tomorrow" className="input" defaultValue={todayReview?.tomorrow ?? ""} /></div>
            <button className="btn btn-primary">Save review</button>
          </form>
        </section>

        <section className="space-y-4">
          <h2 className="h2">This week</h2>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Follow-through" value={m.followThrough === null ? "–" : `${m.followThrough}%`} />
            <Stat label="Recovery" value={m.recovery === null ? "–" : `${m.recovery}%`} />
            <Stat label="Habit consistency" value={m.habitConsistency === null ? "–" : `${m.habitConsistency}%`} />
            <Stat label="Tasks done" value={String(m.done7)} />
          </div>
          {stalled.length > 0 && (
            <div className="card">
              <h3 className="font-medium">Repeatedly postponed</h3>
              <p className="text-xs muted">Consider breaking these down further, or cancelling them on purpose.</p>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {stalled.map((s) => <li key={s.id}><a href={`/planner/${s.id}`} className="underline">{s.title}</a> · moved {s.postpone_count}×</li>)}
              </ul>
            </div>
          )}
          <div className="card">
            <h3 className="font-medium">Recent reviews</h3>
            {past.filter((r) => r.lesson || r.wins).length === 0 ? <p className="mt-1 text-sm muted">Your saved lessons will appear here.</p> : (
              <ul className="mt-2 space-y-2 text-sm">
                {past.filter((r) => r.lesson || r.wins).map((r) => (
                  <li key={r.day}>
                    <span className="font-medium">{prettyDate(r.day)}:</span> {r.lesson ?? r.wins}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
