import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#eef2ff",
          100: "#dde5f8",
          600: "#1e3a6e",
          700: "#162d58",
          800: "#0f2044",
          900: "#0a1730",
        },
        gold: {
          400: "#f4c542",
          500: "#e8b420",
          600: "#c99a10",
        },
      },
      fontFamily: {
        sans: ["Heebo", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
