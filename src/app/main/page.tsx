// src/app/main/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useChat } from "@ai-sdk/react";
import Sidebar from "@/components/sidebar";
import { MAIN_BRANCH } from "@/lib/branches";

interface SharedFact {
  text: string;
}

export default function MainBranchPage() {
  const [facts, setFacts] = useState<SharedFact[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFacts = () => {
    setLoading(true);
    fetch(`/api/diff?branch=${encodeURIComponent(MAIN_BRANCH)}`)
      .then((res) => res.json())
      .then((data) => setFacts(data.main ?? []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: `/api/chat?branch=${encodeURIComponent(MAIN_BRANCH)}`,
      onFinish: loadFacts,
    });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 flex flex-col md:ml-[280px] h-full relative bg-surface-container-lowest">
        <header className="bg-surface/80 backdrop-blur-md border-b border-outline-variant sticky top-0 z-30 flex items-center w-full px-container-padding py-stack-md">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary mr-3">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              public
            </span>
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md text-on-surface">
              life/main
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {facts.length} shared fact{facts.length === 1 ? "" : "s"}
            </p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-container-padding pb-[180px]">
          <div className="max-w-3xl mx-auto w-full flex flex-col gap-stack-md">
            {loading && (
              <p className="text-on-surface-variant">Loading shared memory…</p>
            )}
            {!loading && facts.length === 0 && (
              <p className="text-on-surface-variant">
                Nothing promoted yet. Visit a domain&apos;s Privacy Boundary
                screen to promote facts here.
              </p>
            )}
            {facts.map((f) => (
              <div
                key={f.text}
                className="bg-surface-container p-6 rounded-xl border border-outline-variant"
              >
                <p className="font-headline-md text-headline-md text-on-surface">
                  {f.text}
                </p>
              </div>
            ))}

            {messages.length > 0 && (
              <div className="mt-stack-lg pt-stack-lg border-t border-outline-variant flex flex-col gap-stack-md">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[85%] p-4 rounded-2xl ${
                      m.role === "user"
                        ? "self-end bg-primary text-on-primary rounded-tr-sm"
                        : "self-start bg-surface-container-high text-on-surface rounded-tl-sm border border-outline-variant/50"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {m.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-container-padding bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest to-transparent z-20">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative">
            <input
              value={input}
              onChange={handleInputChange}
              disabled={isLoading}
              className="w-full bg-surface-container-low border border-outline-variant rounded-full py-4 pl-6 pr-14 text-body-main font-body-main text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-lg transition-all disabled:opacity-50"
              placeholder="Ask what life/main knows about you..."
              type="text"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors disabled:opacity-40"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                arrow_upward
              </span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}