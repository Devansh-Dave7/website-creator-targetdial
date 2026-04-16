import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#f4efe6",
          light: "#faf6ec",
          dark: "#ebe4d5"
        },
        ink: {
          DEFAULT: "#1c1a15",
          muted: "#5a544a",
          soft: "#8a8376",
          hair: "#2a2620"
        },
        sienna: "#a33d1a",
        forest: "#2f4a38",
        ochre: "#b8914a"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      fontVariationSettings: {
        fraunces: '"opsz" 144, "SOFT" 30, "WONK" 0'
      },
      letterSpacing: {
        "caps-wide": "0.18em",
        "caps": "0.1em"
      }
    }
  },
  plugins: []
};

export default config;
