"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { canListen, canSpeak, createRecognition, speak, stopSpeaking, type Recognition } from "@/components/voice";

const MODES = [
  { id: "companion", label: "Companion", hint: "Think out loud, reflect, decide" },
  { id: "instructor", label: "Instructor", hint: "Learn a subject step by step" },
  { id: "examiner", label: "Examiner", hint: "Quiz me and explain mistakes" },
  { id: "accountability", label: "Accountability", hint: "Review my commitments honestly" },
] as const;

const STARTERS: Record<string, string[]> = {
  companion: ["Help me think through a decision I'm stuck on.", "I have an idea I want to explore."],
  instructor: ["Teach me the basics of budgeting, one step at a time.", "Help me improve how I write professional emails."],
  examiner: ["Quiz me on the notes I'm about to paste.", "Test me on English punctuation rules."],
  accountability: ["Look at today's plan. Is it realistic?", "Why do I keep postponing things? Look at my missed tasks."],
};

export function Chat({ initialInput = "", initialMode = "companion" }: { initialInput?: string; initialMode?: string }) {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>(MODES.find((m) => m.id === initialMode)?.id ?? "companion");
  const { messages, sendMessage, status, error, setMessages, stop } = useChat();
  const [input, setInput] = useState(initialInput);
  const busy = status === "submitted" || status === "streaming";

  // Voice: read answers aloud and talk instead of typing.
  const [voiceOk, setVoiceOk] = useState({ speak: false, listen: false });
  const [naturalVoice, setNaturalVoice] = useState(false);
  const [autoRead, setAutoRead] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const recRef = useRef<Recognition | null>(null);
  const spokenRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const id = setTimeout(() => {
      setVoiceOk({ speak: canSpeak(), listen: canListen() });
      setAutoRead(localStorage.getItem("lhq_autoread") === "1");
    }, 0);
    if (canSpeak()) window.speechSynthesis.getVoices();
    fetch("/api/tts").then((r) => r.json()).then((d) => setNaturalVoice(!!d.enabled)).catch(() => {});
    return () => { clearTimeout(id); stopSpeaking(); recRef.current?.stop(); };
  }, []);

  const textOf = (m: (typeof messages)[number]) => m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");

  const readAloud = (id: string, text: string) => {
    if (speakingId === id) { stopSpeaking(); setSpeakingId(null); return; }
    setSpeakingId(id);
    speak(text, () => setSpeakingId(null));
  };

  // When an answer finishes and "read aloud" is on, speak it.
  useEffect(() => {
    if (status !== "ready" || !autoRead) return;
    const last = messages[messages.length - 1];
    if (!last || last.role !== "assistant" || spokenRef.current.has(last.id)) return;
    spokenRef.current.add(last.id);
    const text = last.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
    const t = setTimeout(() => { setSpeakingId(last.id); speak(text, () => setSpeakingId(null)); }, 0);
    return () => clearTimeout(t);
  }, [status, autoRead, messages]);

  const toggleAutoRead = () => {
    const next = !autoRead;
    setAutoRead(next);
    localStorage.setItem("lhq_autoread", next ? "1" : "0");
    if (!next) { stopSpeaking(); setSpeakingId(null); }
  };

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    stopSpeaking();
    setSpeakingId(null);
    sendMessage({ text }, { body: { mode } });
    setInput("");
  };

  const toggleListening = () => {
    if (listening) { recRef.current?.stop(); return; }
    const rec = createRecognition();
    if (!rec) return;
    stopSpeaking();
    rec.lang = navigator.language || "en-GB";
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = "";
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interim += r[0].transcript;
      }
      setInput((finalText + interim).trim());
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => {
      setListening(false);
      recRef.current = null;
      if (finalText.trim()) {
        // Spoken questions get spoken answers.
        if (!autoRead) { setAutoRead(true); localStorage.setItem("lhq_autoread", "1"); }
        send(finalText.trim());
      }
    };
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`border p-3 text-left transition ${mode === m.id ? "border-transparent bg-[image:var(--grad)] text-[var(--on-grad)] shadow-lg" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}
          >
            <div className="font-medium">{m.label}</div>
            <div className={`text-xs ${mode === m.id ? "text-[var(--on-grad)] opacity-80" : "muted"}`}>{m.hint}</div>
          </button>
        ))}
      </div>

      <div className="card min-h-[320px] space-y-4">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm muted">Try one of these, or write your own:</p>
            {STARTERS[mode].map((s) => (
              <button key={s} className="btn btn-sm mb-2 mr-2 !text-left !text-xs !normal-case !tracking-normal" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "ml-auto max-w-[85%] bg-[image:var(--grad)] px-4 py-2 text-[var(--on-grad)]" : "max-w-[95%] bg-[var(--accent-soft)] px-4 py-3"}>
            {m.parts.map((p, i) => p.type === "text" ? <div key={i} className="whitespace-pre-wrap leading-relaxed">{p.text}</div> : null)}
            {m.role === "assistant" && (voiceOk.speak || naturalVoice) && !(busy && m.id === messages[messages.length - 1]?.id) && (
              <button
                onClick={() => readAloud(m.id, textOf(m))}
                className="mt-2 inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]"
                aria-label={speakingId === m.id ? "Stop reading" : "Read aloud"}
              >
                {speakingId === m.id ? "■ Stop" : "🔊 Listen"}
              </button>
            )}
          </div>
        ))}
        {status === "submitted" && <p className="text-sm muted">Thinking…</p>}
        {error && (
          <p className="text-sm text-red-700">
            The companion couldn&apos;t answer. If this keeps happening, AI Gateway may need credits or a billing method on your Vercel account.
          </p>
        )}
      </div>

      {(voiceOk.speak || voiceOk.listen || naturalVoice) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          {(voiceOk.speak || naturalVoice) && (
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={autoRead} onChange={toggleAutoRead} />
              Read answers aloud
              <span className="muted text-xs">({naturalVoice ? "natural Google voice" : "device voice"})</span>
            </label>
          )}
          {listening && <span className="font-semibold text-[var(--accent)]">● Listening… speak now</span>}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
        {voiceOk.listen && (
          <button
            type="button"
            onClick={toggleListening}
            aria-label={listening ? "Stop listening" : "Speak your message"}
            title={listening ? "Stop listening" : "Speak your message"}
            className={`flex h-auto w-12 shrink-0 items-center justify-center rounded-xl border text-xl transition ${listening ? "animate-pulse border-transparent bg-[image:var(--grad)] text-[var(--on-grad)]" : "border-[var(--line)] bg-[var(--surface-solid)] hover:border-[var(--tone-3)]"}`}
          >
            🎙
          </button>
        )}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          rows={2}
          className="input"
          placeholder={listening ? "Listening…" : "Type or tap the mic to talk (Shift+Enter for a new line)"}
        />
        <div className="flex flex-col gap-1">
          {busy ? <button type="button" className="btn" onClick={stop}>Stop</button> : <button className="btn btn-primary">Send</button>}
          {messages.length > 0 && !busy && <button type="button" className="btn btn-sm" onClick={() => setMessages([])}>Clear</button>}
        </div>
      </form>
    </div>
  );
}
