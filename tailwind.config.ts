import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        sand: {
          50: "#FAF7F2",
          100: "#F2EBDF",
          200: "#E5D8C2",
          300: "#D2BE9C",
          400: "#B89B70",
          500: "#9C7E52",
        },
        sea: {
          50: "#EEF6F8",
          100: "#D6E8ED",
          400: "#5A93A4",
          600: "#2C6478",
          700: "#1E4A5A",
          900: "#0E2B36",
        },
        sun: {
          400: "#E8A95C",
          500: "#D88A30",
        },
      },
    },
  },
  plugins: [],
};

export default config;
