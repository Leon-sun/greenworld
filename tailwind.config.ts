import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/calculators/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        chalk: {
          background: "#f4f8f3",
          dark: "#102b26",
          paper: "#ffffff",
          muted: "#60766f",
          yellow: "#dfff72",
          blue: "#72dceb",
          red: "#ff927f",
          green: "#48cd91"
        }
      },
      fontFamily: {
        hand: ["Inter", "Avenir Next", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        sketch: "0 22px 60px rgba(18, 70, 57, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
