"use client";

import { useActionState } from "react";
import { login } from "./actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  const submit = (fd: FormData) => {
    fd.set("tz", Intl.DateTimeFormat().resolvedOptions().timeZone);
    return action(fd);
  };
  return (
    <form action={submit} className="mt-8 space-y-3">
      <label className="block text-sm font-medium" htmlFor="password">Password</label>
      <input id="password" name="password" type="password" required autoFocus className="input" autoComplete="current-password" />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
