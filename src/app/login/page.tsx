import { PILLARS } from "@/lib/pillars";
import { LoginForm } from "./form";
import { ThemeToggle } from "@/components/theme-toggle";
import { getSetting } from "@/lib/db";

export const metadata = { title: "Sign in · My Life HQ" };

export default async function LoginPage() {
  const [signupsOpen, invite] = await Promise.all([getSetting<boolean>("signups_open", true), getSetting<string>("invite_code", "")]);
  return (
    <main className="relative flex flex-1 items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4"><ThemeToggle /></div>
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)] backdrop-blur md:grid-cols-[1.1fr_1fr]">
        <section className="card-grad !rounded-none !p-8 sm:!p-10">
          <div className="relative z-[1]">
            <span className="icon-badge !h-12 !w-12 bg-white/20 font-serif text-lg font-bold">HQ</span>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Live with intention.<br />Grow every day.
            </h1>
            <p className="mt-4 max-w-md text-[#f7f1ea]/85">
              Your private command centre for planning, accountability, learning and reflection, built around your real life.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PILLARS.map((p) => (
                <li key={p.id} className="rounded-2xl bg-white/15 px-3 py-2.5 text-sm font-semibold backdrop-blur">
                  <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full ring-2 ring-white/60" style={{ background: p.color }} />
                  {p.name}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="flex flex-col justify-center p-8 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">Private · your own space</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold">Welcome to My Life HQ</h2>
          <p className="mt-2 muted">Keep your promises to yourself, recover when life interrupts, and turn what you learn into how you live.</p>
          <LoginForm signupsOpen={signupsOpen} needsCode={!!invite} />
        </section>
      </div>
    </main>
  );
}
