"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const MAIN = [
  { href: "/", label: "Today", icon: "☀", tour: "today" },
  { href: "/planner", label: "Plan", icon: "◷", tour: "planner" },
  { href: "/learn", label: "Learn", icon: "❖", tour: "learn" },
  { href: "/companion", label: "Companion", icon: "✧", tour: "companion" },
];

const MORE = [
  { href: "/goals", label: "Goals and vision", icon: "◎", tour: "more-goals" },
  { href: "/habits", label: "Habits", icon: "✦", tour: "more-habits" },
  { href: "/review", label: "Review", icon: "↺", tour: "more-review" },
  { href: "/thoughts", label: "Thoughts", icon: "✎", tour: "more-thoughts" },
  { href: "/settings", label: "Settings", icon: "⚙", tour: "more-settings" },
  { href: "/feedback", label: "Give feedback", icon: "★", tour: "more-feedback" },
];

export function Nav({ missed, signOut }: { missed: number; signOut: React.ReactNode }) {
  const path = usePathname();
  const moreRef = useRef<HTMLDetailsElement>(null);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const moreActive = MORE.some((l) => isActive(l.href));

  // Close the More menu after navigating.
  useEffect(() => { if (moreRef.current) moreRef.current.open = false; }, [path]);

  const pill = (active: boolean) =>
    `flex items-center gap-1.5 whitespace-nowrap border-b px-1.5 py-2 transition sm:px-2 ${
      active ? "border-current opacity-100" : "border-transparent opacity-70 hover:opacity-100"
    }`;

  return (
    <nav className="-mx-1 flex items-center gap-1 pb-2 text-[0.66rem] font-semibold uppercase tracking-[0.08em] sm:gap-3 sm:tracking-[0.16em]">
      {MAIN.map((l) => (
        <Link key={l.href} href={l.href} data-tour={l.tour} className={pill(isActive(l.href))}>
          <span aria-hidden className="hidden sm:inline">{l.icon}</span>
          {l.label}
        </Link>
      ))}
      <details ref={moreRef} className="relative" data-more-menu data-tour="more">
        <summary className={`${pill(moreActive)} cursor-pointer list-none`}>
          More{missed > 0 && <span className="ml-0.5 rounded-full bg-[var(--warn)] px-1.5 text-xs text-[#f7f1ea]">{missed}</span>} ▾
        </summary>
        <div className="panel-light absolute right-0 z-20 mt-2 w-60 rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-2 text-sm normal-case tracking-normal text-[var(--foreground)] shadow-lg">
          {MORE.map((l) => (
            <Link key={l.href} href={l.href} data-tour={l.tour} className={`flex items-center gap-2 px-3 py-2 ${isActive(l.href) ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--accent-soft)]"}`}>
              <span aria-hidden className="w-4 text-center">{l.icon}</span>
              {l.label}
              {l.href === "/review" && missed > 0 && <span className="ml-auto rounded-full bg-[var(--warn)] px-1.5 text-xs text-[#f7f1ea]">{missed}</span>}
            </Link>
          ))}
          <div className="mt-1 border-t border-[var(--line)] pt-1">{signOut}</div>
        </div>
      </details>
    </nav>
  );
}
