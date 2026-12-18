import { q } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Public health check: confirms the app can reach its database. Returns no personal data. */
export async function GET() {
  try {
    await q("SELECT 1");
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
}
