import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FFF8F0",
          warm: "#FFEFD9",
        },
        brand: {
          orange: "#E85D2C",
          "orange-soft": "#F4854A",
          "yellow-soft": "#FFD89C",
          "brown-dark": "#2A1810",
          "brown-mid": "#6B4E3D",
          "brown-soft": "#9B7B6A",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        warm: "0 4px 24px -4px rgba(232, 93, 44, 0.18)",
        "warm-lg": "0 12px 40px -8px rgba(232, 93, 44, 0.25)",
        soft: "0 2px 12px -2px rgba(42, 24, 16, 0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "gentle-bob": "gentleBob 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gentleBob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
