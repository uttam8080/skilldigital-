/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080B14",
        midnight: "#0C1120",
        surface: "#11172A",
        elevated: "#161E36",
        accent: {
          purple: "#8B5CF6",
          blue: "#3B82F6",
          cyan: "#22D3EE",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-gravitas)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(139, 92, 246, 0.35)",
        "glow-blue": "0 0 40px -10px rgba(59, 130, 246, 0.35)",
        "glow-cyan": "0 0 30px -8px rgba(34, 211, 238, 0.3)",
      },
      backgroundImage: {
        "radial-hero":
          "radial-gradient(ellipse 80% 50% at 50% -15%, rgba(139, 92, 246, 0.25), rgba(59, 130, 246, 0.12) 45%, transparent 75%)",
        "grid-pattern":
          "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
