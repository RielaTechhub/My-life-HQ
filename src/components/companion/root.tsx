"use client";

import { useChat } from "@ai-sdk/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Avatar } from "./avatar";
import { CompanionEditor } from "./editor";
import { saveCompanion, saveOnboarding, type Onboarding } from "@/app/(hq)/companion-actions";
import Link from "next/link";
import { REACTIONS, PRESETS, type Companion, type Expression } from "@/lib/companion";

export const TOUR_EVENT = "lhq:tour";
export const REACT_EVENT = "lhq:react";

/** Lets any part of the app make the companion react, e.g. react("quiz-done"). */
export function react(kind: keyof typeof REACTIONS | string) {
  window.dispatchEvent(new CustomEvent(REACT_EVENT, { detail: kind }));
}

type Step = { target: string; title: string; body: string; expression: Expression; more?: boolean };

const STEPS: Step[] = [
  { target: "today", title: "Your dashboard", body: "This is Today, your home base. See what's planned, tick off habits and read a short verse, quote or word each day.", expression: "smiling" },
  { target: "planner", title: "Your planner", body: "Plan ahead here. Add things for later days and break big tasks into small, doable steps.", expression: "teaching" },
  { target: "more-goals", title: "Goals and vision", body: "Write where you want to be in life, then link goals to it. I'll keep reminding you of your vision.", expression: "encouraging", more: true },
  { target: "more-habits", title: "Habits", body: "Choose a few daily habits and keep your streaks going. Small steps, every day.", expression: "celebrating", more: true },
  { target: "more-thoughts", title: "Thought organiser", body: "Empty your head here: ideas, worries and notes. Sort them later into tasks or goals.", expression: "thinking", more: true },
  { target: "more-review", title: "Reviews", body: "Missed something? No stress. Here we look at what happened and decide what to do next.", expression: "listening", more: true },
  { target: "learn", title: "AI Learning Studio", body: "A new word, a short lesson, facts worth knowing and quick quizzes to sharpen your mind.", expression: "curious" },
  { target: "companion", title: "Chat with me", body: "Talk things through with me in full screen: plan, reflect, learn or get a quiz. You can even speak to me.", expression: "laughing" },
  { target: "buddy", title: "I'm always here", body: "Tap me in the corner on any page to ask a question, plan your day or review your progress.", expression: "winking" },
  { target: "help", title: "Help is one tap away", body: "Tap ? any time to see me again, change how I look or restart this tour.", expression: "smiling" },
];

type Rect = { top: number; left: number; width: number; height: number };
type Bubble = { text: string; expression: Expression; key: number } | null;

