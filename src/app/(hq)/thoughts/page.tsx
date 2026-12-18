import Link from "next/link";
import { captureThought, deleteThought, flagThought, thoughtToTask, updateThought } from "../actions";
import type { Thought } from "@/lib/data";
import { q } from "@/lib/db";
import { uid } from "@/lib/auth";
import { THOUGHT_CATEGORIES } from "@/lib/pillars";
import { Empty, Notice, PageHeader } from "@/components/ui";

export const metadata = { title: "Thoughts · My Life HQ" };

export default async function Thoughts({ searchParams }: PageProps<"/thoughts">) {
  const sp = await searchParams;
  const search = typeof sp.q === "string" ? sp.q.trim() : "";
  const category = typeof sp.category === "string" ? sp.category : "";
  const view = sp.view === "favourites" || sp.view === "archived" ? sp.view : "all";
  const list = await q<Thought>(
    `SELECT id, content, category, tags, favourite, archived, created_at::text FROM thoughts
     WHERE ($1 = '' OR content ILIKE '%' || $1 || '%' OR $1 = ANY(tags) OR to_tsvector('english', content) @@ plainto_tsquery('english', $1))
       AND ($2 = '' OR category = $2)
       AND archived = ($3 = 'archived')
       AND ($3 <> 'favourites' OR favourite)
       AND user_id = $4
     ORDER BY favourite DESC, created_at DESC LIMIT 200`,
    [search, category, view, await uid()],
  );
  const link = (p: Record<string, string>) => {
    const u = new URLSearchParams({ ...(search ? { q: search } : {}), ...(category ? { category } : {}), ...(view !== "all" ? { view } : {}), ...p });
    for (const [k, v] of [...u.entries()]) if (!v) u.delete(k);
    return `/thoughts?${u}`;
  };

  return (
    <div className="space-y-6">
      <PageHeader icon="✎" title="Thought organiser" subtitle="Capture first. Organise later. Your original words are always kept as written." />
      <Notice text={sp.notice} />
      <form action={captureThought} className="card space-y-2">
        <input type="hidden" name="back" value="/thoughts" />
        <textarea name="content" required rows={3} className="input" placeholder="An idea, a question, a worry, a plan…" />
        <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <select name="category" className="input" defaultValue="unsorted">
            {THOUGHT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input name="tags" className="input" placeholder="Tags, comma separated" />
          <button className="btn btn-primary">Capture</button>
        </div>
      </form>

      <form className="flex flex-wrap gap-2" action="/thoughts">
        <input name="q" defaultValue={search} className="input !w-auto flex-1" placeholder="Search your notes" />
        <select name="category" defaultValue={category} className="input !w-auto">
          <option value="">All categories</option>
          {THOUGHT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {view !== "all" && <input type="hidden" name="view" value={view} />}
        <button className="btn">Search</button>
      </form>
      <div className="flex gap-1 text-sm">
        {(["all", "favourites", "archived"] as const).map((v) => (
          <Link key={v} href={link({ view: v === "all" ? "" : v })} className={`chip capitalize ${view === v ? "!border-[var(--foreground)] !text-[var(--foreground)]" : ""}`}>{v}</Link>
        ))}
      </div>

      {list.length === 0 ? <Empty>{search || category ? "No notes match." : "Nothing captured yet."}</Empty> : (
        <ul className="grid gap-3 md:grid-cols-2">
          {list.map((t) => (
            <li key={t.id} className="card flex flex-col gap-3">
              <p className="whitespace-pre-wrap">{t.content}</p>
              <div className="flex flex-wrap items-center gap-1 text-xs muted">
                <span>{new Date(t.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                <span className="chip">{t.category}</span>
                {t.tags.map((tag) => <Link key={tag} href={`/thoughts?q=${encodeURIComponent(tag)}`} className="chip">#{tag}</Link>)}
              </div>
              <details>
                <summary className="cursor-pointer text-xs muted">Organise</summary>
                <form action={updateThought} className="mt-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                  <input type="hidden" name="id" value={t.id} />
                  <select name="category" defaultValue={t.category} className="input">
                    {THOUGHT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input name="tags" defaultValue={t.tags.join(", ")} className="input" placeholder="Tags" />
                  <button className="btn btn-sm">Save</button>
                </form>
              </details>
              <div className="mt-auto flex flex-wrap gap-1">
                <form action={flagThought}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="field" value="favourite" /><button className="btn btn-sm">{t.favourite ? "★ Favourite" : "☆ Favourite"}</button></form>
                <form action={flagThought}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="field" value="archived" /><button className="btn btn-sm">{t.archived ? "Unarchive" : "Archive"}</button></form>
                <form action={thoughtToTask}><input type="hidden" name="id" value={t.id} /><button className="btn btn-sm">Make a task</button></form>
                <form action={deleteThought}><input type="hidden" name="id" value={t.id} /><button className="btn btn-sm !text-red-700">Delete</button></form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
