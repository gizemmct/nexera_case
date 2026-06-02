"use client";

import { useState } from "react";
import type { ChatMessage } from "@/lib/types";


type Locale = "tr" | "en";

const STRINGS: Record<Locale, {
  title: string;
  subtitle: string;
  empty: string;
  placeholder: string;
  send: string;
  error: string;
  inputLabel: string;
}> = {
  tr: {
    title: "Nexera Yapay Zeka Vaka Çalışması",
    subtitle:
      "Başlangıç iskeleti. Asistanı burada geliştirin. Modeli app/api/chat/route.ts içinde bağlayın.",
    empty: "Sohbete başlamak için bir mesaj gönderin.",
    placeholder: "Bir mesaj yazın...",
    send: "Gönder",
    error: "Bir hata oluştu. Lütfen tekrar deneyin.",
    inputLabel: "Mesaj girişi",
  },
  en: {
    title: "Nexera AI Case Study",
    subtitle:
      "Starter skeleton. Build your assistant here. Connect a model in app/api/chat/route.ts",
    empty: "Send a message to start the conversation.",
    placeholder: "Type a message...",
    send: "Send",
    error: "Something went wrong. Please try again.",
    inputLabel: "Message input",
  },
};

export default function Home() {
  const [locale, setLocale] = useState<Locale>("tr");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const t = STRINGS[locale];

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // NOTE: the UI language is sent as "locale". The assistant must
        // answer in this language, regardless of the language the user typed.
        body: JSON.stringify({ messages: next, locale }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: t.error }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div className="header">
        <div className="header-row">
          <h1>{t.title}</h1>
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={locale === "tr" ? "active" : ""}
              onClick={() => setLocale("tr")}
            >
              TR
            </button>
            <button
              type="button"
              className={locale === "en" ? "active" : ""}
              onClick={() => setLocale("en")}
            >
              EN
            </button>
          </div>
        </div>
        <p>{t.subtitle}</p>
      </div>

      <div className="messages">
        {messages.length === 0 ? (
          <div className="empty">{t.empty}</div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`bubble ${m.role}`}>
              {m.content}
            </div>
          ))
        )}
        {loading && <div className="bubble assistant">...</div>}
      </div>

      <form className="composer" onSubmit={sendMessage}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.inputLabel}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          {t.send}
        </button>
      </form>
    </main>
  );
}