export function CompanionRoot({ initialLook, onboarding, userName, missed, day }: {
  initialLook: Companion;
  onboarding: Onboarding | null;
  userName: string;
  missed: number;
  day: string;
}) {
  const [look, setLook] = useState(initialLook);
  const [progress, setProgress] = useState<Onboarding>(onboarding ?? { welcomed: false, tourDone: false, step: 0 });
  const [welcome, setWelcome] = useState(false);
  const [editing, setEditing] = useState(false);
  const [step, setStep] = useState<number | null>(null);
  const [bubble, setBubble] = useState<Bubble>(null);
  const [panel, setPanel] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = usePathname();

  const say = useCallback((text: string, expression: Expression, ms = 5200) => {
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    setBubble({ text, expression, key: Date.now() });
    bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  }, []);

  const progressRef = useRef(progress);
  const remember = useCallback((next: Partial<Onboarding>) => {
    const merged = { ...progressRef.current, ...next };
    progressRef.current = merged;
    setProgress(merged);
    saveOnboarding(merged).catch(() => {});
  }, []);

  // First visit (or until they decide): show the welcome. "Maybe later" hides it for this visit only.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!progress.welcomed && sessionStorage.getItem("lhq_later") !== "1") setWelcome(true);
    }, 500);
    const open = () => { setStep(null); setEditing(false); setWelcome(true); };
    window.addEventListener(TOUR_EVENT, open);
    return () => { clearTimeout(t); window.removeEventListener(TOUR_EVENT, open); };
    // Only on first render: later changes come from the buttons.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reactions: events from the app, and forms marked with data-react.
  useEffect(() => {
    const show = (kind: string) => {
      const r = REACTIONS[kind];
      if (r) say(r.lines[Math.floor(Math.random() * r.lines.length)], r.expression);
    };
    const onEvent = (e: Event) => show(String((e as CustomEvent).detail));
    const onSubmit = (e: Event) => {
      const kind = (e.target as HTMLElement | null)?.dataset?.react;
      if (kind) show(kind);
    };
    window.addEventListener(REACT_EVENT, onEvent);
    document.addEventListener("submit", onSubmit, true);
    return () => { window.removeEventListener(REACT_EVENT, onEvent); document.removeEventListener("submit", onSubmit, true); };
  }, [say]);

  // Missed tasks: a gentle nudge once a day.
  useEffect(() => {
    if (missed <= 0 || welcome || step !== null) return;
    if (localStorage.getItem("lhq_missed_day") === day) return;
    const t = setTimeout(() => {
      localStorage.setItem("lhq_missed_day", day);
      say(`${REACTIONS.missed.lines[0]} You have ${missed} from earlier in Review.`, "encouraging", 7000);
    }, 2500);
    return () => clearTimeout(t);
  }, [missed, welcome, step, day, say]);

  function startTour(from = 0) {
    setWelcome(false);
    setEditing(false);
    remember({ welcomed: true });
    setStep(from);
  }
  function later() {
    sessionStorage.setItem("lhq_later", "1");
    setWelcome(false);
  }
  function skip() {
    remember({ welcomed: true, tourDone: true });
    setWelcome(false);
  }
  function endTour(done: boolean) {
    setStep(null);
    closeMore();
    if (done) { remember({ tourDone: true, step: 0 }); say(`That's the tour! I'm proud of you for starting, ${firstName(userName)}.`, "celebrating", 6000); }
  }

  const hidden = welcome || step !== null;
  const onChatPage = path === "/companion";

  return (
    <>
      {welcome && (
        <Welcome
          look={look}
          userName={userName}
          editing={editing}
          resumeStep={!progress.tourDone && progress.step > 0 ? progress.step : 0}
          onEdit={setEditing}
          onPick={(l) => setLook(l)}
          onSaved={(l) => { setLook(l); setEditing(false); }}
          onStart={startTour}
          onLater={later}
          onSkip={skip}
        />
      )}
      {step !== null && (
        <TourStep
          look={look}
          i={step}
          onNext={() => { if (step + 1 < STEPS.length) { setStep(step + 1); remember({ step: step + 1 }); } else endTour(true); }}
          onBack={() => setStep(Math.max(0, step - 1))}
          onClose={() => endTour(false)}
        />
      )}
      {!hidden && !onChatPage && (
        <Buddy look={look} bubble={bubble} open={panel} onToggle={() => { setPanel(!panel); setBubble(null); }} />
      )}
      {panel && !hidden && !onChatPage && <AssistPanel look={look} onClose={() => setPanel(false)} />}
    </>
  );
}

const firstName = (n: string) => n.trim().split(/\s+/)[0] || "friend";

function closeMore() {
  const d = document.querySelector<HTMLDetailsElement>("[data-more-menu]");
  if (d) d.open = false;
}

/* ---------------- Welcome ---------------- */

