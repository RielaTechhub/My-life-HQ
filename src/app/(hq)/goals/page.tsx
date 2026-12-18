import Link from "next/link";
import { createGoal, deleteGoal, setGoalStatus, updateGoal } from "../actions";
import { goals } from "@/lib/data";
import { prettyDate } from "@/lib/dates";
import { HORIZONS, PILLARS } from "@/lib/pillars";
import { Empty, PageHeader, PillarSelect } from "@/components/ui";

export const metadata = { title: "Goals · My Life HQ" };

export default async function Goals({ searchParams }: PageProps<"/goals">) {
  const sp = await searchParams;
  const view = sp.view === "done" || sp.view === "archived" ? sp.view : "active";
  const list = await goals(view);

  return (
    <div className="space-y-6">
      <PageHeader icon="◎" title="Goals" subtitle="Long-term direction, broken into horizons and linked to the six pillars." />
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
                          <span className="font-medium">{g.title}</span>
                          <span className="chip capitalize">{g.horizon}</span>
                          {g.target_date && <span className="chip">by {prettyDate(g.target_date)}</span>}
                        </div>
                        {g.description && <p className="mt-1 text-sm muted">{g.description}</p>}
                        <div className="mt-2 flex items-center gap-3 text-xs muted">
                          <div className="h-1.5 w-32 rounded-full bg-[var(--line)]">
                            <div className="h-1.5 rounded-full" style={{ width: total ? `${(g.done_tasks / total) * 100}%` : 0, background: p.color }} />
                          </div>
                          {g.done_tasks}/{total} tasks done
                          <Link href={`/planner?pillar=${g.pillar}`} className="underline">Tasks</Link>
                        </div>
                        <details className="mt-2">
                          <summary className="cursor-pointer text-xs muted">Edit or change status</summary>
                          <form action={updateGoal} className="mt-2 grid gap-2 sm:grid-cols-2">
                            <input type="hidden" name="id" value={g.id} />
                            <input name="title" defaultValue={g.title} className="input sm:col-span-2" />
                            <textarea name="description" defaultValue={g.description ?? ""} rows={2} className="input sm:col-span-2" />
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
          <p className="mt-3 text-xs muted">Tip: after adding a goal, create its first small task in the Planner and link it.</p>
        </section>
      </div>
    </div>
  );
}
