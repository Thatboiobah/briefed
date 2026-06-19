import { streamText } from "ai";
import { createMemfork } from "@memfork/vercel-ai";
import { openai } from "@ai-sdk/openai";
import { getMemForksClient } from "@/lib/memfork";

const memfork = createMemfork({
  client: openai,
});

const VALID_BRANCHES = ["life/career", "life/health", "life/finance", "life/travel"];

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const branch = searchParams.get("branch");

  // Validate branch is locked and from the allowed list
  if (!branch || !VALID_BRANCHES.includes(branch)) {
    return new Response(JSON.stringify({ error: "Invalid branch" }), {
      status: 400,
    });
  }

  const { messages } = await req.json();

  try {
    const client = await getMemForksClient();
    
    // Ensure branch exists
    await client.branch(branch, { from: "main" });
  } catch (err) {
    // Branch likely already exists, continue
    console.log("Branch creation:", err instanceof Error ? err.message : String(err));
  }

  const result = streamText({
    model: memfork("gpt-4o-mini", { branch }),
    messages,
    system:
      "You are a helpful life coach assistant. Provide thoughtful, actionable advice relevant to the domain being discussed.",
  });

  return result.toDataStreamResponse();
}
