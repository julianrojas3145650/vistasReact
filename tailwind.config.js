/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sena: {
          green: "#39A900",
          darkGreen: "#2d8600",
        }
      }
    },
  },
  darkMode: "class",
  plugins: [],
}
