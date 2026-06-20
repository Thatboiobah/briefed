export type AccentColor = "primary" | "secondary" | "tertiary" | "error";

interface AccentClasses {
  text: string;
  bg10: string;
  bg20: string;
  border: string;
  border30: string;
  focusBorder: string;
  bar: string;
  solidBg: string;
  solidBgHover: string;
  solidText: string;
  glow: string;
}

export const ACCENT: Record<AccentColor, AccentClasses> = {
  primary: {
    text: "text-primary",
    bg10: "bg-primary/10",
    bg20: "bg-primary/20",
    border: "border-primary",
    border30: "border-primary/30",
    focusBorder: "focus-within:border-primary/30",
    bar: "bg-primary",
    solidBg: "bg-primary",
    solidBgHover: "hover:bg-primary-container",
    solidText: "text-on-primary",
    glow: "card-glow-primary",
  },
  secondary: {
    text: "text-secondary",
    bg10: "bg-secondary/10",
    bg20: "bg-secondary/20",
    border: "border-secondary",
    border30: "border-secondary/30",
    focusBorder: "focus-within:border-secondary/30",
    bar: "bg-secondary",
    solidBg: "bg-secondary",
    solidBgHover: "hover:bg-secondary-container",
    solidText: "text-on-secondary",
    glow: "card-glow-secondary",
  },
  tertiary: {
    text: "text-tertiary",
    bg10: "bg-tertiary/10",
    bg20: "bg-tertiary/20",
    border: "border-tertiary",
    border30: "border-tertiary/30",
    focusBorder: "focus-within:border-tertiary/30",
    bar: "bg-tertiary",
    solidBg: "bg-tertiary",
    solidBgHover: "hover:bg-tertiary-container",
    solidText: "text-on-tertiary",
    glow: "card-glow-tertiary",
  },
  error: {
    text: "text-error",
    bg10: "bg-error/10",
    bg20: "bg-error/20",
    border: "border-error",
    border30: "border-error/30",
    focusBorder: "focus-within:border-error/30",
    bar: "bg-error",
    solidBg: "bg-error",
    solidBgHover: "hover:bg-error-container",
    solidText: "text-on-error",
    glow: "card-glow-error",
  },
};

export const getDomainAccentColor = (
  domainSlug: string
): AccentColor => {
  const colorMap: Record<string, AccentColor> = {
    career: "primary",
    health: "secondary",
    finance: "tertiary",
    travel: "error",
  };
  return colorMap[domainSlug] || "primary";
};