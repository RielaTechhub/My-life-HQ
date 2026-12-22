"use server";

import { defaultCompanion } from "@/lib/companion";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSetting, q } from "@/lib/db";
import { checkUserPassword, hashPassword } from "@/lib/password";
import { createSessionToken, sessionMaxAge, SESSION_COOKIE, TZ_COOKIE } from "@/lib/session";

type UserRow = { id: number; email: string | null; password_hash: string | null };

const clean = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 200;

async function startSession(userId: number, tz: string) {
  const jar = await cookies();
  const secure = process.env.NODE_ENV === "production";
  jar.set(SESSION_COOKIE, await createSessionToken(userId), { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: sessionMaxAge });
  if (tz) jar.set(TZ_COOKIE, tz, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
}

async function slow() {
  await new Promise((r) => setTimeout(r, 800));
}

export async function login(_prev: string | null, fd: FormData) {
  const email = clean(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!validEmail(email)) return "Enter the email address you signed up with.";

  const [user] = await q<UserRow>("SELECT id, email, password_hash FROM users WHERE lower(email) = $1", [email]);
  if (user) {
    if (!checkUserPassword(password, user)) { await slow(); return "That email and password don't match."; }
    await startSession(user.id, clean(fd, "tz"));
    redirect("/");
  }

  // The original owner signs in for the first time after accounts were added:
  // their account has no email yet, so the right owner password claims it with this email.
  const [owner] = await q<UserRow>("SELECT id, email, password_hash FROM users WHERE id = 1 AND email IS NULL");
  if (owner && checkUserPassword(password, owner)) {
    await q("UPDATE users SET email = $2 WHERE id = $1 AND email IS NULL", [owner.id, email]);
    await startSession(owner.id, clean(fd, "tz"));
    redirect("/?notice=" + encodeURIComponent("Welcome back! From now on, sign in with this email and your password."));
  }

  await slow();
  return "That email and password don't match.";
}

export async function signup(_prev: string | null, fd: FormData) {
  const name = clean(fd, "name").slice(0, 80);
  const email = clean(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const code = clean(fd, "code");

  const open = await getSetting<boolean>("signups_open", true);
  if (!open) return "New sign-ups are closed at the moment. Ask the person who invited you.";
  const invite = await getSetting<string>("invite_code", "");
  if (invite && code.toLowerCase() !== invite.toLowerCase()) { await slow(); return "That invite code isn't right."; }
  if (!name) return "Please enter your name.";
  if (!validEmail(email)) return "Please enter a valid email address.";
  if (password.length < 10) return "Choose a password of at least 10 characters.";

  const [taken] = await q("SELECT 1 FROM users WHERE lower(email) = $1", [email]);
  if (taken) return "An account with that email already exists. Try signing in.";

  const [user] = await q<{ id: number }>(
    "INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3) RETURNING id",
    [email, name, hashPassword(password)],
  );
  const g = clean(fd, "gender");
  const gender = g === "female" || g === "male" ? g : "unspecified";
  await q(
    "INSERT INTO user_settings (user_id, key, value) VALUES ($1, 'gender', $2::jsonb), ($1, 'companion', $3::jsonb) ON CONFLICT (user_id, key) DO NOTHING",
    [user.id, JSON.stringify(gender), JSON.stringify(defaultCompanion(gender))],
  );
  await startSession(user.id, clean(fd, "tz"));
  redirect("/");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
