import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // controlled-document / certificate-of-analysis palette
        paper: "#F3EFE4",
        paper2: "#EAE4D4",
        ink: "#16150F",
        ink2: "#3A372C",
        faint: "#6B6655",
        rule: "#CBC3AE",
        seal: "#2C5F4F", // QC approval green (harmonizes with photo frame)
        sealDeep: "#1E463A",
        stamp: "#9E3328", // oxidized "approved" red, used only for the stamp
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        label: "0.22em",
      },
      keyframes: {
        stampIn: {
          "0%": { opacity: "0", transform: "rotate(-18deg) scale(2.4)" },
          "60%": { opacity: "1", transform: "rotate(-13deg) scale(0.92)" },
          "100%": { opacity: "1", transform: "rotate(-13deg) scale(1)" },
        },
        drawRule: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        stampIn: "stampIn 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.5s both",
        drawRule: "drawRule 0.9s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
