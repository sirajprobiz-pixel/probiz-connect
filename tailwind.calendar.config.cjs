// Isolated utilities preserve the supplied component without changing other pages.
module.exports = {
  content: ["./src/components/ui/tear-off-calendar.tsx"],
  important: ".demo-calendar-scope",
  corePlugins: { preflight: false },
  theme: { extend: { colors: {
    background: "#ffffff", foreground: "#142d4b", border: "#dce5ef", ring: "#2563c9",
    muted: { DEFAULT: "#eaf0f7", foreground: "#6a7a90" },
    card: { DEFAULT: "#ffffff", foreground: "#142d4b" },
  } } },
};
