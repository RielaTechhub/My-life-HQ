import { LoginForm } from "./form";

export const metadata = { title: "Sign in · My Life HQ" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Private</p>
        <h1 className="mt-2 font-serif text-4xl">My Life HQ</h1>
        <p className="mt-3 text-[var(--muted)]">
          A dependable place to keep promises to yourself, recover when life interrupts, and turn what you learn into how you live.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
