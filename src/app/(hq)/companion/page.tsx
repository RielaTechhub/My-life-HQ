import Link from "next/link";
import { getAiAccess } from "@/lib/ai-context";
import { PageHeader } from "@/components/ui";
import { Chat } from "./chat";

export const metadata = { title: "Companion · My Life HQ" };

export default async function Companion({ searchParams }: PageProps<"/companion">) {
  const sp = await searchParams;
  const ask = typeof sp.ask === "string" ? sp.ask.slice(0, 1000) : "";
  const access = await getAiAccess();
  const allowed = Object.entries(access).filter(([, v]) => v).map(([k]) => k);
  return (
    <div>
      <PageHeader
        icon="✧"
        title="Companion"
        subtitle="A thinking partner, teacher, examiner and accountability partner in one."
      />
      <p className="-mt-3 mb-4 text-xs muted">
        Can see: {allowed.length ? allowed.join(", ") : "nothing"}. <Link href="/settings" className="underline">Change</Link>. Conversations aren&apos;t saved.
      </p>
      <Chat initialInput={ask} initialMode={typeof sp.mode === "string" ? sp.mode : undefined} />
    </div>
  );
}
