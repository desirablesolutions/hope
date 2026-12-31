/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme")
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,cljs,md,mdx,svelte,ts,tsx,vue,mjs}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        hope: {
          canvas: "#171B18",
          deep: "#111512",
          surface: "#1F2421",
          sand: "#F2EFE8",
          gold: "#D4A574",
          terracotta: "#8C3F23",
          forest: "#2E4032",
        },
      },
      fontFamily: {
        sans: ["Inter", "Roboto", ...defaultTheme.fontFamily.sans],
        serif: ["Libre Baskerville", ...defaultTheme.fontFamily.serif],
        mono: ["JetBrains Mono", ...defaultTheme.fontFamily.mono],
      },
      backdropBlur: {
        glass: "22px",
        "glass-strong": "28px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
