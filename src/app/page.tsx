"use client";

import Link from "next/link";

const domains = [
  {
    id: "career",
    name: "Career",
    description: "Goals, skills, and professional growth",
    color: "from-blue-500 to-blue-600",
    icon: "💼",
  },
  {
    id: "health",
    name: "Health",
    description: "Fitness, nutrition, and wellness",
    color: "from-green-500 to-green-600",
    icon: "💪",
  },
  {
    id: "finance",
    name: "Finance",
    description: "Budgeting, investing, and savings",
    color: "from-amber-500 to-amber-600",
    icon: "💰",
  },
  {
    id: "travel",
    name: "Travel",
    description: "Adventures, destinations, and experiences",
    color: "from-purple-500 to-purple-600",
    icon: "✈️",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Life Domains</h1>
          <p className="text-slate-300">
            Choose a domain to explore and chat about your goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain) => (
            <Link key={domain.id} href={`/chat/${domain.id}`}>
              <div className="h-full bg-slate-800 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-slate-600 overflow-hidden">
                <div
                  className={`h-24 bg-gradient-to-r ${domain.color} flex items-center justify-center`}
                >
                  <span className="text-5xl">{domain.icon}</span>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-white mb-2">
                    {domain.name}
                  </h2>
                  <p className="text-slate-400 text-sm">{domain.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
