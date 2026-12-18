"use client";

import { useEffect, useRef, useState } from "react";
import { notify } from "./pwa";

const PRESETS = [
  { label: "5-min start", mins: 5 },
  { label: "25-min focus", mins: 25 },
  { label: "50-min deep", mins: 50 },
];

/**
 * Saved in localStorage so a session survives leaving the page or a reload.
 * While running, time is worked out from `endAt`, so it stays right when the
 * browser slows timers down (background tab, locked phone).
 */
type Saved = { total: number; left: number; endAt: number | null; distractions: string[] };

const keyFor = (taskId?: number) => `lhq_focus_${taskId ?? "today"}`;
const secondsLeft = (endAt: number) => Math.max(0, Math.ceil((endAt - Date.now()) / 1000));

function load(key: string): Saved | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    if (typeof s.total !== "number" || typeof s.left !== "number") return null;
    return { total: s.total, left: s.left, endAt: typeof s.endAt === "number" ? s.endAt : null, distractions: Array.isArray(s.distractions) ? s.distractions : [] };
  } catch {
    return null;
  }
}

export function FocusTimer({ taskId, title, step, autoStart = false }: { taskId?: number; title?: string; step?: string | null; autoStart?: boolean }) {
  const key = keyFor(taskId);
  const [total, setTotal] = useState(5 * 60);
  const [left, setLeft] = useState(5 * 60); // seconds left while paused
  const [endAt, setEndAt] = useState<number | null>(null); // ms timestamp while running
  const [now, setNow] = useState(0); // clock reading, refreshed while running
  const [distractions, setDistractions] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const notified = useRef(false);

  // Restore a saved session (or start one when asked via ?start=5).
  useEffect(() => {
    const id = setTimeout(() => {
      const s = load(key);
      setNow(Date.now());
      const fresh = !s || (s.endAt === null && (s.left === s.total || s.left === 0));
      if (autoStart && fresh) {
        setTotal(5 * 60);
        setLeft(5 * 60);
        setEndAt(Date.now() + 5 * 60 * 1000);
        setDistractions(s?.distractions ?? []);
      } else if (s) {
        setTotal(s.total);
        setLeft(s.left);
        setEndAt(s.endAt);
        setDistractions(s.distractions);
        // A session that ended while the page was closed doesn't alert again later.
        if (s.endAt !== null && s.endAt < Date.now() - 60_000) notified.current = true;
      }
      setReady(true);
    }, 0);
    return () => clearTimeout(id);
  }, [key, autoStart]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify({ total, left, endAt, distractions } satisfies Saved));
    } catch {}
  }, [ready, key, total, left, endAt, distractions]);

  const remaining = endAt !== null ? Math.min(total, Math.max(0, Math.ceil((endAt - now) / 1000))) : left;
  const running = endAt !== null && remaining > 0;
  const finished = remaining === 0;

  useEffect(() => {
    if (endAt === null) return;
    const tick = () => {
      setNow(Date.now());
      if (secondsLeft(endAt) === 0) {
        setEndAt(null);
        setLeft(0);
        if (!notified.current) {
          notified.current = true;
          document.title = "Time's up · My Life HQ";
          notify("Focus session complete", "Nice work. Take a short break, then log your progress.");
        }
      }
    };
    const id = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, [endAt]);

  function setPreset(mins: number) {
    setEndAt(null);
    setTotal(mins * 60);
    setLeft(mins * 60);
    notified.current = false;
  }

  function toggle() {
    if (running && endAt !== null) {
      setLeft(secondsLeft(endAt));
      setEndAt(null);
    } else if (!finished) {
      notified.current = false;
      const t = Date.now();
      setNow(t);
      setEndAt(t + left * 1000);
    }
  }

  function reset() {
    setEndAt(null);
    setLeft(total);
    notified.current = false;
  }

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const pct = total ? ((total - remaining) / total) * 100 : 0;

  return (
    <div className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h2 flex items-center gap-2.5"><span className="icon-badge" style={{ background: "var(--tone-2)" }}>◷</span>Focus session</h2>
        <div className="flex gap-1">
          {PRESETS.map((p) => (
            <button key={p.mins} className="btn btn-sm" onClick={() => setPreset(p.mins)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>
      {title ? (
        <p className="mt-1 text-sm">
          Working on <b>{title}</b>{step ? <> · first step: {step}</> : null}
        </p>
      ) : (
        <p className="mt-1 text-sm muted">Not feeling it? Commit to five minutes only. Starting is the hard part.</p>
      )}
      <div className="mt-4 flex items-center gap-4">
        <span className="grad-text font-mono text-5xl font-bold tabular-nums">{mm}:{ss}</span>
        <button className="btn btn-primary" onClick={toggle} disabled={finished}>
          {finished ? "Done" : running ? "Pause" : left === total ? "Start" : "Resume"}
        </button>
        <button className="btn" onClick={reset}>Reset</button>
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
        <>
          <ul className="mt-2 list-disc pl-5 text-sm muted">
            {distractions.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
          <button className="mt-1 text-xs muted hover:text-[var(--accent)]" onClick={() => setDistractions([])}>Clear parked notes</button>
        </>
      )}
    </div>
  );
}
