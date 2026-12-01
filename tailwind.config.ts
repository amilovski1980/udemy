import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        udemy: {
          purple: "#a435f0",
          dark: "#2d2f31",
          gray: "#f7f9fa",
          text: "#1c1d1f",
        },
      },
    },
  },
  plugins: [],
};
export default config;
