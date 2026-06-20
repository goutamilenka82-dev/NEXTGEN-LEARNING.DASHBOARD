import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#06070a",
          surface: "#0d0f14",
          raised: "#13151c",
          border: "#1f222c",
        },
        comet: {
          cyan: "#5eead4",
          violet: "#a78bfa",
          amber: "#fbbf24",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "mesh-violet":
          "radial-gradient(at 20% 20%, rgba(167,139,250,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(94,234,212,0.14) 0px, transparent 50%)",
        "grain": "url('/grain.svg')",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(167,139,250,0.25), 0 8px 30px -8px rgba(94,234,212,0.25)",
      },
      borderRadius: {
        bento: "1.25rem",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "pulse-soft": "pulseSoft 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
