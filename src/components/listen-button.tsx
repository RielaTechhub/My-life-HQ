"use client";

import { useEffect, useState } from "react";
import { speak, stopSpeaking } from "./voice";

/** Reads a short passage aloud (natural Google voice when set up, otherwise the device voice). */
export function ListenButton({ text, className = "" }: { text: string; className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => () => stopSpeaking(), []);
  return (
    <button
      type="button"
      className={`btn btn-sm ${className}`}
      onClick={() => {
        if (on) { stopSpeaking(); setOn(false); return; }
        setOn(true);
        speak(text, () => setOn(false));
      }}
    >
      {on ? "■ Stop" : "🔊 Listen"}
    </button>
  );
}
