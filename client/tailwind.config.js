/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ec: {
          crimson: "#8B0000",       /* Rich Maroon / Crimson typical of Bhima/Tanishq */
          "crimson-light": "#A52A2A",
          gold: "#d4af37",          /* Classic Gold */
          "gold-light": "#f1e5ac",
          dark: "#222222",          /* Deep text color */
          gray: "#f8f9fa",          /* Light gray background for sections */
          "gray-dark": "#e9ecef"    /* Darker gray for borders/hover */
        }
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(0,0,0,0.05)",
        card: "0 4px 15px rgba(0,0,0,0.08)",
        floating: "0 10px 30px rgba(139,0,0,0.15)"
      }
    }
  },
  plugins: []
};