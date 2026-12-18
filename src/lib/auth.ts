import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { q } from "./db";
import { SESSION_COOKIE, sessionUserId } from "./session";

export type User = { id: number; email: string | null; name: string | null; is_admin: boolean };

/** The signed-in user for this request. Sends anyone else to the sign-in page. */
export const currentUser = cache(async (): Promise<User> => {
  const id = await sessionUserId((await cookies()).get(SESSION_COOKIE)?.value);
  if (!id) redirect("/login");
  const [u] = await q<User>("SELECT id, email, name, is_admin FROM users WHERE id = $1", [id]);
  if (!u) redirect("/login");
  return u;
});

export async function uid() {
  return (await currentUser()).id;
}

export async function getUserSetting<T>(key: string, fallback: T): Promise<T> {
  const rows = await q<{ value: T }>("SELECT value FROM user_settings WHERE user_id = $1 AND key = $2", [await uid(), key]);
  return rows[0]?.value ?? fallback;
}

export async function setUserSetting(key: string, value: unknown) {
  await q(
    `INSERT INTO user_settings (user_id, key, value) VALUES ($1, $2, $3::jsonb)
     ON CONFLICT (user_id, key) DO UPDATE SET value = EXCLUDED.value`,
    [await uid(), key, JSON.stringify(value)],
  );
}
