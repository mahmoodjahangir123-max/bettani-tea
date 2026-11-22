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
        primary: { DEFAULT: "#1C1917", foreground: "#FFFFFF" },
        secondary: { DEFAULT: "#44403C", foreground: "#FFFFFF" },
        accent: { DEFAULT: "#A16207", foreground: "#FFFFFF" },
        background: "#FAFAF9",
        foreground: "#0C0A09",
        card: { DEFAULT: "#FFFFFF", foreground: "#0C0A09" },
        muted: { DEFAULT: "#E8ECF0", foreground: "#475569" },
        border: "#D6D3D1",
        destructive: { DEFAULT: "#DC2626", foreground: "#FFFFFF" },
        ring: "#1C1917",
        tea: {
          green: "#228B22",
          brown: "#8B4513",
          amber: "#A16207",
          cream: "#F5F0E1",
          beige: "#F5F5DC",
          dark: "#1C1917",
          terracotta: "#C67B5C",
          sand: "#D4C4A8",
          clay: "#B5651D",
          olive: "#6B7B3C",
        },
      },
      fontFamily: {
        serif: ["Cormorant", "Georgia", "serif"],
        sans: ["Montserrat", "system-ui", "sans-serif"],
      },
      borderRadius: {
        organic: "24px",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(0, 0, 0, 0.08)",
        elevated: "0 16px 48px rgba(0, 0, 0, 0.12)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-48px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(48px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
