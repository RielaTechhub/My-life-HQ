import Link from "next/link";
import { Nav } from "@/components/nav";
import { missedTasks } from "@/lib/data";
import { today } from "@/lib/dates";
import { logout } from "@/app/login/actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { TourButton } from "@/components/tour";
import { CompanionRoot } from "@/components/companion/root";
import { myCompanion } from "@/lib/companion-server";
import { currentUser, getUserSetting } from "@/lib/auth";
import type { Onboarding } from "./companion-actions";

export default async function HqLayout({ children }: LayoutProps<"/">) {
  const day = await today();
  const [missed, look, onboarding, me] = await Promise.all([
    missedTasks(day),
    myCompanion(),
    getUserSetting<Onboarding | null>("onboarding", null),
    currentUser(),
  ]);
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-16 sm:px-6">
      <header className="sticky top-0 z-10 -mx-4 mb-6 aurora bg-[var(--hero-bg)] px-4 pt-4 text-[var(--hero-fg)] sm:-mx-6 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="whitespace-nowrap font-serif text-2xl font-semibold text-[var(--heading)]">My Life HQ <span aria-hidden className="text-base text-[var(--champagne)]">✦</span></span>
          </Link>
          <div className="flex items-center gap-3 text-sm font-medium">
            <TourButton />
            <span data-tour="theme" className="inline-flex"><ThemeToggle /></span>
          </div>
        </div>
        <Nav
          missed={missed.length}
          signOut={
            <form action={logout}>
              <button className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-[var(--accent-soft)]"><span aria-hidden className="w-4 text-center">⎋</span>Sign out</button>
            </form>
          }
        />
      </header>
      <main className="flex-1">{children}</main>
      <CompanionRoot initialLook={look} onboarding={onboarding} userName={me.name ?? ""} missed={missed.length} day={day} />
      <footer className="mt-12 text-center text-xs muted">Start small. Use it honestly. Let it earn its place.</footer>
    </div>
  );
}
