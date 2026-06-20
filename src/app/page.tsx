// src/app/page.tsx
import Link from "next/link";
import Sidebar from "@/components/sidebar";
import DomainCard from "@/components/domain-card";
import { DOMAINS } from "@/lib/branches";

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="ml-[280px] w-[calc(100%-280px)] h-full overflow-y-auto bg-[#0B0E14] relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary opacity-5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-container-padding py-16 flex flex-col items-center justify-center min-h-full">
          <h1 className="font-greeting-xl text-greeting-xl text-on-surface mb-12 text-center tracking-tight">
            Let&apos;s get briefed,{" "}
            <span className="text-primary opacity-90">Obaloluwa</span>
          </h1>

          <div className="w-full max-w-2xl mb-16 relative">
            <div className="search-focus-glow bg-surface-container-high border border-outline-variant rounded-full h-14 flex items-center px-4 transition-all duration-300">
              <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">add</span>
              </button>
              <input
                className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50 font-body-main text-body-main px-4 outline-none"
                placeholder="Ask your Chief of Staff, command actions, or search memory..."
                type="text"
              />
              <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">mic</span>
              </button>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {DOMAINS.map((d) => (
              <DomainCard key={d.id} domain={d} />
            ))}
          </div>

          <Link
            href="/main"
            className="w-full bg-surface-container border border-outline-variant rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center hover:border-outline transition-colors duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "32px" }}
              >
                memory
              </span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Shared Memory
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary font-label-caps text-[10px] uppercase tracking-wider">
                  life/main
                </span>
              </div>
              <p className="font-body-main text-body-main text-on-surface-variant">
                What all your branches agree on.
              </p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant ml-4">
              chevron_right
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}