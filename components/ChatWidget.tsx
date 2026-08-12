"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi! I'm Atai's AI assistant. Ask me anything about his projects, skills, or experience — I'll answer on his behalf.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2 rounded-full bg-amber text-bg px-4 py-3 sm:px-5 sm:py-3.5 font-mono text-xs uppercase tracking-widest shadow-lg shadow-black/40 hover:bg-amber/90 transition-colors"
      >
        {open ? <X size={16} /> : <MessageCircle size={16} />}
        {open ? "Close" : "Ask AI"}
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-5 z-50 w-auto sm:w-[calc(100vw-2.5rem)] sm:max-w-sm h-[420px] max-h-[70vh] sm:h-[28rem] sm:max-h-[26rem] rounded-lg border border-line bg-surface shadow-2xl shadow-black/50 flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-line bg-surface2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal animate-pulseDot" />
            <span className="font-mono text-[11px] text-muted uppercase tracking-widest">
              Ask about Atai — AI assistant
            </span>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13.5px] leading-6 ${
                    m.role === "user"
                      ? "bg-amber text-bg"
                      : "bg-surface2 border border-line text-ink/90"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-surface2 border border-line rounded-lg px-3.5 py-2.5 text-muted">
                  <Loader2 size={14} className="animate-spin" />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-line flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Ask a question..."
              className="flex-1 resize-none rounded-md bg-surface2 border border-line px-3 py-2 text-base sm:text-[13.5px] text-ink placeholder:text-muted focus:outline-none focus:border-amber/50 max-h-24"
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="shrink-0 rounded-md bg-amber text-bg p-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber/90 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}