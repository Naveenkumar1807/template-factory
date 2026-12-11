import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./site.config.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#0C0A09",
        charcoal: "#14110F",
        cream: "#F5EFE6",
        ash: "#A89F95",
        ember: "#E85D2A",
        gold: "#C9A227",
      },
    },
  },
  plugins: [],
};

export default config;
