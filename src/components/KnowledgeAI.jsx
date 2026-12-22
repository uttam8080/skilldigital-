"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { AI_SUGGESTED_PROMPTS, getDemoAIResponse } from "@/data/landingData";

const INITIAL_MESSAGES = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi! I'm **Knowledge AI**. Tell me what skill or goal you're interested in, and I'll recommend the best categories inside NexaVault or explain the ₹699 one-time offer.",
  },
];

function renderSimpleBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function KnowledgeAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, thinking]);

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text || thinking) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    // Clearly labeled local Demo Mode until Stage 9 wires the secure backend LLM API route.
    setTimeout(() => {
      const reply = getDemoAIResponse(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: reply,
        },
      ]);
      setThinking(false);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Close Knowledge AI assistant" : "Open Knowledge AI assistant"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-8px_rgba(99,102,241,0.85)] transition hover:brightness-110 sm:bottom-6 sm:right-6"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <Sparkles className="h-5 w-5" />
            <span className="hidden sm:inline">Knowledge AI</span>
          </>
        )}
      </motion.button>

      {/* Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-20 right-4 z-50 flex h-[500px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0B1020]/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:bottom-24 sm:right-6"
            role="dialog"
            aria-label="Knowledge AI Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 bg-gradient-to-r from-violet-600/15 via-blue-600/10 to-cyan-500/10 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-white">Knowledge AI</h3>
                    <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                      Demo Mode
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Local preview • Backend LLM in Stage 9
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white"
                        : "rounded-bl-sm border border-slate-800 bg-slate-900/90 text-slate-200"
                    }`}
                  >
                    {renderSimpleBold(msg.content)}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs text-slate-400">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggested Prompts */}
            <div className="border-t border-slate-800/80 bg-slate-950/50 px-3 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {AI_SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-800 bg-[#080B14] px-3 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about categories or ₹699..."
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-violet-500/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || thinking}
                aria-label="Send message"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
