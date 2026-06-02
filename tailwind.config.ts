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
        // 深空暗蓝背景体系
        background: "#06060e",
        "background-alt": "#0a0a16",
        surface: "#0d0d1a",
        "surface-light": "#151528",
        // 金色主强调（温暖元素）
        primary: "#d4a853",
        "primary-light": "#e4c06a",
        // 霓虹强调色
        accent: "#00d4ff",
        "accent-purple": "#a855f7",
        "accent-pink": "#ec4899",
        // 文字体系
        "text-primary": "#f0ebe3",
        "text-secondary": "#94a3b8",
        "text-muted": "#64748b",
      },
      fontFamily: {
        sans: ["DM Sans", "Noto Sans SC", "sans-serif"],
        serif: ["Playfair Display", "Noto Sans SC", "serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "neon-pulse": "neonPulse 2s ease-in-out infinite",
        "neon-flicker": "neonFlicker 3s ease-in-out infinite",
        "glow-rotate": "glowRotate 4s linear infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "gradient-flow": "gradientFlow 3s ease infinite",
        "ring-rotate": "ringRotate 8s linear infinite",
        "count-up": "countUp 2s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        neonPulse: {
          "0%, 100%": { boxShadow: "0 0 4px rgba(0, 212, 255, 0.4), 0 0 8px rgba(0, 212, 255, 0.2)" },
          "50%": { boxShadow: "0 0 12px rgba(0, 212, 255, 0.6), 0 0 24px rgba(0, 212, 255, 0.3), 0 0 40px rgba(168, 85, 247, 0.2)" },
        },
        neonFlicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.7" },
        },
        glowRotate: {
          "0%": { filter: "hue-rotate(0deg)" },
          "100%": { filter: "hue-rotate(360deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "33%": { transform: "translateY(-8px) scale(1.02)" },
          "66%": { transform: "translateY(4px) scale(0.98)" },
        },
        gradientFlow: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        ringRotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
