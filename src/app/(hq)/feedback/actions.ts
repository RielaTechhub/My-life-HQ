"use server";

import { redirect } from "next/navigation";
import { q } from "@/lib/db";
import { currentUser } from "@/lib/auth";

const text = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim().slice(0, 2000) : null;
};

export async function sendFeedback(f: FormData) {
  const me = await currentUser();
  const r = Number(f.get("rating"));
  const rating = Number.isInteger(r) && r >= 1 && r <= 5 ? r : null;
  const again = ["yes", "maybe", "no"].includes(String(f.get("again"))) ? String(f.get("again")) : null;
  const fields = { purpose: text(f, "purpose"), confusing: text(f, "confusing"), liked: text(f, "liked"), other: text(f, "other") };
  if (!rating && !again && !Object.values(fields).some(Boolean)) {
    redirect(`/feedback?notice=${encodeURIComponent("Please give a star rating or write a few words first.")}`);
  }
  await q(
    "INSERT INTO feedback (user_id, rating, purpose, confusing, liked, again, other) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [me.id, rating, fields.purpose, fields.confusing, fields.liked, again, fields.other],
  );
  redirect("/feedback?sent=1");
}
