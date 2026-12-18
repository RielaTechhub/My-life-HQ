import Link from "next/link";
import { Nav } from "@/components/nav";
import { missedTasks } from "@/lib/data";
import { today } from "@/lib/dates";
import { logout } from "@/app/login/actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tour, TourButton } from "@/components/tour";

export default async function HqLayout({ children }: LayoutProps<"/">) {
  const missed = await missedTasks(await today());
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-16 sm:px-6">
      <header className="sticky top-0 z-10 -mx-4 mb-8 border-b border-[var(--line)] bg-[var(--background)]/75 px-4 pt-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="icon-badge bg-[image:var(--grad)] font-serif text-sm font-bold shadow-md">HQ</span>
            <span className="hidden whitespace-nowrap font-serif text-xl font-semibold min-[440px]:inline">My Life <span className="grad-text">HQ</span></span>
          </Link>
          <div className="flex items-center gap-3 whitespace-nowrap text-sm font-medium sm:gap-4">
            <TourButton />
            <span data-tour="theme" className="inline-flex"><ThemeToggle /></span>
            <Link href="/settings" data-tour="settings" className="muted hover:text-[var(--accent)]">Settings</Link>
            <form action={logout}>
              <button className="muted hover:text-[var(--accent)]">Sign out</button>
            </form>
          </div>
        </div>
        <Nav missed={missed.length} />
      </header>
      <main className="flex-1">{children}</main>
      <Tour />
      <footer className="mt-12 text-center text-xs muted">Start small. Use it honestly. Let it earn its place.</footer>
    </div>
  );
}