function Welcome({ look, userName, editing, resumeStep, onEdit, onPick, onSaved, onStart, onLater, onSkip }: {
  look: Companion; userName: string; editing: boolean; resumeStep: number;
  onEdit: (v: boolean) => void; onPick: (l: Companion) => void; onSaved: (l: Companion) => void;
  onStart: (from?: number) => void; onLater: () => void; onSkip: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { startRef.current?.focus({ preventScroll: true }); }, [editing]);
  const [expr, setExpr] = useState<Expression>("winking");
  useEffect(() => {
    const t = setTimeout(() => setExpr("laughing"), 2200);
    const u = setTimeout(() => setExpr("smiling"), 4200);
    return () => { clearTimeout(t); clearTimeout(u); };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onLater(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onLater]);

  async function pick(id: string) {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    setPicked(id);
    const next = { ...p.look, photo: look.photo ?? null, usePhoto: false };
    onPick(next);
    setExpr("celebrating");
    await saveCompanion(next);
    setTimeout(() => setExpr("smiling"), 1800);
  }

  return (
    <div className="tour-backdrop fixed inset-0 z-50 overflow-y-auto bg-[#050c1e]/80 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Welcome to My Life HQ">
      <div className="welcome-sky pointer-events-none fixed inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-full max-w-5xl px-4 pb-8 pt-16 md:py-8">
        <button type="button" onClick={onLater} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-[#0f2246] text-xl text-[#fbf6ec] shadow-lg ring-2 ring-[#fbf6ec]/70 hover:scale-105">✕</button>

        {editing ? (
          <div className="tour-pop panel-light my-auto w-full rounded-[28px] bg-[var(--surface)] p-5 shadow-2xl sm:p-8">
            <h2 className="h2 !text-2xl">Make your companion your own</h2>
            <p className="mt-1 mb-5 text-sm muted">Pick a look, change the hair, skin tone, clothes and accessories, or use a picture of your own.</p>
            <CompanionEditor initial={look} onSaved={onSaved} onCancel={() => onEdit(false)} />
          </div>
        ) : (
          <div className="my-auto grid w-full items-center gap-6 md:grid-cols-[1fr_1.15fr]">
            {/* the companion */}
            <div className="relative order-1">
              <div className="tour-pop mx-auto w-56 sm:w-72 md:w-full md:max-w-sm" style={{ filter: "drop-shadow(0 30px 40px rgb(0 0 0 / .45))" }}>
                <Avatar look={look} expression={expr} size="100%" />
              </div>
              <div className="tour-rise speech mx-auto -mt-6 hidden max-w-sm p-5 md:block" style={{ animationDelay: ".6s" }}>
                <p className="font-serif text-lg font-semibold">⭐ Here&apos;s what I&apos;ll do:</p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem]">
                  {["Guide you through the app", "Help you stay focused", "Teach, encourage and support you", "Celebrate your progress!"].map((t) => (
                    <li key={t} className="flex gap-2"><span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#13284d] text-[0.65rem] text-white">✓</span>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="order-2 space-y-4">
              <div className="tour-rise speech p-6 text-center sm:p-7" style={{ animationDelay: ".2s" }}>
                <h2 className="font-serif text-3xl font-bold leading-tight text-[#0f2246] sm:text-4xl">Welcome to<br />My Life HQ, {firstName(userName)}! <span aria-hidden className="text-[#1f5b9c]">♡</span></h2>
                <p className="mt-3 text-base sm:text-lg">I&apos;m <b>{look.name}</b>, your personal guide, planner and motivation buddy. Let&apos;s grow together! <span aria-hidden>💙</span></p>
              </div>

              <div className="tour-rise panel-light rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 text-center shadow-xl" style={{ animationDelay: ".4s" }}>
                <h3 className="font-serif text-xl font-semibold text-[var(--heading)] sm:text-2xl">Choose your AI companion</h3>
                <p className="text-sm muted">Pick an avatar or customise how you want me to look!</p>
                <div className="mt-4 flex flex-wrap items-start justify-center gap-3">
                  {PRESETS.map((p) => {
                    const on = picked ? picked === p.id : look.name === p.look.name && look.hairStyle === p.look.hairStyle && !look.usePhoto;
                    return (
                      <button key={p.id} type="button" onClick={() => pick(p.id)} aria-pressed={on} aria-label={`Choose ${p.label}`} className="group relative text-xs font-semibold">
                        <span className={`block w-16 overflow-hidden rounded-full border-[3px] bg-[image:var(--aurora)] transition group-hover:scale-105 sm:w-20 ${on ? "border-[#1f5b9c] ring-2 ring-[#1f5b9c]/40" : "border-[#d9d2c3]"}`}>
                          <Avatar look={p.look} crop="head" size="100%" animate={false} />
                        </span>
                        {on && <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-[#13284d] text-white ring-2 ring-white">✓</span>}
                        <span className="mt-1 block">{p.label}</span>
                      </button>
                    );
                  })}
                  <button type="button" onClick={() => onEdit(true)} className="group text-xs font-semibold" aria-label="Customise your companion">
                    <span className="grid w-16 place-items-center rounded-full border-[3px] border-dashed border-[#9fb3cf] bg-[#eef4fa] text-3xl text-[#13284d] transition group-hover:scale-105 sm:w-20" style={{ aspectRatio: "1" }}>+</span>
                    <span className="mt-1 block">Custom</span>
                  </button>
                </div>
              </div>

              <div className="tour-rise card-grad text-center" style={{ animationDelay: ".6s" }}>
                <h3 className="font-serif text-2xl font-semibold text-[var(--heading)]"><span aria-hidden>💡</span> Quick tour</h3>
                <p className="mt-1 text-[0.95rem] opacity-90">Let me show you around My Life HQ so you can get the most out of it.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button ref={startRef} type="button" className="btn btn-primary !px-6 !py-3 !text-sm" onClick={() => onStart(0)}>Start tour →</button>
                  {resumeStep > 0 && <button type="button" className="btn !py-3" onClick={() => onStart(resumeStep)}>Continue from step {resumeStep + 1}</button>}
                </div>
              </div>

              <div className="tour-rise flex items-center justify-center gap-6" style={{ animationDelay: ".8s" }}>
                <button type="button" onClick={onLater} className="rounded-full border-2 border-[#fbf6ec] bg-[#fbf6ec] px-6 py-2.5 text-sm font-bold text-[#13284d] shadow hover:bg-transparent hover:text-[#fbf6ec]">Maybe later</button>
                <button type="button" onClick={onSkip} className="text-sm font-semibold text-[#fbf6ec] underline underline-offset-4">Skip tour</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Tour ---------------- */

function TourStep({ look, i, onNext, onBack, onClose }: { look: Companion; i: number; onNext: () => void; onBack: () => void; onClose: () => void }) {
  const step = STEPS[i];
  const [rect, setRect] = useState<Rect | null>(null);
  const [vw, setVw] = useState(1024);
  const [vh, setVh] = useState(800);

  useLayoutEffect(() => {
    const d = document.querySelector<HTMLDetailsElement>("[data-more-menu]");
    if (d) d.open = !!step.more;
    let el: HTMLElement | null = null;
    const measure = () => {
      setVw(window.innerWidth); setVh(window.innerHeight);
      el = document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`);
      if (!el || el.offsetParent === null && el.getClientRects().length === 0) { setRect(null); return; }
      const r = el.getBoundingClientRect();
      setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    };
    measure();
    el = document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const t = setTimeout(measure, 380);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); window.removeEventListener("scroll", measure, true); };
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onBack, onClose]);

  const pad = 8;
  const cardW = Math.min(380, vw - 24);
  const below = !rect || rect.top + rect.height + 260 < vh;
  const cardLeft = rect ? Math.max(12, Math.min(rect.left + rect.width / 2 - cardW / 2, vw - cardW - 12)) : (vw - cardW) / 2;
  const arrowLeft = rect ? Math.max(24, Math.min(rect.left + rect.width / 2 - cardLeft, cardW - 24)) : cardW / 2;
  const cardStyle: React.CSSProperties = rect
    ? below
      ? { top: rect.top + rect.height + pad + 18, left: cardLeft, width: cardW }
      : { bottom: vh - rect.top + pad + 18, left: cardLeft, width: cardW }
    : { top: "50%", left: cardLeft, width: cardW, transform: "translateY(-50%)" };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Tour step ${i + 1} of ${STEPS.length}: ${step.title}`}>
      {rect ? (
        <div className="tour-spot pointer-events-none fixed rounded-2xl" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }} />
      ) : (
        <div className="fixed inset-0 bg-[#050c1e]/75" />
      )}
      <div className="fixed inset-0" onClick={onNext} aria-hidden />
      <div key={i} className="tour-pop fixed" style={cardStyle}>
        {rect && (
          <span aria-hidden className="absolute h-4 w-4 rotate-45 border-[#13284d] bg-[#fbf6ec]"
            style={below ? { top: -9, left: arrowLeft - 8, borderLeftWidth: 2, borderTopWidth: 2 } : { bottom: -9, left: arrowLeft - 8, borderRightWidth: 2, borderBottomWidth: 2 }} />
        )}
        <div className="speech flex gap-3 p-4 pr-5">
          <div className="w-20 shrink-0 self-end sm:w-24">
            <Avatar look={look} expression={step.expression} size="100%" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[0.7rem] font-bold uppercase tracking-wider text-[#55688a]">Step {i + 1} of {STEPS.length}</div>
                <h3 className="font-serif text-lg font-bold leading-snug">{step.title}</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Close tour" className="-mr-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#55688a] hover:bg-[#eef4fa]">✕</button>
            </div>
            <p className="mt-1 text-sm leading-relaxed">{step.body}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e2d6bf]">
              <div className="h-full rounded-full bg-[#1f5b9c] transition-all duration-500" style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <button type="button" className="text-sm text-[#55688a] underline-offset-2 hover:underline" onClick={onClose}>Skip tour</button>
              <div className="flex gap-2">
                {i > 0 && <button type="button" className="rounded-full border-2 border-[#13284d] px-3 py-1 text-xs font-bold" onClick={onBack}>Back</button>}
                <button type="button" autoFocus className="rounded-full bg-[#13284d] px-4 py-1.5 text-xs font-bold text-[#fbf6ec]" onClick={onNext}>{i === STEPS.length - 1 ? "Finish" : "Next →"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Floating companion ---------------- */

function Buddy({ look, bubble, open, onToggle }: { look: Companion; bubble: Bubble; open: boolean; onToggle: () => void }) {
  const [expr, setExpr] = useState<Expression>("smiling");
  const shown = bubble?.expression ?? expr;
  useEffect(() => {
    // Every so often, a little look around so the companion feels alive.
    const moods: Expression[] = ["smiling", "curious", "smiling", "winking", "smiling", "thinking"];
    let n = 0;
    const t = setInterval(() => { n = (n + 1) % moods.length; setExpr(moods[n]); }, 9000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-end gap-2 print:hidden">
      {bubble && (
        <div key={bubble.key} className="bubble-in speech mb-6 max-w-[15rem] px-4 py-3 text-sm font-semibold" role="status">
          {bubble.text}
          <span aria-hidden className="absolute -right-2 bottom-4 h-4 w-4 rotate-45 border-r-2 border-t-2 border-[#13284d] bg-[#fbf6ec]" />
        </div>
      )}
      <button
        type="button"
        data-tour="buddy"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={open ? `Close ${look.name}` : `Ask ${look.name}, your companion`}
        className="relative grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-[image:var(--aurora)] shadow-[0_10px_30px_-8px_rgb(0_0_0/.7)] ring-[3px] ring-[var(--champagne)] transition hover:scale-105 sm:h-20 sm:w-20"
      >
        <Avatar look={look} expression={shown} crop="head" size="100%" />
      </button>
    </div>
  );
}

const QUICK = [
  { label: "Plan my day", text: "Help me plan today. Look at my tasks and suggest a realistic order." },
  { label: "Review my progress", text: "Review my progress this week and tell me one thing to improve." },
  { label: "Teach me something", text: "Teach me one useful thing in two minutes." },
  { label: "I feel stuck", text: "I feel stuck and unmotivated. Help me take one small step." },
];

function AssistPanel({ look, onClose }: { look: Companion; onClose: () => void }) {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");
  const busy = status === "submitted" || status === "streaming";
  const listRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const last = messages[messages.length - 1];
  const expression: Expression = busy ? (status === "submitted" ? "thinking" : "teaching") : last?.role === "assistant" ? "smiling" : "listening";

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    sendMessage({ text }, { body: { mode: "companion" } });
    setInput("");
  };

  return (
    <div className="bubble-in panel-light fixed bottom-24 right-3 z-40 flex h-[min(560px,72vh)] w-[min(390px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--surface)] shadow-2xl sm:bottom-28 sm:right-4" role="dialog" aria-label={`Chat with ${look.name}`}>
      <div className="aurora flex items-center gap-3 px-4 py-3 text-[#fbf6ec]">
        <span className="w-12 overflow-hidden rounded-full ring-2 ring-[var(--champagne)]"><Avatar look={look} expression={expression} crop="head" size="100%" /></span>
        <div className="min-w-0 flex-1">
          <div className="font-serif text-lg font-semibold leading-tight">{look.name}</div>
          <div className="text-xs opacity-80">{busy ? "Thinking…" : "Your AI companion"}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10">✕</button>
      </div>
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        {messages.length === 0 && (
          <>
            <p className="speech !border !shadow-none px-3 py-2">Hi! What can I help with? Ask me anything, or pick one:</p>
            <div className="flex flex-wrap gap-2">
              {QUICK.map((qk) => <button key={qk.label} type="button" className="btn btn-sm !normal-case !tracking-normal" onClick={() => send(qk.text)}>{qk.label}</button>)}
            </div>
          </>
        )}
        {messages.map((m) => {
          const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
          return (
            <div key={m.id} className={m.role === "user" ? "ml-8 rounded-2xl rounded-br-sm bg-[#13284d] px-3 py-2 text-[#fbf6ec]" : "mr-4 whitespace-pre-wrap rounded-2xl rounded-bl-sm border border-[var(--line)] bg-white px-3 py-2"}>
              {text || "…"}
            </div>
          );
        })}
        {error && <p className="text-[var(--warn)]">Sorry, I couldn&apos;t answer just now. Please try again.</p>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-[var(--line)] p-3">
        <input className="input !py-2" value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Ask ${look.name}…`} aria-label="Your message" />
        <button className="btn btn-primary !px-4" disabled={busy || !input.trim()}>Send</button>
      </form>
      {pathname !== "/companion" && <Link href="/companion" onClick={onClose} className="border-t border-[var(--line)] py-2 text-center text-xs font-semibold text-[var(--accent)] hover:underline">Open full chat (voice, quizzes and more) →</Link>}
    </div>
  );
}
