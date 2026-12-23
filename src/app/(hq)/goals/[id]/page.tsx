/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import { q } from "@/lib/db";
import { uid } from "@/lib/auth";
import { prettyDate } from "@/lib/dates";
import { PILLARS } from "@/lib/pillars";
import { youtubeEnabled } from "@/lib/youtube";
import { Notice, PageHeader } from "@/components/ui";
import { PendingButton } from "@/components/pending-button";
import { addAllSteps, addStepToPlanner, findVideos, generateGuide, refreshStaleVideos, swapVideo, toggleWatched, type GuideStep } from "../guide-actions";

export const metadata = { title: "Goal guide · My Life HQ" };

export default async function GoalGuide({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id: raw } = await params;
  const sp = await searchParams;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const me = await uid();
  const [goal] = await q<{ id: number; title: string; vision: string | null; description: string | null; pillar: string; horizon: string; target_date: string | null }>(
    "SELECT id, title, vision, description, pillar, horizon, target_date::text FROM goals WHERE id = $1 AND user_id = $2",
    [id, me],
  );
  if (!goal) notFound();
  await refreshStaleVideos(goal.id);
  const [[guide], videos] = await Promise.all([
    q<{ steps: GuideStep[]; level: string | null }>("SELECT steps, level FROM goal_guides WHERE goal_id = $1 AND user_id = $2", [goal.id, me]),
    q<{ video_id: string; title: string; channel: string | null; thumb: string | null; watched: boolean }>(
      "SELECT video_id, title, channel, thumb, watched FROM goal_videos WHERE goal_id = $1 AND user_id = $2 AND NOT hidden ORDER BY watched, fetched_at",
      [goal.id, me],
    ),
  ]);
  const pillar = PILLARS.find((p) => p.id === goal.pillar);
  const added = guide?.steps.filter((s) => s.added).length ?? 0;
  const yt = youtubeEnabled();

  return (
    <div className="max-w-3xl space-y-6">
      <Link href="/goals" className="text-sm muted hover:underline">← All goals</Link>
      <PageHeader icon="◎" title={goal.title} subtitle={[pillar?.name, goal.horizon, goal.target_date && `by ${prettyDate(goal.target_date)}`].filter(Boolean).join(" · ")} />
      <Notice text={sp.notice} />
      {goal.vision && <p className="card-grad !py-4 font-serif text-lg italic"><span aria-hidden>📍</span> {goal.vision}</p>}

      <section className="card" id="guide">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="h2">Your step-by-step guide</h2>
            <p className="text-sm muted">{guide ? `${added} of ${guide.steps.length} steps in your planner` : "Your companion turns this goal into small weekly steps you can add to your planner."}</p>
          </div>
          {guide && added < guide.steps.length && (
            <form action={addAllSteps}>
              <input type="hidden" name="goal_id" value={goal.id} />
              <PendingButton className="btn btn-sm" pending="Adding…">Add all to planner</PendingButton>
            </form>
          )}
        </div>

        {guide && (
          <ol className="mt-4 space-y-3">
            {guide.steps.map((s, i) => (
              <li key={i} className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--btn-bg)] text-sm font-bold text-[var(--btn-fg)]">{i + 1}</span>
                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{s.title}</div>
                  {s.detail && <p className="mt-0.5 text-sm muted">{s.detail}</p>}
                  <div className="mt-1 text-xs muted">Week {s.week} · about {s.minutes} min</div>
                </div>
                {s.added ? (
                  <span className="text-xs font-semibold text-[var(--accent)]">✓ In planner</span>
                ) : (
                  <form action={addStepToPlanner}>
                    <input type="hidden" name="goal_id" value={goal.id} />
                    <input type="hidden" name="index" value={i} />
                    <PendingButton className="btn btn-sm" pending="…">+ Planner</PendingButton>
                  </form>
                )}
                </div>
              </li>
            ))}
          </ol>
        )}

        <details className="mt-4" open={!guide}>
          <summary className="cursor-pointer text-sm font-semibold text-[var(--accent)]">{guide ? "Write a new guide" : "Make my guide"}</summary>
          <form action={generateGuide} className="mt-3 grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="goal_id" value={goal.id} />
            <label className="block text-sm">
              <span className="label">Where are you starting?</span>
              <select name="level" defaultValue={guide?.level ?? "beginner"} className="input">
                <option value="beginner">I&apos;m a beginner</option>
                <option value="some experience">I have some experience</option>
                <option value="advanced">I&apos;m fairly advanced</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="label">Time you can give</span>
              <select name="time" defaultValue="about 2 hours a week" className="input">
                <option>about 30 minutes a week</option>
                <option>about 2 hours a week</option>
                <option>about 5 hours a week</option>
                <option>an hour or more every day</option>
              </select>
            </label>
            <div className="sm:col-span-2">
              <PendingButton pending="Your companion is writing your guide…">{guide ? "Write it again" : "✨ Make my guide"}</PendingButton>
            </div>
          </form>
        </details>
      </section>

      <section className="card" id="watchlist">
        <h2 className="h2">Your watchlist</h2>
        <p className="text-sm muted">Helpful YouTube videos picked for this goal. Watch, tick them off, or swap one for something else.</p>
        {!yt ? (
          <p className="mt-3 rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm">The watchlist turns on once the site&apos;s YouTube key is added.</p>
        ) : videos.length === 0 ? (
          <form action={findVideos} className="mt-3">
            <input type="hidden" name="goal_id" value={goal.id} />
            <PendingButton pending="Finding videos…">▶ Find videos for this goal</PendingButton>
            {!guide && <p className="mt-2 text-xs muted">Tip: make your guide first, and the videos will match it better.</p>}
          </form>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {videos.map((v) => (
              <li key={v.video_id} className={`overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] ${v.watched ? "opacity-70" : ""}`}>
                <a href={`https://www.youtube.com/watch?v=${v.video_id}`} target="_blank" rel="noopener noreferrer" className="block">
                  <img src={v.thumb ?? `https://i.ytimg.com/vi/${v.video_id}/mqdefault.jpg`} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                  <div className="p-3 pb-1">
                    <div className="line-clamp-2 text-sm font-semibold">{v.title}</div>
                    {v.channel && <div className="mt-0.5 text-xs muted">{v.channel}</div>}
                  </div>
                </a>
                <div className="flex items-center gap-2 p-3 pt-2">
                  <form action={toggleWatched}>
                    <input type="hidden" name="goal_id" value={goal.id} />
                    <input type="hidden" name="video_id" value={v.video_id} />
                    <button className={`btn btn-sm ${v.watched ? "btn-primary" : ""}`}>{v.watched ? "✓ Watched" : "Mark watched"}</button>
                  </form>
                  <form action={swapVideo}>
                    <input type="hidden" name="goal_id" value={goal.id} />
                    <input type="hidden" name="video_id" value={v.video_id} />
                    <PendingButton className="text-xs font-semibold text-[var(--accent)] hover:underline" pending="…">Show me something else</PendingButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
        {yt && videos.length > 0 && <p className="mt-3 text-xs muted">Videos open on YouTube.</p>}
      </section>
    </div>
  );
}
