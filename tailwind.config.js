import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Brand palette taken from the Nova Galle price-list flyers
        forest: {
          50: "#eef5f0",
          100: "#d5e7da",
          200: "#a9cfb4",
          300: "#76b089",
          400: "#4a8f63",
          500: "#2f7349",
          600: "#225c39",
          700: "#1a4a2e",
          800: "#133b24",
          900: "#0d2c1b",
          950: "#071a10",
        },
        gold: {
          50: "#fbf7ea",
          100: "#f5ecc9",
          200: "#ecd896",
          300: "#e0c062",
          400: "#d4aa43",
          500: "#bf912f",
          600: "#a27326",
          700: "#815623",
        },
        cream: {
          DEFAULT: "#faf6ee",
          100: "#fdfbf6",
          200: "#f5eee0",
          300: "#ede2cc",
        },
        ink: "#1d2a22",
        // used by the shared toast component
        border: "#e8dfcc",
        background: "#faf6ee",
        foreground: "#1d2a22",
        destructive: { DEFAULT: "#b42318", foreground: "#fff" },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(13, 44, 27, 0.18)",
        glow: "0 0 0 1px rgba(212,170,67,.35), 0 12px 40px -10px rgba(212,170,67,.45)",
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 14s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
