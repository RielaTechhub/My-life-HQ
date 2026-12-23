import Link from "next/link";
import { createGoal, deleteGoal, saveLifeVision, setGoalStatus, updateGoal } from "../actions";
import { goals, lifeVision } from "@/lib/data";
import { prettyDate } from "@/lib/dates";
import { HORIZONS, PILLARS } from "@/lib/pillars";
import { Empty, Notice, PageHeader, PillarSelect } from "@/components/ui";

export const metadata = { title: "Goals · My Life HQ" };

export default async function Goals({ searchParams }: PageProps<"/goals">) {
  const sp = await searchParams;
  const view = sp.view === "done" || sp.view === "archived" ? sp.view : "active";
  const [list, vision] = await Promise.all([goals(view), lifeVision()]);

  return (
    <div className="space-y-6">
      <PageHeader icon="◎" title="Goals" subtitle="Long-term direction, broken into horizons and linked to the six pillars." />
      <Notice text={sp.notice} />
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[image:var(--grad-soft)] opacity-60" />
        <div className="relative">
          <h2 className="h2">My vision: where I want to be</h2>
          <p className="mt-1 text-sm muted">&ldquo;Write the vision, and make it plain&rdquo; (Habakkuk 2:2). This is shown on your Today page every day and guides your companion.</p>
          {vision && <blockquote className="mt-3 border-l-4 border-[var(--accent)] pl-4 font-serif text-lg italic">{vision}</blockquote>}
          <details className="mt-3" open={!vision}>
            <summary className="cursor-pointer text-sm font-semibold text-[var(--accent)]">{vision ? "Edit my vision" : "Write my vision"}</summary>
            <form action={saveLifeVision} className="mt-2 space-y-2">
              <input type="hidden" name="back" value="/goals" />
              <textarea name="vision" rows={4} defaultValue={vision} className="input" placeholder="In three years I am… I wake up to… I have…" />
              <button className="btn btn-primary">Save vision</button>
            </form>
          </details>
        </div>
      </section>
      <div className="flex gap-1 text-sm">
        {(["active", "done", "archived"] as const).map((v) => (
          <Link key={v} href={v === "active" ? "/goals" : `/goals?view=${v}`} className={`chip capitalize ${view === v ? "!border-[var(--foreground)] !text-[var(--foreground)]" : ""}`}>{v}</Link>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {list.length === 0 && <Empty>No {view} goals yet.</Empty>}
          {PILLARS.map((p) => {
            const pg = list.filter((g) => g.pillar === p.id);
            if (pg.length === 0) return null;
            return (
              <section key={p.id} className="card">
                <h2 className="h2" style={{ color: p.color }}>{p.name}</h2>
                <p className="text-xs muted">{p.purpose}</p>
                <ul className="mt-3 divide-y divide-[var(--line)]">
                  {pg.map((g) => {
                    const total = g.open_tasks + g.done_tasks;
                    return (
                      <li key={g.id} className="py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link href={`/goals/${g.id}`} className="font-medium hover:underline">{g.title}</Link>
                          <span className="chip capitalize">{g.horizon}</span>
                          {g.target_date && <span className="chip">by {prettyDate(g.target_date)}</span>}
                        </div>
                        {g.vision && <p className="mt-2 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-sm"><span aria-hidden>📍</span> <b>Where I want to be:</b> {g.vision}</p>}
                        {g.description && <p className="mt-1 text-sm muted">{g.description}</p>}
                        <div className="mt-2 flex items-center gap-3 text-xs muted">
                          <div className="h-1.5 w-32 rounded-full bg-[var(--line)]">
                            <div className="h-1.5 rounded-full" style={{ width: total ? `${(g.done_tasks / total) * 100}%` : 0, background: p.color }} />
                          </div>
                          {g.done_tasks}/{total} tasks done
                          <Link href={`/planner?pillar=${g.pillar}`} className="underline">Tasks</Link>
                          <Link href={`/goals/${g.id}`} className="font-semibold text-[var(--accent)] underline">Guide and videos →</Link>
                        </div>
                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs muted">Edit or change status</summary>
                          <form action={updateGoal} className="mt-2 grid gap-2 sm:grid-cols-2">
                            <input type="hidden" name="id" value={g.id} />
                            <input name="title" defaultValue={g.title} className="input sm:col-span-2" />
                            <textarea name="vision" defaultValue={g.vision ?? ""} rows={2} placeholder="Where I want to be when this is achieved" className="input sm:col-span-2" />
                            <textarea name="description" defaultValue={g.description ?? ""} rows={2} placeholder="Why it matters" className="input sm:col-span-2" />
                            <PillarSelect defaultValue={g.pillar} required />
                            <select name="horizon" defaultValue={g.horizon} className="input">
                              {HORIZONS.map((h) => <option key={h} value={h}>{h}</option>)}
                            </select>
                            <input name="target_date" type="date" defaultValue={g.target_date ?? ""} className="input" />
                            <button className="btn">Save</button>
                          </form>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {(["active", "done", "archived"] as const).filter((s) => s !== g.status).map((s) => (
                              <form key={s} action={setGoalStatus}>
                                <input type="hidden" name="id" value={g.id} />
                                <input type="hidden" name="status" value={s} />
                                <button className="btn btn-sm">{{ active: "Reactivate", done: "Mark achieved", archived: "Archive" }[s]}</button>
                              </form>
                            ))}
                            <form action={deleteGoal}>
                              <input type="hidden" name="id" value={g.id} />
                              <button className="btn btn-sm !text-red-700">Delete</button>
                            </form>
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
        <section className="card h-fit">
          <h2 className="h2 mb-3">New goal</h2>
          <form action={createGoal} className="space-y-3">
            <div><label className="label">Goal</label><input name="title" required className="input" /></div>
            <div>
              <label className="label">Where I want to be</label>
              <textarea name="vision" rows={2} className="input" placeholder="Picture it done. Where are you? What has changed?" />
              <p className="mt-1 text-xs muted">You&apos;ll be reminded of this on your Today page.</p>
            </div>
            <div><label className="label">Why it matters</label><textarea name="description" rows={2} className="input" /></div>
            <div><label className="label">Pillar</label><PillarSelect required /></div>
            <div>
              <label className="label">Horizon</label>
              <select name="horizon" defaultValue="monthly" className="input">
                {HORIZONS.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
            <div><label className="label">Target date</label><input name="target_date" type="date" className="input" /></div>
            <button className="btn btn-primary w-full">Add goal</button>
          </form>
          <p className="mt-3 text-xs muted">Tip: after adding a goal, open it to get a step-by-step guide and a video watchlist.</p>
        </section>
      </div>
    </div>
  );
}
