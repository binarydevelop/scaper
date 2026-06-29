import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        mist: "#f8fafc",
        signal: "#0f766e",
        ember: "#b45309",
        rose: "#be123c",
        slateglass: "rgba(15, 23, 42, 0.72)"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
