"use client";

import { useState, useTransition } from "react";
import { saveQuizResult } from "../actions";
import { react } from "@/components/companion/root";
import type { QuizItem } from "@/lib/learning";

type Set = { id: string; label: string; hint: string; pick: (all: QuizItem[]) => QuizItem[] };

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function Quiz({ all, today, categories }: { all: QuizItem[]; today: QuizItem[]; categories: string[] }) {
  const sets: Set[] = [
    { id: "today", label: "Today's quiz", hint: "Today's word, lesson and facts", pick: () => today },
    { id: "mixed", label: "Brain workout", hint: "10 mixed questions", pick: (a) => shuffle(a).slice(0, 10) },
    { id: "vocabulary", label: "Vocabulary", hint: "10 word meanings", pick: (a) => shuffle(a.filter((x) => x.kind === "vocabulary")).slice(0, 10) },
    { id: "knowledge", label: "General knowledge", hint: "10 things you should know", pick: (a) => shuffle(a.filter((x) => x.kind === "knowledge")).slice(0, 10) },
  ];
  const [category, setCategory] = useState("");
  const [setId, setSetId] = useState<string | null>(null);
  const [items, setItems] = useState<QuizItem[]>([]);
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<QuizItem[]>([]);
  const [, startSaving] = useTransition();

  function start(id: string, cat = "") {
    const pool = cat ? shuffle(all.filter((x) => x.category === cat)).slice(0, 10) : sets.find((s) => s.id === id)!.pick(all);
    setSetId(cat ? `category:${cat}` : id);
    setItems(pool.map((x) => {
      // Shuffle answer order so the right answer isn't always in the same place.
      const order = shuffle(x.options.map((_, k) => k));
      return { ...x, options: order.map((k) => x.options[k]), a: order.indexOf(x.a) };
    }));
    setI(0); setChosen(null); setScore(0); setMissed([]);
  }

  function answer(k: number) {
    if (chosen !== null) return;
    setChosen(k);
    if (k === items[i].a) setScore((s) => s + 1);
    else setMissed((m) => [...m, items[i]]);
  }

  function next() {
    if (i + 1 < items.length) { setI(i + 1); setChosen(null); return; }
    const final = score;
    const total = items.length;
    const kind = setId ?? "mixed";
    setI(items.length);
    react(final === total ? "achievement" : "quiz-done");
    startSaving(() => saveQuizResult(kind, final, total));
  }

  if (!setId) {
    return (
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          {sets.map((s) => (
            <button key={s.id} onClick={() => start(s.id)} className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent)]">
              <div className="font-semibold">{s.label}</div>
              <div className="text-xs muted">{s.hint}</div>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Quiz topic">
            <option value="">Or pick a topic…</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="btn" disabled={!category} onClick={() => start("", category)}>Start</button>
        </div>
      </div>
    );
  }

  if (i >= items.length) {
    const pct = Math.round((score / items.length) * 100);
    return (
      <div className="space-y-4 text-center">
        <div className="font-serif text-5xl font-semibold grad-text">{score}/{items.length}</div>
        <p className="muted">{pct === 100 ? "Perfect score. Brilliant!" : pct >= 70 ? "Strong work. Your brain is sharpening." : pct >= 40 ? "Good effort. Review the ones you missed and try again." : "Every quiz teaches you something. Review below and go again."}</p>
        {missed.length > 0 && (
          <div className="space-y-2 text-left">
            <div className="text-sm font-semibold">Review what you missed</div>
            {missed.map((m, k) => (
              <div key={k} className="rounded-xl bg-[var(--accent-soft)] p-3 text-sm">
                <div className="font-medium">{m.q}</div>
                <div className="mt-1">✓ {m.options[m.a]}</div>
                {m.why && <div className="mt-1 text-xs muted">{m.why}</div>}
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-center gap-2">
          <button className="btn" onClick={() => setSetId(null)}>Choose another</button>
          <button className="btn btn-primary" onClick={() => setId && (setId.startsWith("category:") ? start("", setId.slice(9)) : start(setId))}>Go again</button>
        </div>
      </div>
    );
  }

  const item = items[i];
  return (
    <div>
      <div className="flex items-center justify-between text-xs muted">
        <span>Question {i + 1} of {items.length} · {item.category}</span>
        <span>Score {score}</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-[var(--line)]">
        <div className="h-full rounded-full bg-[image:var(--grad)] transition-all" style={{ width: `${(i / items.length) * 100}%` }} />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold">{item.q}</h3>
      <div className="mt-3 grid gap-2">
        {item.options.map((o, k) => {
          const state = chosen === null ? "" : k === item.a ? "!border-green-600 !bg-green-600/10" : k === chosen ? "!border-red-600 !bg-red-600/10" : "opacity-60";
          return (
            <button key={k} onClick={() => answer(k)} disabled={chosen !== null} className={`rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] px-4 py-3 text-left text-sm transition hover:border-[var(--accent)] ${state}`}>
              {o}
            </button>
          );
        })}
      </div>
      {chosen !== null && (
        <div className="mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-sm">
          <b>{chosen === item.a ? "Correct!" : "Not quite."}</b> {item.why}
        </div>
      )}
      <div className="mt-4 flex justify-between">
        <button className="text-sm muted hover:text-[var(--accent)]" onClick={() => setSetId(null)}>Quit</button>
        {chosen !== null && <button className="btn btn-primary btn-sm" onClick={next}>{i + 1 < items.length ? "Next →" : "See my score"}</button>}
      </div>
    </div>
  );
}
