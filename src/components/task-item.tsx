import Link from "next/link";
import type { Task } from "@/lib/data";
import { setTaskStatus } from "@/app/(hq)/actions";
import { PillarChip } from "./ui";
import { prettyDate } from "@/lib/dates";

export function TaskItem({ task, showDate = false }: { task: Task; showDate?: boolean }) {
  const done = task.status === "done";
  return (
    <li className="flex items-start gap-3 py-3">
      <form action={setTaskStatus} data-react={done ? undefined : "task-done"}>
        <input type="hidden" name="id" value={task.id} />
        <input type="hidden" name="status" value={done ? "open" : "done"} />
        <button
          aria-label={done ? "Mark as not done" : "Mark as done"}
          className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border ${done ? "border-transparent bg-[image:var(--grad)] text-[var(--on-grad)]" : "border-[var(--muted)] hover:border-[var(--accent)]"}`}
        >
          {done && <span className="text-xs">✓</span>}
        </button>
      </form>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/planner/${task.id}`} className={`font-medium hover:underline ${done ? "line-through muted" : ""}`}>
            {task.title}
          </Link>
          {task.priority === "major" && <span className="chip !border-transparent !bg-[image:var(--grad)] !text-[var(--on-grad)]">★ Major</span>}
          <PillarChip id={task.pillar} />
          {task.postpone_count >= 2 && <span className="chip !border-[var(--warn)] !text-[var(--warn)]">Moved {task.postpone_count}×</span>}
        </div>
        <p className="mt-0.5 text-sm muted">
          {[
            showDate && task.due_date ? prettyDate(task.due_date) : null,
            task.start_time ? `starts ${task.start_time}` : null,
            task.duration_min ? `${task.duration_min} min` : null,
            task.goal_title ? `→ ${task.goal_title}` : null,
          ].filter(Boolean).join(" · ")}
        </p>
        {task.next_action && !done && <p className="mt-1 text-sm">Next step: {task.next_action}</p>}
      </div>
      {task.status === "open" && (
        <Link
          href={`/planner/${task.id}?start=5#focus`}
          className="btn btn-sm shrink-0"
          aria-label={`Start ${task.title} with a 5-minute timer`}
          title="Start with a 5-minute timer"
        >
          ▶ Start
        </Link>
      )}
    </li>
  );
}
