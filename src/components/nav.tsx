"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Today", icon: "☀", tour: "today" },
  { href: "/planner", tour: "planner", label: "Planner", icon: "◷" },
  { href: "/goals", tour: "goals", label: "Goals", icon: "◎" },
  { href: "/habits", tour: "habits", label: "Habits", icon: "✦" },
  { href: "/review", tour: "review", label: "Review", icon: "↺" },
  { href: "/learn", tour: "learn", label: "Learn", icon: "❖" },
  { href: "/thoughts", tour: "thoughts", label: "Thoughts", icon: "✎" },
  { href: "/companion", tour: "companion", label: "Companion", icon: "✧" },
];

export function Nav({ missed }: { missed: number }) {
  const path = usePathname();
  return (
    <nav className="-mx-1 flex gap-1.5 overflow-x-auto pb-3 text-sm font-semibold">
      {LINKS.map((l) => {
        const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            data-tour={l.tour}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 transition ${
              active
                ? "bg-[image:var(--grad)] text-[var(--on-grad)] shadow-[var(--btn-shadow)]"
                : "text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--foreground)]"
            }`}
          >
            <span aria-hidden>{l.icon}</span>
            {l.label}
            {l.href === "/review" && missed > 0 && (
              <span className={`ml-0.5 rounded-full px-1.5 text-xs ${active ? "bg-white/25" : "bg-[var(--warn)] text-[#f7f1ea]"}`}>{missed}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
