"use client";

import Link from "next/link";
import { useState } from "react";

type Panel = { id: string; label: string; title: string; text: string; note?: string; href?: string; cta?: string };

/** One small card with tabs, instead of several separate inspiration cards. */
export function InspirationTabs({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(panels[0]?.id);
  const p = panels.find((x) => x.id === active) ?? panels[0];
  if (!p) return null;
  return (
    <section className="card">
      <div className="flex gap-1 rounded-full bg-[var(--accent-soft)] p-1 text-sm font-semibold" role="tablist">
        {panels.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === p.id}
            onClick={() => setActive(x.id)}
            className={`flex-1 rounded-full px-3 py-1.5 transition ${x.id === p.id ? "bg-[var(--surface-solid)] shadow" : "muted"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <div className="text-xs font-semibold uppercase tracking-wider muted">{p.title}</div>
        <p className="mt-2 font-serif text-lg leading-relaxed">{p.text}</p>
        {p.note && <p className="mt-2 text-sm muted">{p.note}</p>}
        {p.href && <Link href={p.href} className="mt-3 inline-block text-sm font-semibold text-[var(--accent)] hover:underline">{p.cta ?? "More"} →</Link>}
      </div>
    </section>
  );
}
