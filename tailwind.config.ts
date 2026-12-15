import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "helo-cream": "#f8ffee",
        "helo-green": "#41754a",
        "helo-green-dark": "#1f3b27",
        "helo-green-mid": "#2f6b3f",
        "helo-lime": "#c9fd8b",
        "helo-lilac": "#ab87fe",
      },
      fontFamily: {
        display: ["var(--font-baloo)"],
        body: ["var(--font-poppins)"],
      },
    },
  },
  plugins: [],
};
export default config;
