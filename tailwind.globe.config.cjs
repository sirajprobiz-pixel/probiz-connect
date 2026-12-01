// Scope the supplied component's utilities to its own homepage mount.
module.exports = {
  content: ["./src/components/ui/testimonial-globe.tsx"],
  important: "#academy-globe-root",
  corePlugins: { preflight: false },
  theme: { extend: { colors: {
    background: "var(--color-background)", foreground: "var(--color-foreground)",
    border: "var(--color-border)", ring: "var(--color-ring)",
    muted: { DEFAULT: "var(--color-muted)", foreground: "var(--color-muted-foreground)" },
    card: { DEFAULT: "var(--color-card)", foreground: "var(--color-foreground)" },
    "chart-1": "#698a79", "chart-2": "#7c9cad", "chart-3": "#b99d7c", "chart-4": "#bba04c", "chart-5": "#9886a8",
  } } },
};
