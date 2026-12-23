import Link from "next/link";
import { saveLifeVision } from "@/app/(hq)/actions";
import type { Goal } from "@/lib/data";
import { quoteFor, verseFor } from "@/lib/inspiration";
import { lessonFor, wordFor } from "@/lib/learning";
import { pillar } from "@/lib/pillars";
import { ListenButton } from "./listen-button";
import { SectionTitle } from "./ui";

function dayNumber(day: string) {
  return day.split("-").reduce((a, b) => a * 31 + Number(b), 0);
}

/** "Where you're heading": the life vision plus one goal's vision, rotating daily. */
export function VisionCard({ vision, goals, day }: { vision: string; goals: Goal[]; day: string }) {
  const withVision = goals.filter((g) => g.vision);
  const focus = withVision.length ? withVision[dayNumber(day) % withVision.length] : null;
  const p = focus ? pillar(focus.pillar) : null;
  const total = focus ? focus.open_tasks + focus.done_tasks : 0;
  return (
    <section className="card relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[image:var(--grad-soft)] opacity-60" />
      <div className="relative">
        <SectionTitle icon="◎" color="var(--tone-1)" aside={<Link href="/goals" className="text-sm font-semibold text-[var(--accent)] hover:underline">Goals</Link>}>
          Where you&apos;re heading
        </SectionTitle>
        {vision ? (
          <blockquote className="mt-3 border-l-4 border-[var(--accent)] pl-4 font-serif text-lg italic leading-relaxed sm:text-xl">
            {vision}
          </blockquote>
        ) : (
          <form action={saveLifeVision} className="mt-3 space-y-2">
            <input type="hidden" name="back" value="/" />
            <p className="text-sm muted">Picture your life a few years from now. Who are you becoming, and where do you want to be? Write it plainly. You&apos;ll see it here every day.</p>
            <textarea name="vision" required rows={3} className="input" placeholder="In three years I am… I wake up to… I have…" />
            <button className="btn btn-primary">Save my vision</button>
          </form>
        )}
        {focus ? (
          <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)]/70 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider muted">Today, remember this goal</div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-semibold">{focus.title}</span>
              {p && <span className="chip pillar-chip" style={{ "--pc": p.color } as React.CSSProperties}>{p.name}</span>}
            </div>
            <p className="mt-2 text-sm"><span aria-hidden>📍</span> <b>Where I want to be:</b> {focus.vision}</p>
            {total > 0 && <p className="mt-1 text-xs muted">{focus.done_tasks}/{total} linked tasks done. What&apos;s one small step toward it today?</p>}
          </div>
        ) : goals.length > 0 ? (
          <p className="mt-4 text-sm muted">Tip: add &ldquo;Where I want to be&rdquo; to your goals and one will be shown here each day. <Link href="/goals" className="underline">Add it</Link></p>
        ) : null}
      </div>
    </section>
  );
}

/** A slim reminder of the vision, for pages like the Planner. */
export function VisionStrip({ vision }: { vision: string }) {
  if (!vision) return null;
  return (
    <Link href="/goals" className="mb-6 flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-sm transition hover:border-[var(--accent)]">
      <span aria-hidden className="text-[var(--accent)]">◎</span>
      <span><b>Remember where you&apos;re heading:</b> <span className="italic">{vision.length > 220 ? vision.slice(0, 220) + "…" : vision}</span></span>
    </Link>
  );
}

/** Quote of the day and the day's Bible verse with its meaning and a study question. */
export function WordForToday({ day, user }: { day: string; user: number }) {
  const quote = quoteFor(day, user);
  const verse = verseFor(day);
  const ask = `Lead me through a short Bible study on ${verse.ref} (${verse.read}): the context, what it means, and how I can apply it today. Ask me one reflection question at the end.`;
  return (
    <section className="card">
      <SectionTitle icon="✝" color="var(--tone-1)">Word for today</SectionTitle>

      <figure className="mt-3 rounded-2xl bg-[var(--accent-soft)] px-4 py-3">
        <div className="text-xs font-semibold uppercase tracking-wider muted">Quote of the day</div>
        <blockquote className="mt-1 font-serif text-lg leading-snug">&ldquo;{quote.text}&rdquo;</blockquote>
        <figcaption className="mt-1 text-sm muted">— {quote.author}{quote.attributed ? " (attributed)" : ""}</figcaption>
      </figure>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-semibold uppercase tracking-wider muted">Bible study · {verse.ref} (KJV)</div>
          <ListenButton text={`${verse.ref}. ${verse.text} ... What it means. ${verse.meaning}`} />
        </div>
        <blockquote className="mt-2 border-l-4 border-[var(--accent)] pl-3 font-serif text-[1.05rem] italic leading-relaxed">{verse.text}</blockquote>
        <p className="mt-3 text-sm"><b>What it means:</b> {verse.meaning}</p>
        <p className="mt-2 text-sm"><b>Reflect:</b> {verse.question}</p>
        <p className="mt-2 text-xs muted">Read the whole passage: {verse.read}</p>
        <Link href={`/companion?ask=${encodeURIComponent(ask)}`} className="btn btn-primary btn-sm mt-3 inline-flex">✧ Study deeper with your companion</Link>
      </div>
    </section>
  );
}

/** Word of the day and today's lesson title, linking to the Learn page. */
export function LearnToday({ day, user }: { day: string; user: number }) {
  const word = wordFor(day, user);
  const lesson = lessonFor(day, user);
  return (
    <section className="card">
      <SectionTitle icon="❖" color="var(--tone-2)" aside={<Link href="/learn" className="text-sm font-semibold text-[var(--accent)] hover:underline">Open</Link>}>Learn today</SectionTitle>
      <div className="mt-3 rounded-2xl bg-[var(--accent-soft)] px-4 py-3">
        <div className="text-xs font-semibold uppercase tracking-wider muted">Word of the day</div>
        <div className="mt-1"><span className="font-serif text-2xl font-semibold">{word.word}</span> <span className="text-sm muted">({word.pos})</span></div>
        <p className="mt-1 text-sm">{word.meaning}</p>
      </div>
      <p className="mt-3 text-sm"><b>Lesson:</b> {lesson.title} <span className="muted">· {lesson.category}</span></p>
      <Link href="/learn" className="btn btn-sm mt-3 inline-flex">Read the lesson and take today&apos;s quiz →</Link>
    </section>
  );
}
