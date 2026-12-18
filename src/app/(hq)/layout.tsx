import Link from "next/link";
import { Nav } from "@/components/nav";
import { missedTasks } from "@/lib/data";
import { today } from "@/lib/dates";
import { logout } from "@/app/login/actions";

export default async function HqLayout({ children }: LayoutProps<"/">) {
  const missed = await missedTasks(await today());
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-16 sm:px-6">
      <header className="sticky top-0 z-10 -mx-4 mb-6 border-b border-[var(--line)] bg-[var(--background)]/90 px-4 pt-4 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl">My Life HQ</Link>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/settings" className="muted hover:underline">Settings</Link>
            <form action={logout}>
              <button className="muted hover:underline">Sign out</button>
            </form>
          </div>
        </div>
        <Nav missed={missed.length} />
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
