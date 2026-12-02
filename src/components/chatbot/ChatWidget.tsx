"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { greeting, suggestedQuestions } from "@/data/chatbot";
import { localProvider, type ChatProvider } from "@/lib/chatbot/engine";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  followUps?: string[];
}

const initial: Message[] = [
  { id: 0, role: "bot", text: greeting, followUps: suggestedQuestions },
];

export function ChatWidget({
  provider = localProvider,
}: {
  provider?: ChatProvider;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initial);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, busy, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text }]);
    setInput("");
    setBusy(true);
    try {
      const reply = await provider.ask(text);
      setMessages((m) => [
        ...m,
        { id: nextId.current++, role: "bot", text: reply.text, followUps: reply.followUps },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: nextId.current++,
          role: "bot",
          text: "Sorry, something went wrong. Please try again.",
          followUps: suggestedQuestions.slice(0, 3),
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setMessages(initial);
    nextId.current = 1;
    setInput("");
    setBusy(false);
  }

  const last = messages[messages.length - 1];
  const chips = !busy && last?.role === "bot" ? (last.followUps ?? []) : [];

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`Ask about ${profile.name}`}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-20 flex max-h-[min(34rem,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card sm:absolute sm:inset-x-auto sm:bottom-16 sm:right-0 sm:w-96"
          >
            <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
              <div>
                <h2 className="text-sm font-semibold">Ask about {profile.name}</h2>
                <p className="text-xs text-fg-muted">Answers from verified portfolio info</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={reset}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="flex size-9 items-center justify-center rounded-full text-fg-muted hover:bg-surface-muted hover:text-fg"
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    launcherRef.current?.focus();
                  }}
                  aria-label="Close chat"
                  className="flex size-9 items-center justify-center rounded-full text-fg-muted hover:bg-surface-muted hover:text-fg"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
            </header>

            <div
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <p
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-accent text-on-accent"
                        : "bg-surface-muted text-fg",
                    )}
                  >
                    <span className="sr-only">{m.role === "user" ? "You: " : "Assistant: "}</span>
                    {m.text}
                  </p>
                </div>
              ))}
              {busy && (
                <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                  <span className="flex gap-1 rounded-2xl bg-surface-muted px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="size-1.5 rounded-full bg-fg-muted"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {chips.length > 0 && (
              <div
                className="flex max-h-28 flex-wrap gap-2 overflow-y-auto px-4 pb-3"
                aria-label="Suggested questions"
              >
                {chips.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                maxLength={200}
                autoComplete="off"
                className="min-h-11 flex-1 rounded-full border border-border bg-bg px-4 text-sm text-fg placeholder:text-fg-muted"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send question"
                className="flex size-11 items-center justify-center rounded-full bg-accent text-on-accent transition-opacity disabled:opacity-40"
              >
                <Send aria-hidden="true" className="size-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : `Open chat to ask about ${profile.name}`}
        aria-expanded={open}
        className="flex size-14 items-center justify-center rounded-full bg-accent text-on-accent shadow-card transition-transform hover:scale-105"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <MessageCircle aria-hidden="true" className="size-6" />
        )}
      </button>
    </div>
  );
}
