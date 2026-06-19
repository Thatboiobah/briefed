"use client";

import { useParams, useRouter } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import { useEffect, useRef } from "react";
import Link from "next/link";

const domainNames: Record<string, string> = {
  career: "Career",
  health: "Health",
  finance: "Finance",
  travel: "Travel",
};

const domainIcons: Record<string, string> = {
  career: "💼",
  health: "💪",
  finance: "💰",
  travel: "✈️",
};

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const domain = params.domain as string;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const domainName = domainNames[domain] || domain;
  const domainIcon = domainIcons[domain] || "💬";
  const branchName = `life/${domain}`;

  // Initialize chat with the branch name (locked to this domain)
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: `/api/chat?branch=${encodeURIComponent(branchName)}`,
    });

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!domain || !domainNames[domain]) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Domain not found</p>
          <Link href="/" className="text-blue-400 hover:text-blue-300">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-6 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-slate-400 hover:text-slate-300 transition-colors"
            >
              ←
            </Link>
            <span className="text-3xl">{domainIcon}</span>
            <h1 className="text-2xl font-bold text-white">{domainName}</h1>
          </div>
          <span className="text-xs text-slate-500">Branch: {branchName}</span>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-5xl mb-4">{domainIcon}</div>
              <h2 className="text-xl font-semibold text-white mb-2">
                Start chatting about {domainName.toLowerCase()}
              </h2>
              <p className="text-slate-400 max-w-md">
                Ask questions, set goals, or discuss ideas related to your{" "}
                {domainName.toLowerCase()} journey.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-lg px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-slate-700 text-slate-100 rounded-bl-none"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">
                  {message.content}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-700 text-slate-100 px-4 py-3 rounded-lg rounded-bl-none">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-slate-800 border-t border-slate-700 px-6 py-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder={`Ask about ${domainName.toLowerCase()}...`}
              disabled={isLoading}
              className="flex-1 bg-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3 border border-slate-600 focus:border-blue-500 focus:outline-none disabled:opacity-50 transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
