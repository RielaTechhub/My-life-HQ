import Link from "next/link";
import { q } from "@/lib/db";
import { uid } from "@/lib/auth";
import { today } from "@/lib/dates";
import { CATEGORIES, LESSONS, allQuestions, factsFor, lessonFor, wordFor, wordsSoFar, type QuizItem } from "@/lib/learning";
import { ListenButton } from "@/components/listen-button";
import { PageHeader, SectionTitle } from "@/components/ui";
import { Quiz } from "./quiz";

export const metadata = { title: "Learn · My Life HQ" };

function companionLink(ask: string, mode = "instructor") {
  return `/companion?mode=${mode}&ask=${encodeURIComponent(ask)}`;
}

export default async function Learn() {
  const day = await today();
  const me = await uid();
  const word = wordFor(day, me);
  const lesson = lessonFor(day, me);
  const facts = factsFor(day, me);
  const all = allQuestions();
  const todaysQuiz: QuizItem[] = [
    ...all.filter((x) => x.kind === "vocabulary" && x.q.includes(`"${word.word}"`)),
    ...lesson.quiz.map((x) => ({ ...x, kind: "knowledge" as const, category: lesson.category, why: x.why ?? lesson.takeaway })),
    ...facts.map((f) => ({ q: f.q, options: f.options, a: f.a, why: f.text, kind: "knowledge" as const, category: f.category })),
  ];
  const [stats] = await q<{ n: number; avg: number | null; best: number | null; week: number }>(
    `SELECT count(*)::int AS n, round(avg(score * 100.0 / total))::int AS avg, max(round(score * 100.0 / total))::int AS best,
       count(*) FILTER (WHERE taken_at > now() - interval '7 days')::int AS week FROM quiz_results WHERE user_id = $1`,
    [me],
  );
  const recentWords = wordsSoFar(day, me, 10).slice(1);

  return (
    <div className="space-y-6">
      <PageHeader icon="❖" title="Learn" subtitle="A little every day: a new word, a lesson, things worth knowing and a quiz to sharpen your mind." />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-grad">
          <div className="relative z-[1]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f7f1ea]/75">Word of the day</p>
              <ListenButton className="!bg-white/15 !text-[#f7f1ea] !border-white/25" text={`${word.word}. ${word.pos}. ${word.meaning} For example: ${word.example}`} />
            </div>
            <h2 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">{word.word}</h2>
            <p className="mt-1 text-sm text-[#f7f1ea]/80"><i>{word.pos}</i> · {word.say}</p>
            <p className="mt-4 text-lg">{word.meaning}</p>
            <p className="mt-3 rounded-2xl bg-white/15 px-4 py-3 text-sm italic">&ldquo;{word.example}&rdquo;</p>
            <p className="mt-3 text-sm text-[#f7f1ea]/85"><b>Origin:</b> {word.origin}</p>
            <p className="mt-1 text-sm text-[#f7f1ea]/85"><b>Similar:</b> {word.synonyms.join(", ")}</p>
            <p className="mt-3 text-sm text-[#f7f1ea]/85">Challenge: use <b>{word.word}</b> in a sentence today, in speech or writing.</p>
          </div>
        </section>

        <section className="card">
          <SectionTitle icon="◈" color="var(--tone-2)" aside={<ListenButton text={`${lesson.title}. ${lesson.body.join(" ")} Key takeaway: ${lesson.takeaway}`} />}>Lesson of the day</SectionTitle>
          <div className="mt-1 text-xs font-semibold uppercase tracking-wider muted">{lesson.category}</div>
          <h3 className="mt-1 font-serif text-2xl font-semibold">{lesson.title}</h3>
          <div className="mt-2 space-y-2 text-[0.95rem] leading-relaxed">
            {lesson.body.map((p, k) => <p key={k}>{p}</p>)}
          </div>
          <p className="mt-3 rounded-xl bg-[var(--accent-soft)] px-3 py-2 text-sm"><b>Key takeaway:</b> {lesson.takeaway}</p>
          <p className="mt-2 text-sm"><b>Apply it:</b> {lesson.apply}</p>
          <Link href={companionLink(`Teach me more about "${lesson.title}" (${lesson.category}). Go one level deeper than the basics, give a real-world example, then check my understanding with two questions.`)} className="btn btn-primary btn-sm mt-3 inline-flex">✧ Teach me more</Link>
        </section>
      </div>

      <section className="card">
        <SectionTitle icon="✦" color="var(--tone-4)">Things you should know today</SectionTitle>
        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {facts.map((f, k) => (
            <li key={k} className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{f.category}</div>
              <p className="mt-1 text-sm leading-relaxed">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card">
          <SectionTitle icon="?" color="var(--tone-1)">Quiz: sharpen your brain</SectionTitle>
          <div className="mt-3">
            <Quiz all={all} today={todaysQuiz} categories={["Vocabulary", ...CATEGORIES]} />
          </div>
        </section>

        <div className="space-y-6">
          <section className="grid grid-cols-3 gap-3">
            <div className="card !p-4 text-center"><div className="font-serif text-3xl font-semibold">{stats?.n ?? 0}</div><div className="text-xs muted">quizzes taken</div></div>
            <div className="card !p-4 text-center"><div className="font-serif text-3xl font-semibold">{stats?.avg ?? "–"}{stats?.avg != null && "%"}</div><div className="text-xs muted">average score</div></div>
            <div className="card !p-4 text-center"><div className="font-serif text-3xl font-semibold">{stats?.week ?? 0}</div><div className="text-xs muted">this week</div></div>
          </section>

          <section className="card">
            <SectionTitle icon="✎" color="var(--tone-3)">Recent words</SectionTitle>
            <ul className="mt-2 divide-y divide-[var(--line)] text-sm">
              {recentWords.map((w) => (
                <li key={w.word} className="py-2"><b>{w.word}</b> <span className="muted">({w.pos})</span>: {w.meaning}</li>
              ))}
            </ul>
          </section>

          <section className="card">
            <SectionTitle icon="✧" color="var(--tone-2)">Ask your instructor</SectionTitle>
            <p className="mt-1 text-sm muted">Want a lesson on something else? Your AI instructor can teach any topic step by step and quiz you.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                ["Explain today's top world news topic neutrally, with both sides", "companion"],
                ["Teach me 5 advanced words I can use at work, with examples", "instructor"],
                ["Quiz me on world capitals", "examiner"],
                ["Give me a 5-minute lesson on how my country's government works", "instructor"],
              ].map(([ask, mode]) => (
                <Link key={ask} href={companionLink(ask, mode)} className="chip hover:!border-[var(--accent)]">{ask}</Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="card">
        <SectionTitle icon="▤" color="var(--tone-5)">Lesson library</SectionTitle>
        <p className="text-xs muted">{LESSONS.length} lessons across {new Set(LESSONS.map((l) => l.category)).size} topics. A new one is featured each day.</p>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {LESSONS.map((l) => (
            <details key={l.title} className="rounded-xl border border-[var(--line)] p-3">
              <summary className="cursor-pointer text-sm"><span className="font-semibold">{l.title}</span> <span className="muted">· {l.category}</span></summary>
              <div className="mt-2 space-y-2 text-sm leading-relaxed">
                {l.body.map((p, k) => <p key={k}>{p}</p>)}
                <p><b>Key takeaway:</b> {l.takeaway}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
