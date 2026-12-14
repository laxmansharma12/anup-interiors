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
          DEFAULT: "#132035",
          dark: "#0C1524",
          light: "#1E3150",
        },
        gold: {
          DEFAULT: "#9E7835",
          light: "#C49D52",
          pale: "#E9DFCC",
        },
        ivory: {
          DEFAULT: "#F5F3EE",
          warm: "#FAF8F4",
          card: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
