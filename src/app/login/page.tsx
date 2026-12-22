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
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] md:grid-cols-[1.1fr_1fr]">
        <section className="card-grad flex flex-col justify-center !rounded-none !p-8 text-center sm:!p-12">
          <p className="font-serif text-2xl font-semibold text-[var(--heading)]">My Life HQ <span aria-hidden className="text-base text-[var(--champagne)]">✦</span></p>
          <h1 className="mt-10 font-serif text-4xl sm:text-6xl">Live with intention</h1>
          <p className="tagline mt-2 text-2xl opacity-90 sm:text-3xl">&amp; grow every day</p>
          <p className="mx-auto mt-6 max-w-sm text-sm opacity-80">
            Your private space to plan your day, build good habits, learn something new and stay close to what matters.
          </p>
          <div className="beige-band !rounded-none -mx-8 mt-10 flex flex-wrap justify-center gap-x-5 gap-y-1 px-6 py-3 font-serif text-sm font-semibold sm:-mx-12">
            {PILLARS.map((p) => <span key={p.id}>{p.name}</span>)}
          </div>
        </section>
        <section className="panel-light flex flex-col justify-center bg-[var(--surface)] p-8 sm:p-10">
          <p className="eyebrow muted">Private · your own space</p>
          <h2 className="h2 mt-2 !text-3xl">Welcome</h2>
          <p className="tagline mt-2 muted">Keep your promises to yourself, recover when life interrupts, and turn what you learn into how you live.</p>
          <LoginForm signupsOpen={signupsOpen} needsCode={!!invite} />
        </section>
      </div>
    </main>
  );
}
