"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Today" },
  { href: "/planner", label: "Planner" },
  { href: "/goals", label: "Goals" },
  { href: "/habits", label: "Habits" },
  { href: "/review", label: "Review" },
  { href: "/thoughts", label: "Thoughts" },
  { href: "/companion", label: "Companion" },
];

export function Nav({ missed }: { missed: number }) {
  const path = usePathname();
  return (
    <nav className="-mx-1 flex gap-1 overflow-x-auto pb-1 text-sm">
      {LINKS.map((l) => {
        const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 ${active ? "bg-[var(--foreground)] text-[var(--background)]" : "hover:bg-[var(--line)]"}`}
          >
            {l.label}
            {l.href === "/review" && missed > 0 && (
              <span className="ml-1.5 rounded-full bg-[var(--warn)] px-1.5 text-xs text-white">{missed}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
