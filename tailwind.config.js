/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          500: '#4361ee',
          600: '#3a56d4',
          700: '#324aba',
        }
      }
    },
  },
  plugins: [],
}