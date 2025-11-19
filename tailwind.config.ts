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
        tech: {
          blue: "#0066FF",
          darkBlue: "#0047AB",
          cyan: "#00D4FF",
          purple: "#6366F1",
          indigo: "#4F46E5",
          navy: "#0A1628",
          slate: "#1E293B",
          gray: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #0066FF 0%, #6366F1 100%)",
        "gradient-secondary": "linear-gradient(135deg, #00D4FF 0%, #0066FF 100%)",
        "gradient-dark": "linear-gradient(135deg, #0A1628 0%, #1E293B 100%)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
        "tech-grid": "linear-gradient(90deg, rgba(0, 102, 255, 0.1) 1px, transparent 1px), linear-gradient(rgba(0, 102, 255, 0.1) 1px, transparent 1px)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
