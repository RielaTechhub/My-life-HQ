import { changePassword, saveAiAccess } from "../actions";
import { getAiAccess } from "@/lib/ai-context";
import { getTimeZone } from "@/lib/dates";
import { Notice, PageHeader } from "@/components/ui";
import { DeviceSettings } from "@/components/device-settings";
import { ReplayTour } from "@/components/tour";
import { CompanionSettings } from "@/components/companion/settings-section";
import { myCompanion } from "@/lib/companion-server";
import { cookies } from "next/headers";
import { currentUser } from "@/lib/auth";
import { getSetting, q } from "@/lib/db";
import { removeMember, resetMemberPassword, saveMyName, saveSignupSettings } from "../admin-actions";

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
  const me = await currentUser();
  const look = await myCompanion();
  const flash = (await cookies()).get("lhq_flash")?.value;
  const [members, signupsOpen, invite] = me.is_admin
    ? await Promise.all([
        q<{ id: number; name: string | null; email: string | null; created_at: string; is_admin: boolean }>("SELECT id, name, email, created_at::date::text AS created_at, is_admin FROM users ORDER BY id"),
        getSetting<boolean>("signups_open", true),
        getSetting<string>("invite_code", ""),
      ])
    : [[], true, ""];
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader icon="⚙" title="Settings" />
      <Notice text={sp.notice} />
      <section className="card">
        <h2 className="h2">Your account</h2>
        <p className="mt-1 text-sm muted">Signed in as {me.email ?? "(no email yet)"}</p>
        <form action={saveMyName} className="mt-3 flex gap-2">
          <input name="name" defaultValue={me.name ?? ""} placeholder="Your name" className="input" />
          <button className="btn">Save</button>
        </form>
      </section>
      <CompanionSettings look={look} />
      {me.is_admin && (
        <section className="card" id="members">
          <h2 className="h2">Members</h2>
          <p className="mt-1 text-sm muted">Everyone has their own private space; you can&apos;t see their goals, tasks or notes, and they can&apos;t see yours. AI and voice usage from all members runs on your AI Gateway and Google AI keys.</p>
          {flash && <p className="mt-3 rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3 text-sm font-medium">{flash}</p>}
          <form action={saveSignupSettings} className="mt-4 space-y-2 rounded-xl border border-[var(--line)] p-3">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="open" defaultChecked={signupsOpen} /> Allow new people to create accounts</label>
            <label className="block text-sm">Invite code (optional: leave empty to let anyone with the link sign up)
              <input name="code" defaultValue={invite} className="input mt-1" placeholder="e.g. grow2027" autoComplete="off" />
            </label>
            <button className="btn btn-sm">Save sign-up settings</button>
          </form>
          <ul className="mt-4 divide-y divide-[var(--line)]">
            {members.map((m) => (
              <li key={m.id} className="py-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <b>{m.name ?? "Unnamed"}</b> <span className="muted">{m.email ?? "(email not set)"}</span>
                  {m.is_admin && <span className="chip">Admin</span>}
                  <span className="muted text-xs">joined {m.created_at}</span>
                </div>
                {m.id !== me.id && (
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <form action={resetMemberPassword}><input type="hidden" name="id" value={m.id} /><button className="btn btn-sm">Reset password</button></form>
                    {!m.is_admin && (
                      <form action={removeMember} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={m.id} />
                        <label className="flex items-center gap-1 text-xs muted"><input type="checkbox" name="confirm" /> confirm</label>
                        <button className="btn btn-sm !text-red-700">Remove member and their data</button>
                      </form>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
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
