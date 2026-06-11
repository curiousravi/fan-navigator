import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        fifa:    { red: '#CC0000', dark: '#8B0000' },
        surface: { 0: '#FFFFFF', 1: '#F9F9F9', 2: '#F2F2F2' },
        ink:     { primary: '#111111', secondary: '#555555', muted: '#999999' },
      }
    },
  },
  plugins: [],
};
export default config;
