import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05080D",
        panel: "#0B111A",
        surface2: "#101824",
        gold: "#E8B65A",
        cream: "#F4EBDD",
        maroon: "#641F32",
        muted: "#99A5B5",
      },
      fontFamily: {
        sans: ["Manrope", "Arial", "sans-serif"],
        mono: ["DM Mono", "monospace"],
        serif: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
