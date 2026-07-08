/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1565C0",
          dark: "#0F3D75",
          light: "#1976D2"
        },
        secondary: "#D32F2F",
        accent: "#D32F2F",
        background: "#05070C",
        surface: "#0D1324",
        text: {
          DEFAULT: "#F8FAFC",
          muted: "#94A3B8",
          light: "#64748B"
        },
        border: "rgba(30, 41, 75, 0.4)",
        success: "#16A34A",
        themeBg: "var(--theme-bg)",
        themeBgAlt: "var(--theme-bg-alt)",
        themeCard: "var(--theme-card-bg)",
        themeText: "var(--theme-text)",
        themeTextMuted: "var(--theme-text-muted)",
        themeBorder: "var(--theme-border)"
      },
      fontFamily: {
        body: ["Manrope", "Inter", "sans-serif"],
        display: ["Manrope", "Inter", "sans-serif"]
      },
      backgroundImage: {
        'hover-gradient': "linear-gradient(90deg, #1565C0 0%, #1976D2 100%)"
      }
    },
  },
  plugins: [],
}
