// src/app/chat/[domain]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Sidebar from "@/components/sidebar";
import { getDomainById } from "@/lib/branches";
import { ACCENT } from "@/lib/theme";

export default function ChatPage() {
  const params = useParams();
  const domainId = params.domain as string;
  const domain = getDomainById(domainId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: domain
        ? `/api/chat?branch=${encodeURIComponent(domain.branch)}`
        : "/api/chat",
    });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!domain) {
    return (
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="ml-[280px] w-[calc(100%-280px)] h-full flex items-center justify-center">
          <div className="text-center">
            <p className="text-on-surface text-xl mb-4">Domain not found</p>
            <Link href="/" className="text-primary hover:underline">
              Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const accent = ACCENT[domain.accentColor];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 flex flex-col md:ml-[280px] w-full relative">
        <header className="flex justify-between items-center w-full px-container-padding py-stack-md bg-surface/80 backdrop-blur-md border-b border-outline-variant sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-on-surface-variant hover:text-on-surface transition-opacity w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </Link>
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border ${accent.bg20} ${accent.border30}`}
              >
                <span
                  className={`material-symbols-outlined ${accent.text}`}
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {domain.icon}
                </span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-headline-md text-headline-md text-on-surface m-0">
                  {domain.label}
                </h1>
                <span className="font-label-caps text-label-caps text-on-surface-variant/70 flex items-center gap-1 mt-0.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${accent.bar}`} />
                  Branch: {domain.branch}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/privacy/${domain.id}`}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
              title="View Privacy Boundary"
            >
              <span className="material-symbols-outlined">lock</span>
            </Link>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-container-padding hide-scrollbar flex flex-col justify-end relative">
          {messages.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-60">
              <div className="w-24 h-24 rounded-full border border-outline-variant/30 bg-surface-container-high flex items-center justify-center mb-stack-md">
                <span
                  className={`material-symbols-outlined text-4xl ${accent.text}`}
                >
                  {domain.icon}
                </span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface-variant mb-2">
                Start chatting about {domain.label.toLowerCase()}
              </h2>
              <p className="font-body-sm text-body-sm text-outline max-w-sm text-center">
                Ask questions, set preferences, or plan your next move — this
                branch remembers only what you tell it here.
              </p>
            </div>
          )}

          <div className="w-full max-w-3xl mx-auto flex flex-col gap-stack-lg pb-32 pt-10 z-10">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-2 w-full max-w-[85%] ${
                  message.role === "user" ? "self-end items-end" : "self-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-1 pl-1">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      psychology
                    </span>
                    <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider">
                      Briefed AI
                    </span>
                  </div>
                )}
                <div
                  className={
                    message.role === "user"
                      ? `${accent.solidBg} text-white font-body-main text-body-main p-4 rounded-2xl rounded-tr-sm shadow-md`
                      : "bg-surface-container-high text-on-surface font-body-main text-body-main p-4 rounded-2xl rounded-tl-sm border border-outline-variant/50 shadow-sm"
                  }
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                </div>
                {message.role === "assistant" && (
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 ${accent.bg10} border ${accent.border30} rounded-full w-fit ml-1`}
                  >
                    <span
                      className={`material-symbols-outlined text-[14px] ${accent.text}`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      bookmark
                    </span>
                    <span className={`font-label-caps text-[10px] ${accent.text}`}>
                      Saved to {domain.branch}
                    </span>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex self-start">
                <div className="bg-surface-container-high text-on-surface px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce [animation-delay:0.1s]" />
                    <div className="w-2 h-2 bg-on-surface-variant rounded-full animate-bounce [animation-delay:0.2s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/95 to-transparent pt-10 pb-stack-md px-container-padding z-50">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto w-full relative">
            <div
              className={`relative bg-surface-container-highest border border-outline-variant rounded-full flex items-center p-1.5 pr-3 shadow-lg transition-all duration-300 ${accent.focusBorder}`}
            >
              <input
                value={input}
                onChange={handleInputChange}
                disabled={isLoading}
                className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-body-main placeholder:text-outline/70 py-3 px-4 focus:outline-none disabled:opacity-50"
                placeholder={`Message ${domain.label} Assistant...`}
                type="text"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className={`w-10 h-10 rounded-full ${accent.solidBg} flex items-center justify-center text-white transition-colors shrink-0 shadow-sm disabled:opacity-40`}
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  arrow_upward
                </span>
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="font-label-caps text-[10px] text-outline">
                Briefed AI can make mistakes. Verify important{" "}
                {domain.label.toLowerCase()} info.
              </span>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}