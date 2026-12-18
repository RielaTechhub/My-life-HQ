export function ProgressRing({ done, total }: { done: number; total: number }) {
  const pct = total ? done / total : 0;
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative mx-auto h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(247,241,234,0.2)" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke="#f7f1ea" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#f7f1ea]">
        <span className="font-serif text-3xl font-semibold">{total ? Math.round(pct * 100) : 0}%</span>
        <span className="text-xs text-[#f7f1ea]/80">{done}/{total} today</span>
      </div>
    </div>
  );
}
