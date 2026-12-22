"use client";

import { useActionState, useState } from "react";
import { login, signup } from "./actions";

const withTz = (action: (fd: FormData) => void) => (fd: FormData) => {
  fd.set("tz", Intl.DateTimeFormat().resolvedOptions().timeZone);
  return action(fd);
};

export function LoginForm({ signupsOpen, needsCode }: { signupsOpen: boolean; needsCode: boolean }) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [loginError, loginAction, loginPending] = useActionState(login, null);
  const [signupError, signupAction, signupPending] = useActionState(signup, null);

  if (mode === "up") {
    return (
      <form action={withTz(signupAction)} className="mt-8 space-y-3">
        <div><label className="label" htmlFor="name">Your name</label><input id="name" name="name" required className="input" autoComplete="name" autoFocus /></div>
        <fieldset>
          <legend className="label">Gender</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            {[["female", "Female"], ["male", "Male"], ["unspecified", "Prefer not to say"]].map(([v, l]) => (
              <label key={v} className="flex items-center gap-1.5"><input type="radio" name="gender" value={v} defaultChecked={v === "unspecified"} /> {l}</label>
            ))}
          </div>
          <p className="mt-1 text-xs muted">Used to pick your AI companion. You can change your companion any time.</p>
        </fieldset>
        <div><label className="label" htmlFor="su-email">Email</label><input id="su-email" name="email" type="email" required className="input" autoComplete="email" /></div>
        <div><label className="label" htmlFor="su-password">Password</label><input id="su-password" name="password" type="password" required minLength={10} className="input" autoComplete="new-password" placeholder="At least 10 characters" /></div>
        {needsCode && <div><label className="label" htmlFor="code">Invite code</label><input id="code" name="code" required className="input" autoComplete="off" /></div>}
        {signupError && <p className="text-sm text-red-700">{signupError}</p>}
        <button className="btn btn-primary w-full" disabled={signupPending}>{signupPending ? "Creating your account…" : "Create my account"}</button>
        <p className="text-center text-sm muted">Already have an account? <button type="button" className="font-semibold text-[var(--accent)] underline" onClick={() => setMode("in")}>Sign in</button></p>
        <p className="text-xs muted">Your goals, tasks, notes and progress are private to your account.</p>
      </form>
    );
  }

  return (
    <form action={withTz(loginAction)} className="mt-8 space-y-3">
      <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoFocus className="input" autoComplete="email" /></div>
      <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required className="input" autoComplete="current-password" /></div>
      {loginError && <p className="text-sm text-red-700">{loginError}</p>}
      <button className="btn btn-primary w-full" disabled={loginPending}>{loginPending ? "Signing in…" : "Sign in"}</button>
      {signupsOpen && (
        <p className="text-center text-sm muted">New here? <button type="button" className="font-semibold text-[var(--accent)] underline" onClick={() => setMode("up")}>Create an account</button></p>
      )}
      <p className="text-xs muted">Forgot your password? Ask the admin of this site to reset it for you.</p>
    </form>
  );
}
