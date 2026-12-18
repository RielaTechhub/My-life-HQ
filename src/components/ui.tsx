import Link from "next/link";
import { PILLARS, pillar } from "@/lib/pillars";
import type { Goal } from "@/lib/data";

export function PillarChip({ id }: { id: string | null | undefined }) {
  const p = pillar(id);
  if (!p) return null;
  return (
    <span className="chip" style={{ borderColor: p.color + "55", color: p.color }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />
      {p.name}
    </span>
  );
}

export function PillarSelect({ name = "pillar", defaultValue, required }: { name?: string; defaultValue?: string | null; required?: boolean }) {
  return (
    <select name={name} defaultValue={defaultValue ?? ""} className="input" required={required}>
      <option value="">{required ? "Choose a pillar" : "No pillar"}</option>
      {PILLARS.map((p) => (
        <option key={p.id} value={p.id}>{p.name}</option>
      ))}
    </select>
  );
}

export function GoalSelect({ goals, defaultValue }: { goals: Goal[]; defaultValue?: number | null }) {
  return (
    <select name="goal_id" defaultValue={defaultValue ?? ""} className="input">
      <option value="">No goal</option>
      {goals.map((g) => (
        <option key={g.id} value={g.id}>{g.title}</option>
      ))}
    </select>
  );
}

export function Notice({ text }: { text?: string | string[] }) {
  if (!text || Array.isArray(text)) return null;
  return <p className="rounded-lg border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-2 text-sm">{text}</p>;
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-serif text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export function Empty({ children, href, cta }: { children: React.ReactNode; href?: string; cta?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[var(--line)] p-5 text-sm muted">
      {children}
      {href && cta && (
        <Link href={href} className="ml-1 underline underline-offset-2">{cta}</Link>
      )}
    </div>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="card !p-4">
      <p className="text-xs uppercase tracking-wide muted">{label}</p>
      <p className="mt-1 font-serif text-3xl">{value}</p>
      {hint && <p className="mt-1 text-xs muted">{hint}</p>}
    </div>
  );
}
