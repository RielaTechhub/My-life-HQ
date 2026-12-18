"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword } from "@/lib/password";
import { createSessionToken, sessionMaxAge, SESSION_COOKIE, TZ_COOKIE } from "@/lib/session";

export async function login(_prev: string | null, formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const tz = String(formData.get("tz") ?? "");
  if (!(await checkPassword(password))) {
    await new Promise((r) => setTimeout(r, 800));
    return "That password isn't right.";
  }
  const jar = await cookies();
  const secure = process.env.NODE_ENV === "production";
  jar.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: sessionMaxAge,
  });
  if (tz) jar.set(TZ_COOKIE, tz, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  redirect("/");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
