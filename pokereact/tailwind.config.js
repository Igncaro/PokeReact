/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pokedex-frame-bg': '#eb8f90',
        'pokedex-inner-bg': '#e76360',
      },
      borderWidth: {
        'pokedex-border': '1rem',
      },
      spacing: {
        'pokedex-screen-w': '75vw',
        'pokedex-screen-h': '85vh',
        'pokedex-padding': '1rem',
      },
    },
  },
  plugins: [],
}