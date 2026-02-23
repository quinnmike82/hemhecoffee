import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#faf8f4",
          100: "#f3ede4",
          200: "#e7dbc7"
        },
        moss: {
          500: "#6f7d53",
          600: "#5d6a45"
        },
        clay: {
          500: "#b77752"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(45, 32, 20, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
