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
      keyframes: {
        "aurora-a": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(40px,30px,0) scale(1.15)" },
        },
        "aurora-b": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1.1)" },
          "50%": { transform: "translate3d(-50px,-24px,0) scale(0.95)" },
        },
        "msg-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-3px)", opacity: "1" },
        },
      },
      animation: {
        "aurora-a": "aurora-a 22s ease-in-out infinite",
        "aurora-b": "aurora-b 28s ease-in-out infinite",
        "msg-in": "msg-in 280ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "typing-dot": "typing-dot 1.1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
