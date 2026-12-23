"use client";

import { useFormStatus } from "react-dom";

/** A submit button that shows a waiting label while its form is being sent. */
export function PendingButton({ children, pending, className = "btn btn-primary" }: { children: React.ReactNode; pending: string; className?: string }) {
  const { pending: busy } = useFormStatus();
  return <button className={className} disabled={busy} aria-busy={busy}>{busy ? pending : children}</button>;
}
