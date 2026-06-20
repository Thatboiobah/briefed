export type DomainId = "career" | "health" | "finance" | "travel";

export interface Domain {
  id: DomainId;
  label: string;
  icon: string; // Material Symbols icon name
  branch: string; // MemForks branch name
  accentColor: "primary" | "secondary" | "tertiary" | "error";
  description: string;
}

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

export const MAIN_BRANCH = "life/main";

export function getDomainById(id: string): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}

export function getDomainByBranch(branch: string): Domain | undefined {
  return DOMAINS.find((d) => d.branch === branch);
}