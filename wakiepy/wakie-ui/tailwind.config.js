/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#ede8ff",
          100: "#cfc5ff",
          400: "#8b80ff",
          500: "#6c63ff",
          600: "#5449e0",
          700: "#3b34b2",
        },
        teal: {
          400: "#3ecfcf",
          500: "#2ba8a8",
        },
        surface: {
          900: "#0d1117",
          800: "#161b24",
          700: "#1e2535",
          600: "#252d3d",
          500: "#2e3850",
          400: "#3a4660",
        },
        muted: "#8492a6",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "slide-in": "slideIn 0.3s ease-out",
        "fade-in":  "fadeIn  0.2s ease-out",
        pulse2:     "pulse   1.5s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        slideIn: {
          "0%":   { transform: "translateY(-8px)", opacity: 0 },
          "100%": { transform: "translateY(0)",    opacity: 1 },
        },
        fadeIn: {
          "0%":   { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
