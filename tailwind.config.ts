import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0E14",
        surface: "#0F1520",
        "surface-raised": "#141C29",
        border: {
          DEFAULT: "#1F2A38",
          strong: "#2A3849",
        },
        ink: {
          DEFAULT: "#E7ECF3",
          muted: "#8B96A5",
          faint: "#5B6675",
        },
        signal: {
          DEFAULT: "#4FD1C5",
          dim: "#2C7A72",
          soft: "#B7EEE7",
        },
        amber: {
          DEFAULT: "#E8A33D",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        "pulse-line": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        "node-blink": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "pulse-line": "pulse-line 6s linear infinite",
        "node-blink": "node-blink 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
