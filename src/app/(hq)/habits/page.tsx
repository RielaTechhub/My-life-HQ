import { createHabit, deleteHabit, setHabitActive, toggleHabit } from "../actions";
import { habits } from "@/lib/data";
import { addDays, today } from "@/lib/dates";
import { pillar } from "@/lib/pillars";
import { Empty, PageHeader, PillarChip, PillarSelect } from "@/components/ui";

export const metadata = { title: "Habits · My Life HQ" };

export default async function Habits() {
  const day = await today();
  const days = Array.from({ length: 14 }, (_, i) => addDays(day, i - 13));
  const list = await habits(days[0], true);

  return (
    <div className="space-y-6">
      <PageHeader icon="✦" title="Habits & routines" subtitle="Consistency over streaks. Missing a day is information, not failure." />
      <section className="card overflow-x-auto">
        {list.length === 0 ? <Empty>No habits yet. Start with one small routine you can keep on a busy workday.</Empty> : (
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-xs muted">
                <th className="pb-2 text-left font-normal">Habit</th>
                {days.map((d) => (
                  <th key={d} className="pb-2 font-normal">
                    {new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "narrow", timeZone: "UTC" })}
                    <br />{Number(d.slice(8))}
                  </th>
                ))}
                <th className="pb-2 font-normal">14d</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {list.map((h) => {
                const color = pillar(h.pillar)?.color ?? "var(--accent)";
                return (
                  <tr key={h.id} className={`border-t border-[var(--line)] ${h.active ? "" : "opacity-50"}`}>
                    <td className="py-2 pr-3">
                      <div className="font-medium">{h.name}</div>
                      <PillarChip id={h.pillar} />
                    </td>
                    {days.map((d) => {
                      const on = h.days.includes(d);
                      return (
                        <td key={d} className="text-center">
                          <form action={toggleHabit}>
                            <input type="hidden" name="id" value={h.id} />
                            <input type="hidden" name="day" value={d} />
                            <button
                              aria-label={`${h.name} on ${d}`}
                              className="h-6 w-6 rounded border border-[var(--line)]"
                              style={on ? { background: color, borderColor: color } : {}}
                            />
                          </form>
                        </td>
                      );
                    })}
                    <td className="text-center muted">{Math.round((h.days.length / 14) * 100)}%</td>
                    <td className="pl-2">
                      <div className="flex gap-1">
                        <form action={setHabitActive}>
                          <input type="hidden" name="id" value={h.id} />
                          <input type="hidden" name="active" value={String(!h.active)} />
                          <button className="btn btn-sm">{h.active ? "Pause" : "Resume"}</button>
                        </form>
                        <form action={deleteHabit}>
                          <input type="hidden" name="id" value={h.id} />
                          <button className="btn btn-sm !text-red-700">Delete</button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
      <section className="card max-w-lg">
        <h2 className="h2 mb-3">New habit</h2>
        <form action={createHabit} className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <input name="name" required className="input" placeholder="e.g. 10-minute Bible reading, 20-minute walk" />
          <PillarSelect />
          <button className="btn btn-primary sm:col-span-2">Add habit</button>
        </form>
      </section>
    </div>
  );
}
