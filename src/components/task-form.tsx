import type { Goal, Task } from "@/lib/data";
import { GoalSelect, PillarSelect } from "./ui";

export function TaskFields({ goals, task, defaultDue }: { goals: Goal[]; task?: Task; defaultDue?: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label">Task</label>
        <input name="title" required className="input" defaultValue={task?.title} placeholder="What needs doing?" />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Next action (the very first concrete step)</label>
        <input name="next_action" className="input" defaultValue={task?.next_action ?? ""} />
      </div>
      <div>
        <label className="label">Due date</label>
        <input name="due_date" type="date" className="input" defaultValue={task ? task.due_date ?? "" : defaultDue} />
      </div>
      <div>
        <label className="label">Priority</label>
        <select name="priority" className="input" defaultValue={task?.priority ?? "secondary"}>
          <option value="major">Major (max 3 a day)</option>
          <option value="secondary">Secondary</option>
        </select>
      </div>
      <div>
        <label className="label">Start time</label>
        <input name="start_time" type="time" className="input" defaultValue={task?.start_time ?? ""} />
      </div>
      <div>
        <label className="label">Realistic duration (minutes)</label>
        <input name="duration_min" type="number" min={5} step={5} className="input" defaultValue={task?.duration_min ?? ""} />
      </div>
      <div>
        <label className="label">Pillar</label>
        <PillarSelect defaultValue={task?.pillar} />
      </div>
      <div>
        <label className="label">Goal</label>
        <GoalSelect goals={goals} defaultValue={task?.goal_id} />
      </div>
      <div className="sm:col-span-2">
        <label className="label">Notes</label>
        <textarea name="notes" rows={3} className="input" defaultValue={task?.notes ?? ""} />
      </div>
    </div>
  );
}
