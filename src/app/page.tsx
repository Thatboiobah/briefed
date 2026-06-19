"use client";

import Link from "next/link";
import { useState } from "react";

const domains = [
  { id: "career", name: "Career", icon: "💼" },
  { id: "health", name: "Health", icon: "💪" },
  { id: "finance", name: "Finance", icon: "💰" },
  { id: "travel", name: "Travel", icon: "✈️" },
];

export default function Dashboard() {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

  if (selectedDomain) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-4">
        <h1 className="text-6xl font-bold text-white mb-16">BRIEFED</h1>
        
        <div className="w-full max-w-2xl">
          <div className="grid grid-cols-2 gap-4 mb-8">
            {domains.map((domain) => (
              <Link key={domain.id} href={`/chat/${domain.id}`}>
                <button className="w-full px-6 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors flex items-center gap-3">
                  <span className="text-2xl">{domain.icon}</span>
                  {domain.name}
                </button>
              </Link>
            ))}
          </div>
          
          <button
            onClick={() => setSelectedDomain(null)}
            className="w-full py-2 text-slate-400 hover:text-slate-300 transition-colors"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-4">
      <h1 className="text-6xl font-bold text-white mb-16">BRIEFED</h1>
      
      <button
        onClick={() => setSelectedDomain("menu")}
        className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-medium transition-all hover:shadow-lg text-lg"
      >
        Get Started
      </button>

      <div className="mt-16 w-full max-w-2xl">
        <div className="grid grid-cols-2 gap-4">
          {domains.map((domain) => (
            <Link key={domain.id} href={`/chat/${domain.id}`}>
              <button className="w-full px-6 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors flex items-center gap-3">
                <span className="text-2xl">{domain.icon}</span>
                {domain.name}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
