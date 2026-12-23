import { NextResponse } from "next/server";

export const maxDuration = 60;

/*
 * Natural spoken answers through Google AI Studio (Gemini text-to-speech).
 * Needs GOOGLE_AI_API_KEY in the environment. Without it the app falls back to the
 * browser's own voice. Optional: GEMINI_TTS_MODEL and GEMINI_TTS_VOICE.
 */
const MODELS = [process.env.GEMINI_TTS_MODEL, "gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
  .filter((m, i, a): m is string => !!m && a.indexOf(m) === i);

function wav(pcm: Buffer, sampleRate = 24000) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

export async function GET() {
  return NextResponse.json({ enabled: !!process.env.GOOGLE_AI_API_KEY });
}

export async function POST(req: Request) {
  const key = process.env.GOOGLE_AI_API_KEY;
  if (!key) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const { text } = (await req.json().catch(() => ({}))) as { text?: string };
  const clean = (text ?? "").trim().slice(0, 4000);
  if (!clean) return NextResponse.json({ error: "empty" }, { status: 400 });

  const voice = process.env.GEMINI_TTS_VOICE || "Kore";
  let lastError = "";
  for (const model of MODELS) {
    // Newer models take { voice }, older ones take prebuiltVoiceConfig; try the matching shape.
    const voiceConfig = model.startsWith("gemini-2.5")
      ? { prebuiltVoiceConfig: { voiceName: voice } }
      : { voice };
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        // Send only the words to be spoken: any style note in here gets read out loud.
        contents: [{ role: "user", parts: [{ text: clean }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig } },
      }),
    });
    if (!res.ok) {
      lastError = `${model}: ${res.status} ${(await res.text()).slice(0, 300)}`;
      // Auth or quota problems won't be fixed by another model.
      if (res.status === 401 || res.status === 403 || res.status === 429) break;
      continue;
    }
    const data = await res.json();
    const part = data?.candidates?.[0]?.content?.parts?.find((p: { inlineData?: unknown }) => p.inlineData);
    const b64: string | undefined = part?.inlineData?.data;
    if (!b64) { lastError = `${model}: no audio returned`; continue; }
    let audio = Buffer.from(b64, "base64");
    if (audio.subarray(0, 4).toString("ascii") !== "RIFF") {
      const rate = Number(/rate=(\d+)/.exec(part.inlineData.mimeType ?? "")?.[1]) || 24000;
      audio = wav(audio, rate);
    }
    return new Response(new Uint8Array(audio), {
      headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" },
    });
  }
  console.error("TTS failed", lastError);
  return NextResponse.json({ error: "tts_failed" }, { status: 502 });
}
