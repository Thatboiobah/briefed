export type DomainId = "career" | "health" | "finance" | "travel";

export interface Domain {
  id: DomainId;
  label: string;
  icon: string; // Material Symbols icon name
  branch: string; // MemForks branch name
  accentColor: "primary" | "secondary" | "tertiary" | "error";
  description: string;
}

export const MAIN_BRANCH = "life/main";

export const DOMAINS: Domain[] = [
  {
    id: "career",
    label: "Career",
    icon: "work",
    branch: "life/career",
    accentColor: "primary",
    description: "Q3 Review prep & OKR tracking.",
  },
  {
    id: "health",
    label: "Health",
    icon: "monitor_heart",
    branch: "life/health",
    accentColor: "secondary",
    description: "Sleep metrics & workout plan.",
  },
  {
    id: "finance",
    label: "Finance",
    icon: "account_balance",
    branch: "life/finance",
    accentColor: "tertiary",
    description: "Tax optimization strategies.",
  },
  {
    id: "travel",
    label: "Travel",
    icon: "flight_takeoff",
    branch: "life/travel",
    accentColor: "error",
    description: "Tokyo itinerary drafting.",
  },
];

export function getDomainById(id: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}

export function getDomainByBranch(branch: string): Domain | undefined {
  return DOMAINS.find((d) => d.branch === branch);
}

// ---- Generic custom-branch list (client-side only) ----
// Lets the "+ New Branch" button remember any extra branches the user
// creates beyond the four fixed domains.

const STORAGE_KEY = "briefed:custom-branches";

export function loadBranches(): string[] {
  if (typeof window === "undefined") return [MAIN_BRANCH];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as string[]) : [MAIN_BRANCH];
    return list.includes(MAIN_BRANCH) ? list : [MAIN_BRANCH, ...list];
  } catch {
    return [MAIN_BRANCH];
  }
}

export function saveBranches(branches: string[]): void {
  if (typeof window === "undefined") return;
  const unique = Array.from(new Set([MAIN_BRANCH, ...branches]));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
}

export function addBranch(name: string): string[] {
  const next = Array.from(new Set([...loadBranches(), name]));
  saveBranches(next);
  return next;
}