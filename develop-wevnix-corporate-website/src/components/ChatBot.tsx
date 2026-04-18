"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "./LanguageProvider";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  time: string;
}

const quickReplies = {
  en: ["Pricing", "Services", "Contact", "Domain"],
  bn: ["মূল্য", "সেবা", "যোগাযোগ", "ডোমেইন"],
};

export default function ChatBot() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: "1",
        role: "bot",
        text: lang === "bn" 
          ? "আসসালামু আলাইকুম! আমি Wevnix সহকারী। কিভাবে সাহায্য করতে পারি?" 
          : "Hello! I'm Wevnix AI assistant. How can I help you today?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, [lang, messages.length]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang }),
      });
      const data = await res.json();
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: data.reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(m => [...m, botMsg]);
    } catch {
      setMessages(m => [...m, {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: lang === "bn" ? "দুঃখিত, সংযোগে সমস্যা। WhatsApp করুন: 01791453443" : "Sorry, connection issue. WhatsApp us: 01791453443",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-50 w-14 h-14 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-lg grid place-items-center hover:scale-105 transition"
          aria-label="Open chat"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 left-5 z-50 w-[340px] sm:w-[380px] h-[520px] bg-white dark:bg-zinc-900 rounded-[20px] shadow-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col overflow-hidden">
          <div className="bg-zinc-900 dark:bg-zinc-800 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 grid place-items-center">
                <span className="text-sm font-bold">W</span>
              </div>
              <div>
                <div className="font-semibold text-[15px] leading-tight">Wevnix Assistant</div>
                <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  {lang === "bn" ? "অনলাইন • সাধারণত ১ মিনিটে উত্তর" : "Online • Replies in ~1 min"}
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-zinc-50 dark:bg-zinc-950">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
                  m.role === "user" 
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-br-md" 
                    : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-bl-md"
                }`}>
                  <div>{m.text}</div>
                  <div className={`text-[10px] mt-1 ${m.role === "user" ? "text-zinc-400" : "text-zinc-500"}`}>{m.time}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl rounded-bl-md px-3.5 py-2.5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay:"0ms"}}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay:"150ms"}}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{animationDelay:"300ms"}}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-3 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <div className="flex gap-1.5 mb-2 overflow-x-auto no-scrollbar">
              {quickReplies[lang].map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="shrink-0 px-2.5 py-1 rounded-full text-xs border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  {q}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === "bn" ? "মেসেজ লিখুন..." : "Type a message..."}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-violet-500/30"
              />
              <button type="submit" disabled={loading || !input.trim()} className="w-10 h-10 grid place-items-center rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 disabled:opacity-40">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5-5 5 5M12 7v10"/></svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}