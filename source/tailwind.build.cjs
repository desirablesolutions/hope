/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/**/*.cljs", "./dist/**/*.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        hope: {
          canvas: "#161A17",
          deep: "#101411",
          surface: "#1E2320",
          sand: "#F3EFE7",
          gold: "#E0B684",
          blush: "#F2C4CF",
          mint: "#A8E0CC",
          terracotta: "#8C3F23",
          forest: "#2E4032",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Libre Baskerville", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backdropBlur: {
        glass: "12px",
        "glass-nav": "16px",
      },
    },
  },
  plugins: [],
};
