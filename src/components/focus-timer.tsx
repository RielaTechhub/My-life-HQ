"use client";

import { useEffect, useRef, useState } from "react";
import { notify } from "./pwa";

const PRESETS = [
  { label: "5-min start", mins: 5 },
  { label: "25-min focus", mins: 25 },
  { label: "50-min deep", mins: 50 },
];

export function FocusTimer() {
  const [total, setTotal] = useState(5 * 60);
  const [left, setLeft] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [distractions, setDistractions] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  const finished = left === 0;

  useEffect(() => {
    if (!running || finished) return;
    tick.current = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => {
      if (tick.current) clearInterval(tick.current);
    };
  }, [running, finished]);

  useEffect(() => {
    if (finished && running) {
      document.title = "Time's up · My Life HQ";
      notify("Focus session complete", "Nice work. Take a short break, then log your progress.");
    }
  }, [finished, running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pct = total ? ((total - left) / total) * 100 : 0;

  return (
    <div className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h2 flex items-center gap-2.5"><span className="icon-badge" style={{ background: "var(--tone-2)" }}>◷</span>Focus session</h2>
        <div className="flex gap-1">
          {PRESETS.map((p) => (
            <button
              key={p.mins}
              className="btn btn-sm"
              onClick={() => { setRunning(false); setTotal(p.mins * 60); setLeft(p.mins * 60); }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1 text-sm muted">Not feeling it? Commit to five minutes only. Starting is the hard part.</p>
      <div className="mt-4 flex items-center gap-4">
        <span className="grad-text font-mono text-5xl font-bold tabular-nums">{mm}:{ss}</span>
        <button className="btn btn-primary" onClick={() => setRunning((r) => !r)} disabled={finished}>
          {finished ? "Done" : running ? "Pause" : left === total ? "Start" : "Resume"}
        </button>
        <button className="btn" onClick={() => { setRunning(false); setLeft(total); }}>Reset</button>
      </div>
      <div className="mt-3 h-2.5 rounded-full bg-[var(--line)]">
        <div className="h-2.5 rounded-full bg-[image:var(--grad)] transition-all" style={{ width: `${pct}%` }} />
      </div>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => { e.preventDefault(); if (note.trim()) { setDistractions((d) => [...d, note.trim()]); setNote(""); } }}
      >
        <input className="input" placeholder="Distraction note (park it, keep going)" value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="btn">Park</button>
      </form>
      {distractions.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-sm muted">
          {distractions.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      )}
    </div>
  );
}
