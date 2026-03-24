import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0A0A0A",
        "dark-card": "#111111",
        "dark-border": "#1A1A1A",
        accent: "#F97316",
        "accent-hover": "#EA580C",
        "accent-glow": "rgba(249, 115, 22, 0.15)",
        muted: "#A3A3A3",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.85) 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
