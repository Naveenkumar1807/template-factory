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
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        obsidian: "var(--bg-canvas)",
        onyx: "var(--bg-surface)",
        atelier: "var(--bg-card)",
        ivory: "var(--text-primary)",
        ash: "var(--text-muted)",
        hairline: "var(--border-color)",
        brass: "var(--accent-primary)",
        garnet: "var(--accent-secondary)",
      },
    },
  },
  plugins: [],
};

export default config;
