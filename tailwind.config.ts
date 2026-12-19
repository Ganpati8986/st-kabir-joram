import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0B4DA2", dark: "#083A7D", deep: "#0B2A5B" },
        accent: "#F4B400",
        danger: "#C62828",
        tile: { red: "#D32F2F", blue: "#0D47A1", green: "#27AE60", purple: "#8E44AD", teal: "#16A085", orange: "#E67E22", sky: "#2980B9" },
        ink: "#14213D",
        paper: "#FFFFFF",
        sand: "#F3F5FA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" }, "50%": { transform: "translateY(-18px) rotate(calc(var(--r,0deg) + 8deg))" } },
      },
      animation: { marquee: "marquee 38s linear infinite", float: "float 7s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
