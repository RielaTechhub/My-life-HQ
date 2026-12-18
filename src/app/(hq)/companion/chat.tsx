"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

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

export function Chat() {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("companion");
  const { messages, sendMessage, status, error, setMessages, stop } = useChat();
  const [input, setInput] = useState("");
  const busy = status === "submitted" || status === "streaming";

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    sendMessage({ text }, { body: { mode } });
    setInput("");
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`rounded-2xl border p-3 text-left transition ${mode === m.id ? "border-transparent bg-[image:var(--grad)] text-[#f7f1ea] shadow-lg" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]"}`}
          >
            <div className="font-medium">{m.label}</div>
            <div className={`text-xs ${mode === m.id ? "text-[#f7f1ea]/80" : "muted"}`}>{m.hint}</div>
          </button>
        ))}
      </div>

      <div className="card min-h-[320px] space-y-4">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm muted">Try one of these, or write your own:</p>
            {STARTERS[mode].map((s) => (
              <button key={s} className="btn btn-sm mr-2" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[image:var(--grad)] px-4 py-2 text-[#f7f1ea]" : "max-w-[95%] rounded-2xl rounded-bl-md bg-[var(--accent-soft)] px-4 py-3"}>
            {m.parts.map((p, i) => p.type === "text" ? <div key={i} className="whitespace-pre-wrap leading-relaxed">{p.text}</div> : null)}
          </div>
        ))}
        {status === "submitted" && <p className="text-sm muted">Thinking…</p>}
        {error && (
          <p className="text-sm text-red-700">
            The companion couldn&apos;t answer. If this keeps happening, AI Gateway may need credits or a billing method on your Vercel account.
          </p>
        )}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          rows={2}
          className="input"
          placeholder="Message your companion (Shift+Enter for a new line)"
        />
        <div className="flex flex-col gap-1">
          {busy ? <button type="button" className="btn" onClick={stop}>Stop</button> : <button className="btn btn-primary">Send</button>}
          {messages.length > 0 && !busy && <button type="button" className="btn btn-sm" onClick={() => setMessages([])}>Clear</button>}
        </div>
      </form>
    </div>
  );
}
