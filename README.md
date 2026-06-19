# Briefed

**Every version of your life, briefed.**

Briefed is a personal AI chief of staff that gives each area of your life — career, health, finance, and travel — its own private memory branch. Each branch learns and remembers only what matters to that domain. When a preference proves durable and safe to share, you explicitly promote it into your shared baseline memory, and every branch instantly benefits from it.

Built on [MemForks](https://memforks.dev) — git-style branching memory for AI agents — Briefed demonstrates real branch divergence and live merging inside a usable product, not just a backend demo.

---

## The problem

A single AI assistant with one memory either:
- Knows too little (forgets context between domains), or
- Knows too much (your travel agent suddenly knows your therapy notes)

Briefed solves this by giving every life domain its own memory branch, with a deliberate, user-controlled process for sharing only what should be shared.

---

## How it works

1. **`life/main`** holds safe, global preferences — things true across your whole life, like "I prefer concise summaries" or "I do deep work in the mornings."
2. **Domain branches** (`life/career`, `life/health`, `life/finance`, `life/travel`) fork from `life/main` and diverge as you chat with each one. The travel branch learns your passport constraints and airline preferences; the health branch learns your workout routine — neither leaks into the other.
3. **Promotion** lets you selectively merge specific facts from a domain branch into `life/main`. Once merged, *every* branch can recall that fact — visibly changing what they know.

This satisfies the core MemForks requirement: two branches can answer the same question differently, and a merge visibly changes what a branch knows afterward.

---

## Screens

- **Life Dashboard** — cards for each domain branch (Career, Health, Finance, Travel)
- **Domain Assistant** — a chat scoped to a single branch, e.g. `/chat/travel`
- **Privacy Boundary** — shows what a branch knows that `life/main` doesn't
- **Promote Preference** — lets the user select facts from a domain branch and merge them into `life/main`

---

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS
- [MemForks](https://memforks.dev) (`@memfork/core`, `@memfork/vercel-ai`) — branching memory, semantic recall, merge
- [Vercel AI SDK](https://sdk.vercel.ai) (`ai`, `@ai-sdk/react`) — chat streaming
- [Google Gemini](https://ai.google.dev) (`@ai-sdk/google`) — model provider
- MemWal (Walrus storage) + Sui — underlying memory storage, sponsored gas

---

## Getting started

### Prerequisites
- Node.js 22.13.0 or newer
- A [Google AI Studio](https://aistudio.google.com) API key (free tier)

### Setup

```bash
git clone https://github.com/YOUR-USERNAME/briefed.git
cd briefed
npm install
```

Provision your MemForks memory tree:

```bash
npm install -g @memfork/cli
memfork init --quick
memfork doctor --env
```

Create a `.env.local` file in the project root and paste in:
- The output from `memfork doctor --env`
- `GOOGLE_GENERATIVE_AI_API_KEY=your-key-here`

Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Demo

A 60-second walkthrough showing:
1. The Travel and Health branches answering "what do you know about me?" differently
2. Promoting a durable preference from a domain branch into `life/main`
3. `life/main` answering the same question with new, merged knowledge

[Loom link here]

---

## MemForks requirement

Domain-specific and sensitive memories (passport details, workout routines, financial specifics) stay strictly branch-scoped. Only explicitly promoted, durable, cross-cutting preferences ever merge into `life/main`. Nothing crosses a branch boundary without the user's deliberate action.

---

## Project structure

```
src/
  app/
    page.tsx                  # Life Dashboard
    chat/[domain]/page.tsx    # Domain Assistant (branch-scoped chat)
    api/
      chat/route.ts           # Branch-scoped chat endpoint (MemForks + Gemini)
      merge/route.ts          # Promotion / merge endpoint
  lib/
    memfork.ts                # Recall + formatting helpers
```

---

## License

MIT
