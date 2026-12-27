/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071426",
          900: "#0A192F",
          800: "#0D1B3E",
        },
        amber: {
          400: "#FACC15",
          500: "#EAB308",
          600: "#D97706",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 55px rgba(10, 25, 47, 0.08)",
      },
    },
  },
  plugins: [],
};
