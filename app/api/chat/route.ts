import { NextRequest, NextResponse } from "next/server";
import type { ChatMessage } from "@/lib/types";
import { getCareerAssistantResponse } from "@/lib/ai";
import { retrieveContext } from "@/lib/rag";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  let body: { messages?: ChatMessage[]; locale?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages: ChatMessage[] = Array.isArray(body?.messages)
    ? body.messages
    : [];
  const locale: "tr" | "en" = body?.locale === "en" ? "en" : "tr";

  if (messages.length === 0) {
    return NextResponse.json({ error: "No messages" }, { status: 400 });
  }

  const lastUserMessage = messages[messages.length - 1]?.content ?? "";

  if (!lastUserMessage.trim()) {
    return NextResponse.json({ error: "Empty message" }, { status: 400 });
  }

  const ragContext = retrieveContext(lastUserMessage, 3);

  console.log(
    `[chat] model=llama-3.3-70b-versatile locale=${locale} ` +
    `messages=${messages.length} ragChunks=${ragContext ? 3 : 0} ` +
    `lastMsgLen=${lastUserMessage.length}`
  );

  const reply = await getCareerAssistantResponse(messages, locale, ragContext);

  const elapsed = Date.now() - startTime;
  console.log(`[chat] completed in ${elapsed}ms`);

  try {
    const logPath = path.join(process.cwd(), "responses", "chat_log.jsonl");
    const logEntry = {
      timestamp: new Date().toISOString(),
      userMessage: lastUserMessage,
      reply: reply,
      elapsedMs: elapsed
    };
    fs.appendFileSync(logPath, JSON.stringify(logEntry) + "\n");
  } catch (err) {
    console.error("Failed to write chat log:", err);
  }

  return NextResponse.json({ reply });
}