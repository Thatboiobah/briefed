import { NextResponse } from "next/server";
import { getMemForksClient } from "@/lib/memfork";
import { MAIN_BRANCH } from "@/lib/branches";

interface MergeRequest {
  branch: string;
  facts: string[];
}

export async function POST(req: Request) {
  const { branch, facts } = (await req.json()) as MergeRequest;

  if (!branch || !Array.isArray(facts) || facts.length === 0) {
    return NextResponse.json(
      { error: "branch and a non-empty facts array are required" },
      { status: 400 }
    );
  }

  const client = await getMemForksClient();

  await client.commit(MAIN_BRANCH, {
    facts,
    message: `Promoted ${facts.length} fact(s) from ${branch}`,
  });

  return NextResponse.json({
    success: true,
    branch,
    mergedInto: MAIN_BRANCH,
    facts,
  });
}