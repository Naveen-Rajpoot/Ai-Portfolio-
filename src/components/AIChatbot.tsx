import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Terminal, Sparkles, AlertCircle } from "lucide-react";
import { Message } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am Naveen's AI Clone. Ask me anything about my full-stack credentials, projects (like KVision or the AI Learning Companion), startup visions, or how I balance coding with severe JEE mathematics!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    if (!textToSend) setInputValue("");
    setErrorMsg("");

    const newMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, newMsg]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, newMsg] })
      });

      if (!response.ok) {
        throw new Error("Chat processor response failure");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Failed to communicate with AI model clone. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const presetSuggestions = [
    "What is the KVision School Platform?",
    "How do you balance software with JEE?",
    "What is your Startup Vision?",
    "Tell me about the AI Learning Assistant"
  ];

  return (
    <>
      {/* Floating launcher trigger circle */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          id="ai-chatbot-launcher"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.55)] cursor-pointer focus:outline-none border border-indigo-400/20 group relative overflow-hidden"
          title="Speak with Naveen's AI Clone"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X className="w-6 h-6 z-10" /> : <MessageSquare className="w-6 h-6 z-10 animate-pulse" />}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 via-indigo-600 to-purple-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </div>

      {/* Slide-out Chat Drawer layout */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-6 w-[340px] sm:w-[400px] h-[500px] bg-white/75 dark:bg-[#030303]/75 backdrop-blur-xl rounded-3xl border border-white/10 z-45 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)] overflow-hidden text-gray-900 dark:text-white"
          >
            {/* Header console panel */}
            <div className="px-5 py-4 border-b border-white/10 bg-white/95 dark:bg-[#030303]/95 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-mono font-bold">
                  NR
                </div>
                <div className="text-left leading-none">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400">Cognitive clone</span>
                  <h4 className="font-sans font-bold text-xs text-gray-950 dark:text-gray-100 mt-0.5">NAVEEN_AI_AGENT//2.6</h4>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20 select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-indigo-405">
                  ONLINE
                </span>
              </div>
            </div>

            {/* Scrollable messages container area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {messages.map((msg, idx) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
                  >
                    <div className={`p-4 max-w-[85%] rounded-2xl text-left text-xs font-medium font-sans ${
                      isAssistant
                        ? "bg-gray-100 dark:bg-white/5 border border-gray-200/50 dark:border-white/[0.04] text-gray-800 dark:text-gray-200"
                        : "bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-sm"
                    }`}>
                      {msg.content}
                    </div>
                  </motion.div>
                );
              })}

              {/* Dynamic loading typing wave */}
              {loading && (
                <div className="flex justify-start">
                  <div className="p-4 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200/50 dark:border-white/[0.04] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce duration-300" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce duration-300" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce duration-300" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-500 font-sans text-xs shrink-0 select-none">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </div>
              )}
            </div>

            {/* preset selection cards */}
            <div className="px-5 pb-2 pt-1 shrink-0 overflow-x-auto whitespace-nowrap flex gap-2 no-scrollbar border-t border-white/5 select-none text-left">
              {presetSuggestions.map((topic, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(topic)}
                  disabled={loading}
                  id={`preset-topic-${index}`}
                  className="inline-block px-3 py-1.5 font-sans font-bold text-[9px] uppercase tracking-wider text-slate-500 dark:text-indigo-400 hover:text-white dark:hover:text-indigo-300 border border-white/10 bg-white/5 dark:bg-[#030303]/40 hover:bg-indigo-500/10 rounded-xl transition-all cursor-pointer grow-0 shrink-0 select-none"
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Input operational panel */}
            <div className="p-4 border-t border-white/10 bg-white/95 dark:bg-[#030303]/95 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
                id="chatbot-form"
              >
                <input
                  type="text"
                  id="chatbot-input-text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask standard query..."
                  disabled={loading}
                  className="flex-1 bg-white/5 dark:bg-[#030303]/40 border border-white/10 rounded-xl py-2 px-3.5 font-sans text-xs focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 text-gray-800 dark:text-gray-200 font-semibold"
                />
                <button
                  type="submit"
                  id="chatbot-submit"
                  disabled={loading}
                  className="p-2.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/20 text-indigo-400 focus:outline-none hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all cursor-pointer border border-indigo-400/20"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
