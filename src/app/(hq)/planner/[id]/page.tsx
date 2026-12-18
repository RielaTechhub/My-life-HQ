import Link from "next/link";
import { notFound } from "next/navigation";
import { createTask, deleteTask, setTaskStatus, updateTask } from "../../actions";
import { getTask, goals, tasksWhere } from "@/lib/data";
import { q } from "@/lib/db";
import { prettyDate } from "@/lib/dates";
import { TaskFields } from "@/components/task-form";
import { TaskItem } from "@/components/task-item";
import { FocusTimer } from "@/components/focus-timer";
import { Notice } from "@/components/ui";

const OUTCOME: Record<string, string> = {
  rescheduled: "Rescheduled",
  broken_down: "Broken down",
  cancelled: "Cancelled",
  excused: "Excused (rest, illness or emergency)",
};

export default async function TaskPage({ params, searchParams }: PageProps<"/planner/[id]">) {
  const { id } = await params;
  const sp = await searchParams;
  const task = await getTask(Number(id));
  if (!task) notFound();
  const [goalList, subtasks, reviews] = await Promise.all([
    goals(),
    tasksWhere("t.parent_id = $1", [task.id]),
    q<{ id: number; obstacle: string; avoidable: boolean; outcome: string; new_due: string | null; created_at: string }>(
      "SELECT id, obstacle, avoidable, outcome, new_due::text, created_at::text FROM task_reviews WHERE task_id = $1 ORDER BY created_at DESC",
      [task.id],
    ),
  ]);
  const back = `/planner/${task.id}`;

  return (
    <div className="space-y-6">
      <Link href="/planner" className="text-sm muted hover:underline">← Planner</Link>
      <Notice text={sp.notice} />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-serif text-2xl">Edit task</h1>
            <span className="chip">Status: {task.status}</span>
          </div>
          <form action={updateTask} className="space-y-3">
            <input type="hidden" name="id" value={task.id} />
            <input type="hidden" name="back" value={back} />
            <TaskFields goals={goalList} task={task} />
            <button className="btn btn-primary">Save changes</button>
          </form>
        </section>
        <div className="space-y-6">
          {task.status === "open" && (
            <div id="focus" className="scroll-mt-40">
              <FocusTimer taskId={task.id} title={task.title} step={task.next_action} autoStart={sp.start === "5"} />
            </div>
          )}
          <section className="card space-y-2">
            <h2 className="h2">Actions</h2>
            <div className="flex flex-wrap gap-2">
              {(["done", "open", "cancelled", "archived"] as const).filter((s) => s !== task.status).map((s) => (
                <form key={s} action={setTaskStatus}>
                  <input type="hidden" name="id" value={task.id} />
                  <input type="hidden" name="status" value={s} />
                  <button className="btn btn-sm">{{ done: "Complete", open: "Reopen", cancelled: "Cancel consciously", archived: "Archive" }[s]}</button>
                </form>
              ))}
              <form action={deleteTask}>
                <input type="hidden" name="id" value={task.id} />
                <button className="btn btn-sm !text-red-700">Delete</button>
              </form>
            </div>
          </section>
          <section className="card">
            <h2 className="h2">Smaller steps</h2>
            {subtasks.length > 0 && <ul className="divide-y divide-[var(--line)]">{subtasks.map((t) => <TaskItem key={t.id} task={t} showDate />)}</ul>}
            <form action={createTask} className="mt-3 flex gap-2">
              <input type="hidden" name="parent_id" value={task.id} />
              <input type="hidden" name="pillar" value={task.pillar ?? ""} />
              <input type="hidden" name="goal_id" value={task.goal_id ?? ""} />
              <input type="hidden" name="back" value={back} />
              <input name="title" required className="input" placeholder="Add a smaller step" />
              <input name="due_date" type="date" className="input !w-40" aria-label="Due date" />
              <button className="btn">Add</button>
            </form>
          </section>
          {reviews.length > 0 && (
            <section className="card">
              <h2 className="h2">Review history</h2>
              <ul className="mt-2 space-y-3 text-sm">
                {reviews.map((r) => (
                  <li key={r.id}>
                    <p className="font-medium">{OUTCOME[r.outcome] ?? r.outcome}{r.new_due ? ` to ${prettyDate(r.new_due)}` : ""}</p>
                    <p className="muted">{r.obstacle}{r.avoidable ? " (avoidable)" : ""}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
