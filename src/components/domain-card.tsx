import Link from "next/link";
import { ACCENT } from "@/lib/theme";
import type { Domain } from "@/lib/branches";

interface DomainCardProps {
  domain: Domain;
}

export default function DomainCard({ domain }: DomainCardProps) {
  const accent = ACCENT[domain.accentColor];

  return (
    <Link
      href={`/chat/${domain.id}`}
      className={`bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 ${accent.glow} transition-all duration-300 cursor-pointer group relative overflow-hidden hover:-translate-y-0.5`}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 ${accent.bar} opacity-50`}
      />
      <div className="flex justify-between items-start">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform ${accent.bg10} ${accent.text}`}
        >
          <span className="material-symbols-outlined">{domain.icon}</span>
        </div>
      </div>
      <div>
        <h3 className="font-headline-md text-headline-md text-on-surface mb-1">
          {domain.label}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {domain.description}
        </p>
      </div>
    </Link>
  );
}