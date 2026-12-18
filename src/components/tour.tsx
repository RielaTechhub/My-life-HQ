"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { PILLARS } from "@/lib/pillars";

const DONE_KEY = "lhq_tour_done";
const OPEN_EVENT = "lhq:tour";

/** Opens the welcome animation and tour from anywhere (Settings, the ? button). */
export function startTour() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Step = { target?: string; icon: string; title: string; body: string; tip?: string };

const STEPS: Step[] = [
  {
    target: "today", icon: "☀", title: "Today: your home base",
    body: "Each morning starts here. You'll see where you're heading (your vision), your top priorities, a quote of the day, a Bible verse with its meaning and a study question, and how balanced your week is across the six pillars.",
    tip: "Pick no more than 3 major priorities a day. Focus beats a long list.",
  },
  {
    target: "planner", icon: "◷", title: "Planner: plan your days",
    body: "Add tasks for a day, give each one a pillar and mark the big ones as major priorities. Open a task to break it into steps or run a focus timer.",
    tip: "Not sure when? Put it in Someday and plan it later.",
  },
  {
    target: "goals", icon: "◎", title: "Goals: where you're heading",
    body: "Write your life vision, then set goals from long-term down to this week across the six pillars. For each goal, describe where you want to be when it's achieved. You'll be reminded of it every day.",
  },
  {
    target: "habits", icon: "✦", title: "Habits: small daily wins",
    body: "Add the habits you want to build and tick them off each day. Your streaks grow as you stay consistent.",
  },
  {
    target: "review", icon: "↺", title: "Review: no silent rollover",
    body: "Missed tasks don't quietly move to tomorrow. They wait here until you decide: reschedule, break it down, cancel or excuse. End the day with a short reflection.",
    tip: "The number on this tab shows how many tasks need your decision.",
  },
  {
    target: "learn", icon: "❖", title: "Learn: grow your mind",
    body: "Every day you get a new word with its meaning, a short lesson, and things worth knowing about science, history, politics, money, society and more. Then test yourself with quizzes. Your scores are saved.",
    tip: "Try today's quiz: it only takes two minutes.",
  },
  {
    target: "thoughts", icon: "✎", title: "Thoughts: clear your mind",
    body: "Jot down ideas, worries and insights the moment they come. Sort them later, flag the important ones, or turn one into a task with one tap.",
  },
  {
    target: "companion", icon: "✧", title: "Companion: your AI mentor",
    body: "Talk through your day, plan, reflect or ask for encouragement. Tap the mic to speak instead of typing, and tap 🔊 Listen to hear the answer in a natural voice.",
    tip: "Turn on \u201cRead answers aloud\u201d to hear every reply automatically.",
  },
  {
    target: "theme", icon: "☾", title: "Light or dark",
    body: "Switch between the warm ivory light mode and the deep cherry dark mode whenever you like.",
  },
  {
    target: "settings", icon: "⚙", title: "Settings: make it yours",
    body: "Install My Life HQ on your phone's home screen, turn on notifications, choose what the companion may see and change your password. You can replay this tour from here too.",
  },
];

type Phase = "closed" | "intro" | "steps" | "outro";
type Rect = { top: number; left: number; width: number; height: number };

