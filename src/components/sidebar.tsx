"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DOMAINS, MAIN_BRANCH, addBranch } from "@/lib/branches";
import { ACCENT } from "@/lib/theme";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const isActive = (href: string) => pathname === href;

  const handleNewBranch = async () => {
    const name = window.prompt(
      "Name your new branch (e.g. custom/side-project):"
    );
    if (!name) return;

    try {
      const res = await fetch("/api/branch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, from: MAIN_BRANCH }),
      });
      if (!res.ok) throw new Error("Failed to create branch");
      addBranch(name);
      router.push(`/main`);
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Could not create that branch"
      );
    }
  };

  return (
    <nav className="hidden md:flex flex-col h-full p-container-padding bg-surface-container-low border-r border-outline-variant fixed h-screen w-[280px] left-0 top-0 z-50">
      <div className="flex items-center gap-2 mb-stack-lg">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            bolt
          </span>
        </div>
        <div>
          <div className="font-headline-md text-headline-md font-bold text-on-surface">
            Briefed
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            AI Chief of Staff
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-1 overflow-y-auto">
        <Link
          href="/"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg font-body-main text-body-main transition-colors duration-200 ${
            isActive("/")
              ? "text-primary font-bold border-r-2 border-primary bg-primary/10"
              : "text-on-surface-variant font-medium hover:bg-surface-container-high"
          }`}
        >
          <span className="material-symbols-outlined">dynamic_feed</span>
          <span>Dashboard</span>
        </Link>

        <Link
          href="/main"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg font-body-main text-body-main transition-colors duration-200 ${
            isActive("/main")
              ? "text-primary font-bold border-r-2 border-primary bg-primary/10"
              : "text-on-surface-variant font-medium hover:bg-surface-container-high"
          }`}
        >
          <span className="material-symbols-outlined">language</span>
          <span>life/main</span>
        </Link>

        <div className="mt-stack-md mb-1 px-3 font-label-caps text-label-caps text-on-surface-variant/60">
          DOMAINS
        </div>

        {DOMAINS.map((d) => {
          const href = `/chat/${d.id}`;
          const active = pathname.startsWith(href);
          const accent = ACCENT[d.accentColor];
          return (
            <Link
              key={d.id}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg font-body-main text-body-main transition-colors duration-200 ${
                active
                  ? `${accent.text} font-bold border-r-2 ${accent.border} ${accent.bg10}`
                  : "text-on-surface-variant font-medium hover:bg-surface-container-high"
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                {d.icon}
              </span>
              <span>{d.label}</span>
            </Link>
          );
        })}
      </div>

      <button
        onClick={handleNewBranch}
        className="mt-stack-md mb-stack-md w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-full font-label-caps text-label-caps hover:bg-primary-container transition-colors duration-200"
      >
        <span>+ New Branch</span>
      </button>

      <div className="mt-stack-md flex items-center gap-3 px-3 border-t border-outline-variant pt-stack-md">
        <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-xs shrink-0">
          O
        </div>
        <span className="font-body-sm text-body-sm text-on-surface">
          Obaloluwa
        </span>
      </div>
    </nav>
  );
}