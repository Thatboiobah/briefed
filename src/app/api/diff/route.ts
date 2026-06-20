import { NextResponse } from "next/server";
import { recallFacts } from "@/lib/memfork";
import { MAIN_BRANCH } from "@/lib/branches";

// Generic sweep queries used to surface whatever a branch knows,
// regardless of topic. This stands in for "list everything in this branch",
// which MemForks doesn't expose directly — recall is always query-scoped.
const SWEEP_QUERIES = [
  "preferences",
  "important facts about the user",
  "decisions and constraints",
  "personal details",
];

interface DiffFact {
  text: string;
}

async function sweepBranch(branch: string): Promise<DiffFact[]> {
  const seen = new Set<string>();
  const results: DiffFact[] = [];

  for (const query of SWEEP_QUERIES) {
    const facts = await recallFacts(query, branch, 5).catch(() => []);
    for (const f of facts) {
      const key = f.text.trim().toLowerCase();
      if (key && !seen.has(key)) {
        seen.add(key);
        results.push({ text: f.text.trim() });
      }
    }
  }

  return results;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const branch = searchParams.get("branch");

  if (!branch) {
    return NextResponse.json(
      { error: "branch query parameter is required" },
      { status: 400 }
    );
  }

  const [branchFacts, mainFacts] = await Promise.all([
    sweepBranch(branch),
    sweepBranch(MAIN_BRANCH),
  ]);

  const mainTexts = new Set(
    mainFacts.map((f) => f.text.trim().toLowerCase())
  );
  const branchOnly = branchFacts.filter(
    (f) => !mainTexts.has(f.text.trim().toLowerCase())
  );

  return NextResponse.json({ branch, branchOnly, main: mainFacts });
}