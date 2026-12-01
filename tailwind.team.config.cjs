module.exports = {
  content: ["./src/components/ui/team-lanyard-rail.tsx"],
  important: ".probiz-team",
  corePlugins: { preflight: false },
  theme: { extend: { colors: {
    background: "var(--color-background)", foreground: "var(--color-foreground)",
    border: "var(--color-border)", ring: "var(--color-ring)",
    muted: { DEFAULT: "var(--color-muted)", foreground: "var(--color-muted-foreground)" },
    card: { DEFAULT: "var(--color-card)", foreground: "var(--color-foreground)" },
    "chart-1": "#2499ed", "chart-2": "#32b450", "chart-3": "#f69508", "chart-4": "#e82b31", "chart-5": "#2499ed",
  } } },
};
