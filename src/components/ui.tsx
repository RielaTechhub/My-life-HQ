import Link from "next/link";
import { PILLARS, pillar } from "@/lib/pillars";
import type { Goal } from "@/lib/data";

export function PillarChip({ id }: { id: string | null | undefined }) {
  const p = pillar(id);
  if (!p) return null;
  return (
    <span className="chip" style={{ borderColor: p.color + "40", color: p.color, background: p.color + "14" }}>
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
  return <p className="rounded-2xl border border-[var(--line)] bg-[image:var(--grad-soft)] px-4 py-2.5 text-sm font-medium">✨ {text}</p>;
}

export function PageHeader({ title, subtitle, action, icon }: { title: string; subtitle?: string; action?: React.ReactNode; icon?: string }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-start gap-3">
        {icon && <span className="icon-badge mt-1 !h-11 !w-11 bg-[image:var(--grad)] !text-xl shadow-lg">{icon}</span>}
        <div>
          <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1 muted">{subtitle}</p>}
        </div>
      </div>
      {action}
    </header>
  );
}

export function Empty({ children, href, cta }: { children: React.ReactNode; href?: string; cta?: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--surface)] p-5 text-sm muted">
      {children}
      {href && cta && (
        <Link href={href} className="ml-1 underline underline-offset-2">{cta}</Link>
      )}
    </div>
  );
}

export function Stat({ label, value, hint, color = "#6d4aff" }: { label: string; value: string; hint?: string; color?: string }) {
  return (
    <div className="card !p-4 relative overflow-hidden">
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: color }} />
      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color }}>{label}</p>
      <p className="mt-1 font-serif text-3xl font-semibold">{value}</p>
      {hint && <p className="mt-1 text-xs muted">{hint}</p>}
    </div>
  );
}

export function SectionTitle({ icon, color, children, aside }: { icon: string; color: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="h2 flex items-center gap-2.5">
        <span className="icon-badge" style={{ background: color }}>{icon}</span>
        {children}
      </h2>
      {aside}
    </div>
  );
}
