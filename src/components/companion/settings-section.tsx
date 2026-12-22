"use client";

import { useRouter } from "next/navigation";
import { CompanionEditor } from "./editor";
import type { Companion } from "@/lib/companion";
import { react } from "./root";

export function CompanionSettings({ look }: { look: Companion }) {
  const router = useRouter();
  return (
    <section className="card" id="companion">
      <h2 className="h2">Your AI companion</h2>
      <p className="mt-1 mb-5 text-sm muted">Choose a companion, change their hair, skin tone, clothes and accessories, or use your own picture. Only you see your companion.</p>
      <CompanionEditor initial={look} onSaved={() => { react("saved"); router.refresh(); }} />
    </section>
  );
}
