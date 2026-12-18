import { changePassword, saveAiAccess } from "../actions";
import { getAiAccess } from "@/lib/ai-context";
import { getTimeZone } from "@/lib/dates";
import { Notice, PageHeader } from "@/components/ui";
import { DeviceSettings } from "@/components/device-settings";
import { ReplayTour } from "@/components/tour";

export const metadata = { title: "Settings · My Life HQ" };

const AREAS = [
  { id: "tasks", label: "Tasks, missed tasks and follow-through stats" },
  { id: "goals", label: "Goals" },
  { id: "habits", label: "Habits" },
  { id: "thoughts", label: "Captured thoughts" },
  { id: "reviews", label: "Daily reviews and lessons" },
] as const;

export default async function Settings({ searchParams }: PageProps<"/settings">) {
  const sp = await searchParams;
  const access = await getAiAccess();
  const tz = await getTimeZone();
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader icon="⚙" title="Settings" />
      <Notice text={sp.notice} />
      <ReplayTour />
      <DeviceSettings />
      <section className="card">
        <h2 className="h2">What the AI companion may see</h2>
        <p className="mt-1 text-sm muted">Only ticked areas are shared with the companion, as a short snapshot, when you send a message.</p>
        <form action={saveAiAccess} className="mt-3 space-y-2">
          {AREAS.map((a) => (
            <label key={a.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name={a.id} defaultChecked={access[a.id]} /> {a.label}
            </label>
          ))}
          <button className="btn btn-primary mt-2">Save permissions</button>
        </form>
      </section>
      <section className="card">
        <h2 className="h2">Password</h2>
        <form action={changePassword} className="mt-3 grid gap-2 sm:grid-cols-2">
          <input type="password" name="current" required placeholder="Current password" className="input" autoComplete="current-password" />
          <input type="password" name="next" required minLength={10} placeholder="New password (10+ characters)" className="input" autoComplete="new-password" />
          <button className="btn sm:col-span-2">Change password</button>
        </form>
      </section>
      <section className="card">
        <h2 className="h2">Your data</h2>
        <p className="mt-1 text-sm muted">Download everything you have stored as a JSON file.</p>
        <a href="/api/export" className="btn mt-3">Export my data</a>
        <p className="mt-4 text-sm muted">Time zone: {tz} (picked up from your browser when you sign in).</p>
      </section>
    </div>
  );
}
