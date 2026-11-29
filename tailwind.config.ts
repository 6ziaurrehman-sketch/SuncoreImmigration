import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        suncore: {
          red: "#d80621",
          redDark: "#a30417",
          ink: "#1c2230",
          soft: "#f7f3f1",
          muted: "#5d6573",
          line: "#e8e2df",
          card: "#ffffff",
          heroTint: "#fde9ea",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        "leaf-float": "suncore-leaf-fl 6s ease-in-out infinite",
      },
      keyframes: {
        "suncore-leaf-fl": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
