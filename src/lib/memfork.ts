import { MemForksClient } from "@memfork/core";

let client: MemForksClient | null = null;

export async function getMemForksClient(): Promise<MemForksClient> {
  if (!client) {
    client = new MemForksClient();
    await client.init();
  }
  return client;
}

export async function recallFacts(
  query: string,
  branch: string
): Promise<Array<{ fact: string; relevance: number }>> {
  const client = await getMemForksClient();
  try {
    const recalled = await client.recall(query, { branch });
    return recalled || [];
  } catch (err) {
    console.error("[memfork] Error recalling facts:", err);
    return [];
  }
}

export function formatRecalledContext(
  branch: string,
  recalled: Array<{ fact: string; relevance: number }>
): string {
  if (!recalled || recalled.length === 0) {
    return "";
  }

  const facts = recalled
    .map((r) => `- ${r.fact} (relevance: ${Math.round(r.relevance * 100)}%)`)
    .join("\n");

  return `**Previously Recalled Facts from ${branch}:**\n${facts}`;
}
