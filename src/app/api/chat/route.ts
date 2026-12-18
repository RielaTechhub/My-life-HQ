import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, type UIMessage } from "ai";
import { buildContext, MODES, systemPrompt, type Mode } from "@/lib/ai-context";
import { today } from "@/lib/dates";
import { currentUser } from "@/lib/auth";

export const maxDuration = 120;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages: UIMessage[] = Array.isArray(body?.messages) ? body.messages.slice(-40) : [];
  const mode: Mode = body?.mode in MODES ? body.mode : "companion";
  const me = await currentUser();
  const { text, allowed } = await buildContext(await today());

  const result = streamText({
    model: process.env.AI_MODEL || "openai/gpt-oss-120b",
    system: systemPrompt(mode, text, allowed, { name: me.name, isOwner: me.id === 1 }),
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) });
}
