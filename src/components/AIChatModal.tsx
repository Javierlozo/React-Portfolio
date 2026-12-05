"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "What's Luis's strongest technical skill?",
  "Tell me about his cybersecurity experience",
  "What projects has he shipped?",
  "What are his honest skill gaps?",
  "Why should we hire Luis over other candidates?",
  "What's his experience with cloud and DevOps?",
  "How does he approach learning new technologies?",
  "What kind of teams and roles is he looking for?",
];

export default function AIChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(modalRef, true);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Prevent body scroll when modal is open and handle mobile keyboard
  useEffect(() => {
    document.body.style.overflow = "hidden";

    // On mobile, scroll input into view when keyboard opens
    const handleResize = () => {
      if (window.visualViewport) {
        const modal = document.getElementById("ai-chat-modal");
        if (modal) {
          modal.style.height = `${window.visualViewport.height}px`;
        }
      }
    };

    window.visualViewport?.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.visualViewport?.removeEventListener("resize", handleResize);
    };
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isStreaming) return;

      const userMessage: Message = { role: "user", content: text.trim() };
      const newMessages = [...messages, userMessage];
      setMessages(newMessages);
      setInput("");
      setIsStreaming(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: newMessages }),
        });

        if (!res.ok) throw new Error("Failed to get response");

        const reader = res.body?.getReader();
        if (!reader) throw new Error("No reader");

        const decoder = new TextDecoder();
        let assistantContent = "";

        setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") break;
              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  assistantContent += parsed.content;
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                      role: "assistant",
                      content: assistantContent,
                    };
                    return updated;
                  });
                }
              } catch {
                // skip malformed chunks
              }
            }
          }
        }
      } catch (error) {
        console.error("Chat error:", error);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, something went wrong. Please try again.",
          },
        ]);
      } finally {
        setIsStreaming(false);
      }
    },
    [messages, isStreaming]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="fixed inset-0 z-modal flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 backdrop-blur-sm bg-black/40 dark:bg-black/60"
        onClick={onClose}
      />

      <div
        id="ai-chat-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-chat-heading"
        className="relative w-full h-[100dvh] sm:h-[600px] sm:max-w-lg sm:rounded-xl border shadow-2xl flex flex-col overflow-hidden bg-surface-elevated border-divider"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-divider">
          <div className="flex items-center gap-2">
            <h2 id="ai-chat-heading" className="text-[0.9375rem] font-semibold text-content">
              Ask about Luis
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close chat"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-content-subtle transition-colors hover:bg-gray-100 hover:text-content dark:hover:bg-gray-800"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="m3.5 3.5 9 9m0-9-9 9" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" data-lenis-prevent>
          {messages.length === 0 && (
            <div className="space-y-4">
              <p className="text-[0.9375rem] text-content-muted">
                Ask me anything about Luis&apos;s experience, skills, or projects.
              </p>
              <div className="divide-y divide-[var(--border)] border-y border-divider">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="block w-full text-left text-[0.9375rem] py-2.5 transition-colors cursor-pointer text-content-muted hover:text-accent"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-4 py-2.5 text-[0.9375rem] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                    : "bg-gray-100 text-content dark:bg-gray-800"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                {msg.role === "assistant" &&
                  msg.content === "" &&
                  isStreaming && (
                    <span
                      className="inline-flex items-center gap-1"
                      role="status"
                      aria-label="Assistant is typing"
                    >
                      <span className="w-1.5 h-1.5 rounded-full animate-typing-dot bg-gray-500 dark:bg-gray-400" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-typing-dot bg-gray-500 dark:bg-gray-400" style={{ animationDelay: "200ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-typing-dot bg-gray-500 dark:bg-gray-400" style={{ animationDelay: "400ms" }} />
                    </span>
                  )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-4 py-3 border-t border-divider"
        >
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Luis's experience..."
              rows={1}
              className="flex-1 rounded-lg border border-gray-300 bg-surface px-3 py-2.5 text-base sm:text-[0.9375rem] resize-none text-content placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-700 dark:focus:border-gray-300"
            />
            <button
              type="submit"
              disabled={!input.trim() || isStreaming}
              className="inline-flex h-[2.625rem] items-center rounded-lg px-4 text-[0.9375rem] font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-gray-900 hover:bg-gray-700 text-white dark:bg-gray-100 dark:hover:bg-white dark:text-gray-900"
            >
              Send
            </button>
          </div>
          <p className="text-xs mt-2 leading-relaxed text-content-subtle">
            Powered by AI. Responses based on Luis&apos;s actual experience.
            {" "}Messages are sent to OpenAI to generate a reply and are not stored here.{" "}
            <a href="/privacy" className="link">Privacy</a>
          </p>
        </form>
      </div>
    </div>
  );
}
