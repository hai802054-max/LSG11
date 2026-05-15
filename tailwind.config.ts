import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#eef2ff",
        night: "#0b1020",
        mist: "#94a3b8",
        lavender: "#a78bfa",
        aurora: "#67e8f9",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(103, 232, 249, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
