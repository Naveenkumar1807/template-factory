import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./site.config.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        gallery: {
          bg: "var(--color-bg)",
          surface: "var(--color-surface)",
          elevated: "var(--color-elevated)",
          text: "var(--color-text)",
          muted: "var(--color-muted)",
          border: "var(--color-border)",
          indigo: "var(--color-primary)",
          "indigo-soft": "var(--color-primary-soft)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
