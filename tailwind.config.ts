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
        forest: {
          50: "#f2f7f4",
          100: "#e0ede4",
          200: "#c2dad0",
          300: "#9dbfb0",
          400: "#759f8c",
          500: "#54826d",
          600: "#3f6754",
          700: "#345345",
          800: "#2a4237",
          900: "#23372f",
          950: "#111d18",
        },
        gold: {
          50: "#fdfbea",
          100: "#fbf5c8",
          200: "#f7e893",
          300: "#f1d556",
          400: "#ecc128",
          500: "#e1a912",
          600: "#c3850c",
          700: "#9c600f",
          800: "#804b14",
          900: "#6d3e16",
          950: "#3e2008",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-forest": "linear-gradient(to bottom, #111d18, #23372f)",
        "gradient-gold": "linear-gradient(to right, #c3850c, #f1d556, #c3850c)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "slide-up": "slideUp 1s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
