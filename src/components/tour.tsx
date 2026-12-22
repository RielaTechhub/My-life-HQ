"use client";

import { TOUR_EVENT } from "@/components/companion/root";

/** Opens the companion's welcome, where the tour can be started or continued. */
export function startTour() {
  window.dispatchEvent(new Event(TOUR_EVENT));
}

/** The round "?" Help button in the header. */
export function TourButton() {
  return (
    <button
      type="button"
      data-tour="help"
      onClick={startTour}
      aria-label="Help: see your companion and the tour"
      title="Help"
      className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-solid)] font-bold text-[var(--accent)] transition hover:scale-105"
    >
      ?
    </button>
  );
}

/** Replay button for the Settings page. */
export function ReplayTour() {
  return (
    <section className="card">
      <h2 className="h2">Help and the tour</h2>
      <p className="mt-1 text-sm muted">See the welcome from your companion again and restart the guided tour.</p>
      <button type="button" className="btn btn-primary mt-3" onClick={() => { window.scrollTo({ top: 0 }); startTour(); }}>▶ Restart the tour</button>
    </section>
  );
}