export function Tour() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [vw, setVw] = useState(1024);

  // First visit: show automatically. Later: only when asked.
  useEffect(() => {
    const t = setTimeout(() => {
      if (localStorage.getItem(DONE_KEY) !== "1") setPhase("intro");
    }, 600);
    const open = () => { setI(0); setPhase("intro"); };
    window.addEventListener(OPEN_EVENT, open);
    return () => { clearTimeout(t); window.removeEventListener(OPEN_EVENT, open); };
  }, []);

  const finish = useCallback(() => {
    localStorage.setItem(DONE_KEY, "1");
    setPhase("closed");
    setRect(null);
  }, []);

  const step = STEPS[i];

  // Find and spotlight the element for the current step.
  useLayoutEffect(() => {
    if (phase !== "steps") return;
    const el = step?.target ? document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`) : null;
    const measure = () => {
      setVw(window.innerWidth);
      if (!el) { setRect(null); return; }
      const r = el.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    measure();
    const t = setTimeout(measure, 350); // after smooth scrolling settles
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); };
  }, [phase, step]);

  useEffect(() => {
    if (phase === "closed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
      if (phase === "steps" && e.key === "ArrowRight") next();
      if (phase === "steps" && e.key === "ArrowLeft") setI((n) => Math.max(0, n - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function next() {
    if (i < STEPS.length - 1) setI(i + 1);
    else { setPhase("outro"); setRect(null); }
  }

  if (phase === "closed") return null;

  if (phase === "intro" || phase === "outro") {
    const intro = phase === "intro";
    return (
      <div className="tour-backdrop fixed inset-0 z-50 grid place-items-center bg-[#2a0612]/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={intro ? "Welcome" : "Tour complete"}>
        <div className="tour-pop card relative w-full max-w-md overflow-hidden p-8 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[image:var(--grad-soft)] opacity-70" />
          {!intro && <Confetti />}
          <div className="relative mx-auto mb-6 grid h-40 w-40 place-items-center">
            <div className="tour-orbit absolute inset-0">
              {PILLARS.map((p, n) => (
                <span
                  key={p.id}
                  className="absolute left-1/2 top-1/2 h-4 w-4 rounded-full shadow"
                  style={{ background: p.color, transform: `rotate(${n * 60}deg) translate(68px) rotate(-${n * 60}deg)`, margin: "-8px" }}
                />
              ))}
            </div>
            <div className="tour-pulse absolute h-24 w-24 rounded-[28px] bg-[image:var(--grad)] opacity-40" />
            <div className="tour-logo relative grid h-24 w-24 place-items-center rounded-[28px] bg-[image:var(--grad)] font-serif text-3xl font-bold text-[var(--on-grad)] shadow-[var(--btn-shadow)]">
              {intro ? "HQ" : "✓"}
            </div>
          </div>
          <h2 className="tour-rise relative font-serif text-3xl font-semibold" style={{ animationDelay: ".35s" }}>
            {intro ? <>Welcome to My Life <span className="grad-text">HQ</span></> : <>You&apos;re all <span className="grad-text">set</span></>}
          </h2>
          <p className="tour-rise relative mt-3 muted" style={{ animationDelay: ".55s" }}>
            {intro
              ? "Your private space to plan your days, grow across six pillars of life and stay honest with yourself. Let me show you around. It takes about a minute."
              : "Start small: choose today's 3 priorities in the Planner, tick a habit and say hello to your Companion. You can replay this tour any time from Settings or the ? button."}
          </p>
          <div className="tour-rise relative mt-7 flex justify-center gap-3" style={{ animationDelay: ".75s" }}>
            {intro ? (
              <>
                <button className="btn" onClick={finish}>Skip</button>
                <button className="btn btn-primary" autoFocus onClick={() => { setI(0); setPhase("steps"); }}>Show me around →</button>
              </>
            ) : (
              <button className="btn btn-primary" autoFocus onClick={finish}>Let&apos;s begin</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Step card placement: below the highlighted element, kept on screen.
  const pad = 8;
  const cardW = Math.min(360, vw - 24);
  const cardStyle: React.CSSProperties = rect
    ? {
        top: rect.top + rect.height + pad + 14,
        left: Math.max(12, Math.min(rect.left + rect.width / 2 - cardW / 2, vw - cardW - 12)),
        width: cardW,
      }
    : { top: "50%", left: "50%", width: cardW, transform: "translate(-50%,-50%)" };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Tour step ${i + 1} of ${STEPS.length}`}>
      {rect ? (
        <div
          className="tour-spot pointer-events-none fixed rounded-2xl"
          style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }}
        />
      ) : (
        <div className="fixed inset-0 bg-[#2a0612]/70" />
      )}
      <div className="fixed inset-0" onClick={next} aria-hidden />
      <div key={i} className="tour-pop card fixed p-5" style={cardStyle}>
        <div className="flex items-center gap-3">
          <span className="icon-badge bg-[image:var(--grad)] text-lg">{step.icon}</span>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider muted">Step {i + 1} of {STEPS.length}</div>
            <h3 className="font-serif text-xl font-semibold">{step.title}</h3>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{step.body}</p>
        {step.tip && <p className="mt-3 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-sm"><b>Tip:</b> {step.tip}</p>}
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
          <div className="h-full rounded-full bg-[image:var(--grad)] transition-all duration-500" style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button className="text-sm muted hover:text-[var(--accent)]" onClick={finish}>Skip tour</button>
          <div className="flex gap-2">
            {i > 0 && <button className="btn btn-sm" onClick={() => setI(i - 1)}>Back</button>}
            <button className="btn btn-primary btn-sm" autoFocus onClick={next}>{i === STEPS.length - 1 ? "Finish" : "Next →"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Confetti() {
  const colors = ["#670626", "#b83a5e", "#b8843f", "#5d7656", "#4a6688", "#7b3f73", "#f7f1ea"];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {Array.from({ length: 28 }, (_, n) => (
        <span
          key={n}
          className="tour-confetti absolute top-0 h-2.5 w-1.5 rounded-sm"
          style={{
            left: `${(n * 37) % 100}%`,
            background: colors[n % colors.length],
            animationDelay: `${(n % 7) * 0.12}s`,
            animationDuration: `${1.8 + (n % 5) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}

/** A small round "?" button that replays the tour. */
export function TourButton() {
  return (
    <button
      type="button"
      onClick={startTour}
      aria-label="Show the app tour"
      title="How to use My Life HQ"
      className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-solid)] font-bold text-[var(--accent)] transition hover:scale-105"
    >
      ?
    </button>
  );
}

/** Replay button for the Settings page. */
export function ReplayTour() {
  return (
    <section className="card">
      <h2 className="h2">How to use the app</h2>
      <p className="mt-1 text-sm muted">Watch the welcome animation and the guided tour again.</p>
      <button type="button" className="btn btn-primary mt-3" onClick={() => { window.scrollTo({ top: 0 }); startTour(); }}>▶ Replay the tour</button>
    </section>
  );
}
