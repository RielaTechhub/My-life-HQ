"use client";

/* Free, on-device voice using the browser's built-in speech features. */

type RecognitionResult = { transcript: string };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<ArrayLike<RecognitionResult> & { isFinal: boolean }> };
export type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
};

export function createRecognition(): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function canListen() {
  if (typeof window === "undefined") return false;
  return "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
}

/** Turns markdown-ish text into something pleasant to listen to. */
function forSpeech(text: string) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[*_`#>]+/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/^\s*[-•]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  const lang = navigator.language?.slice(0, 2) || "en";
  return (
    voices.find((v) => v.lang.startsWith(lang) && /natural|premium|enhanced|google|samantha|daniel/i.test(v.name)) ??
    voices.find((v) => v.lang.startsWith(lang)) ??
    voices[0]
  );
}

let player: HTMLAudioElement | null = null;
let cloudVoice: boolean | null = null; // null = unknown, false = not configured or failing
let speakToken = 0;

function browserSpeak(text: string, onEnd?: () => void) {
  if (!canSpeak()) { onEnd?.(); return; }
  const synth = window.speechSynthesis;
  synth.cancel();
  // Long answers are read in sentence-sized chunks; some browsers cut off long utterances.
  const chunks = forSpeech(text).match(/[^.!?]+[.!?]*\s*/g) ?? [forSpeech(text)];
  const voice = pickVoice();
  chunks.forEach((chunk, i) => {
    const u = new SpeechSynthesisUtterance(chunk);
    if (voice) u.voice = voice;
    u.rate = 1;
    if (i === chunks.length - 1 && onEnd) u.onend = onEnd;
    synth.speak(u);
  });
}

/**
 * Speaks text with the natural Google AI Studio voice when it is set up,
 * otherwise with the browser's own voice.
 */
export function speak(text: string, onEnd?: () => void) {
  stopSpeaking();
  const token = ++speakToken;
  if (cloudVoice === false) return browserSpeak(text, onEnd);
  (async () => {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: forSpeech(text) }),
      });
      if (res.status === 503) cloudVoice = false;
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      if (token !== speakToken) return; // stopped or replaced meanwhile
      cloudVoice = true;
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      player = audio;
      audio.onended = () => { URL.revokeObjectURL(url); if (player === audio) player = null; onEnd?.(); };
      await audio.play();
    } catch {
      if (token === speakToken) browserSpeak(text, onEnd);
    }
  })();
}

export function stopSpeaking() {
  speakToken++;
  if (player) { player.pause(); player = null; }
  if (canSpeak()) window.speechSynthesis.cancel();
}
