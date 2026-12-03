module.exports = {
  content: ["./src/components/ui/animated-bento-features.tsx"],
  important: ".capabilities-bento",
  corePlugins: { preflight: false },
  theme: { extend: { colors: {
    background: "#ffffff", foreground: "#142d4b", border: "#d9e4f3",
    card: { DEFAULT:"#ffffff", foreground:"#142d4b" },
    muted: { DEFAULT:"#edf3fb", foreground:"#536983" },
  } } },
};
