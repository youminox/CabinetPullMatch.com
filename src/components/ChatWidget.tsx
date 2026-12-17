"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "Hi! Tell me your current cabinet pull hole-to-hole measurement, drawer/door width, or kitchen door & drawer counts, and I'll match exact-fit hardware, screw lengths, and renovation costs.";

const INITIAL_SUGGESTIONS = [
  "Will a 96mm pull fit my 4-inch cabinet holes?",
  "What pull length fits a 30-inch wide kitchen drawer?",
  "What screw length do I need for 3/4-inch doors vs drawer fronts?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("cpm-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("cpm_visitor_id");
      if (!vid) {
        vid = `cpm-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("cpm_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url:
            typeof window !== "undefined" ? window.location.href : "https://cabinetpullmatch.com/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            data?.error ||
            "Use the interactive Hardware Matcher at CabinetPullMatch.com/#matcher for instant hole-center compatibility and screw math.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please retry in a moment or use the interactive Hole-Center Matcher on this page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 flex h-[470px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#c89b54]/35 bg-[#181410] text-[#f2efe9] shadow-2xl"
          role="dialog"
          aria-label="CabinetPullMatch Hardware Advisor Chat"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#13110e] px-4 py-3">
            <div>
              <div className="font-display text-sm font-bold text-[#f5f1e6]">
                Hardware Fit Advisor
              </div>
              <div className="font-mono text-[10px] text-[#c89b54]">
                CabinetPullMatch.com · Mini AI
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 font-mono text-xs text-[#d6d0c4] hover:bg-white/10"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs" data-lenis-prevent>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#c89b54] font-medium text-[#181614]"
                    : "bg-[#241f19] text-[#f2efe9] border border-white/10"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="max-w-[75%] rounded-xl border border-white/10 bg-[#241f19] px-3.5 py-2 font-mono text-[11px] text-[#c89b54]">
                Checking specs…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 bg-[#15120e] px-3 py-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendMessage(s)}
                className="shrink-0 rounded-full border border-[#8f8a81]/40 bg-[#1f1a15] px-2.5 py-1 font-mono text-[10px] text-[#e8e3d9] transition-colors hover:border-[#e5c68f] hover:text-[#e5c68f]"
              >
                {s}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 bg-[#13110e] p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about hole spacing, screws, hinges…"
              className="flex-1 rounded-xl border border-white/15 bg-[#1e1a15] px-3 py-2 text-xs text-[#f5f1e6] placeholder:text-[#8f8a81] focus:border-[#c89b54] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#c89b54] px-3.5 py-2 font-display text-xs font-bold text-[#181614] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-[#e5c68f]/50 bg-[#13110e] px-4 py-3 font-mono text-xs font-semibold text-[#f5f1e6] shadow-xl transition-transform hover:scale-105"
        aria-label="Open Cabinet Hardware Advisor Chat"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#c89b54]" />
        <span>{open ? "Hide Advisor" : "Ask Hardware AI"}</span>
      </button>
    </div>
  );
}
