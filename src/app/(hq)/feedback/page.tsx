import { q } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { Notice, PageHeader } from "@/components/ui";
import { PendingButton } from "@/components/pending-button";
import { sendFeedback } from "./actions";

export const metadata = { title: "Give feedback · My Life HQ" };

type Review = {
  id: number; rating: number | null; purpose: string | null; confusing: string | null; liked: string | null;
  again: string | null; other: string | null; created_at: string; name: string | null; email: string | null;
};

const AGAIN: Record<string, string> = { yes: "Yes", maybe: "Maybe", no: "No" };

export default async function Feedback({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const me = await currentUser();
  const reviews = me.is_admin
    ? await q<Review>(
        `SELECT f.id, f.rating, f.purpose, f.confusing, f.liked, f.again, f.other, f.created_at::text, u.name, u.email
         FROM feedback f LEFT JOIN users u ON u.id = f.user_id ORDER BY f.created_at DESC LIMIT 200`,
      )
    : [];
  const rated = reviews.filter((r) => r.rating);
  const avg = rated.length ? (rated.reduce((s, r) => s + (r.rating ?? 0), 0) / rated.length).toFixed(1) : null;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader icon="★" title="Give feedback" subtitle="Tell us honestly what works and what doesn't. It helps make the app better." />
      <Notice text={sp.notice} />

      {sp.sent ? (
        <section className="card text-center">
          <div className="text-3xl" aria-hidden>💛</div>
          <h2 className="h2 mt-2">Thank you!</h2>
          <p className="mt-1 text-sm muted">Your review was sent. You can send another any time.</p>
          <a href="/feedback" className="btn btn-sm mt-4 inline-block">Write another</a>
        </section>
      ) : (
        <form action={sendFeedback} className="card space-y-5">
          <p className="rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm">
            🔒 Only the app&apos;s owner can read reviews. They will see what you write and your name and email. Every question is optional.
          </p>

          <fieldset>
            <legend className="label">How would you rate the app?</legend>
            <div className="stars flex gap-1 text-3xl">
              {[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" name="rating" value={n} id={`star-${n}`} className="sr-only" />)}
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} htmlFor={`star-${n}`} title={`${n} star${n > 1 ? "s" : ""}`} className="cursor-pointer transition">
                  <span aria-hidden>★</span><span className="sr-only">{n} star{n > 1 ? "s" : ""}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="label">In your own words, what is the app for?</span>
            <textarea name="purpose" rows={2} maxLength={2000} className="input" />
          </label>
          <label className="block">
            <span className="label">What confused you or felt like too much?</span>
            <textarea name="confusing" rows={3} maxLength={2000} className="input" />
          </label>
          <label className="block">
            <span className="label">What did you like most?</span>
            <textarea name="liked" rows={3} maxLength={2000} className="input" />
          </label>

          <fieldset>
            <legend className="label">Would you open it again tomorrow?</legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(AGAIN).map(([v, l]) => (
                <label key={v} className="chip cursor-pointer has-[:checked]:bg-[var(--btn-bg)] has-[:checked]:text-[var(--btn-fg)]">
                  <input type="radio" name="again" value={v} className="sr-only" /> {l}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="label">Anything else?</span>
            <textarea name="other" rows={2} maxLength={2000} className="input" placeholder="Ideas, bugs, things you wish it did…" />
          </label>

          <PendingButton pending="Sending…">Send my review</PendingButton>
        </form>
      )}

      {me.is_admin && (
        <section className="card" id="reviews">
          <h2 className="h2">Reviews from members</h2>
          <p className="text-sm muted">
            Only you can see this, as the app&apos;s owner. {reviews.length} review{reviews.length === 1 ? "" : "s"}
            {avg && <> · average {avg} ★</>}
          </p>
          {reviews.length === 0 ? (
            <p className="mt-3 text-sm muted">No reviews yet. Share the app and ask friends to tap More → Give feedback.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {reviews.map((r) => (
                <li key={r.id} className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-4 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold">{r.name || r.email || "A removed member"}{r.name && r.email && <span className="font-normal muted"> · {r.email}</span>}</span>
                    <span className="text-xs muted">{new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                  {r.rating && <div className="mt-1 text-[#c9a96a]" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-[var(--line)]">{"★".repeat(5 - r.rating)}</span></div>}
                  <dl className="mt-2 space-y-1.5">
                    {r.purpose && <div><dt className="label !mb-0">What it&apos;s for</dt><dd className="whitespace-pre-wrap">{r.purpose}</dd></div>}
                    {r.confusing && <div><dt className="label !mb-0">Confusing or too much</dt><dd className="whitespace-pre-wrap">{r.confusing}</dd></div>}
                    {r.liked && <div><dt className="label !mb-0">Liked most</dt><dd className="whitespace-pre-wrap">{r.liked}</dd></div>}
                    {r.again && <div><dt className="label !mb-0">Open it again tomorrow?</dt><dd>{AGAIN[r.again] ?? r.again}</dd></div>}
                    {r.other && <div><dt className="label !mb-0">Anything else</dt><dd className="whitespace-pre-wrap">{r.other}</dd></div>}
                  </dl>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
