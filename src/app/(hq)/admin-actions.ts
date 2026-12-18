"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { q, setSetting } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { hashPassword, randomPassword } from "@/lib/password";

async function requireAdmin() {
  const me = await currentUser();
  if (!me.is_admin) redirect("/settings");
  return me;
}

const done = (msg: string) => redirect("/settings?notice=" + encodeURIComponent(msg) + "#members");

export async function saveSignupSettings(f: FormData) {
  await requireAdmin();
  await setSetting("signups_open", f.get("open") === "on");
  await setSetting("invite_code", String(f.get("code") ?? "").trim().slice(0, 40));
  revalidatePath("/settings");
  done("Sign-up settings saved.");
}

export async function resetMemberPassword(f: FormData) {
  const me = await requireAdmin();
  const id = Number(f.get("id"));
  if (!id || id === me.id) return;
  const pw = randomPassword();
  const rows = await q("UPDATE users SET password_hash = $2 WHERE id = $1 RETURNING id", [id, hashPassword(pw)]);
  if (!rows.length) return;
  // Shown once on the Settings page via a short-lived cookie, so it never appears in a URL.
  (await cookies()).set("lhq_flash", `New temporary password: ${pw}. Share it privately with them and ask them to change it in Settings.`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/settings", maxAge: 120,
  });
  redirect("/settings#members");
}

export async function removeMember(f: FormData) {
  const me = await requireAdmin();
  const id = Number(f.get("id"));
  if (!id || id === me.id || f.get("confirm") !== "on") done("Tick the box to confirm before removing a member.");
  await q("DELETE FROM users WHERE id = $1 AND NOT is_admin", [id]);
  revalidatePath("/settings");
  done("Member removed, together with all their data.");
}

export async function saveMyName(f: FormData) {
  const me = await currentUser();
  await q("UPDATE users SET name = $2 WHERE id = $1", [me.id, String(f.get("name") ?? "").trim().slice(0, 80) || null]);
  revalidatePath("/", "layout");
  redirect("/settings?notice=" + encodeURIComponent("Name saved."));
}
