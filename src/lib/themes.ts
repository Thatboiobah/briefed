export const themes = {
  light: {
    bg: "bg-white",
    text: "text-slate-900",
    border: "border-slate-200",
  },
  dark: {
    bg: "bg-slate-900",
    text: "text-white",
    border: "border-slate-700",
  },
} as const;

export type Theme = keyof typeof themes;
