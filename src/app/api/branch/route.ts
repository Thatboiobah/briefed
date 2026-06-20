import { NextResponse } from "next/server";
import { getMemForksClient } from "@/lib/memfork";
import { MAIN_BRANCH } from "@/lib/branches";

interface BranchRequest {
  name: string;
  from?: string;
}

export async function POST(req: Request) {
  const { name, from } = (await req.json()) as BranchRequest;

  if (!name || typeof name !== "string") {
    return NextResponse.json(
      { error: "A branch name is required" },
      { status: 400 }
    );
  }

  const client = await getMemForksClient();
  await client.branch(name, { from: from ?? MAIN_BRANCH });

  return NextResponse.json({
    success: true,
    branch: name,
    from: from ?? MAIN_BRANCH,
  });
}