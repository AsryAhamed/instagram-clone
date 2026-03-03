/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ig: {
          blue: "#0095F6",
          red: "#ED4956",
          gray: "#8E8E8E",
          border: "#DBDBDB",
          bg: "#FAFAFA",
          dark: "#121212",
          "dark-card": "#1E1E1E",
          "dark-border": "#2E2E2E",
        },
      },
    },
  },
  plugins: [],
};