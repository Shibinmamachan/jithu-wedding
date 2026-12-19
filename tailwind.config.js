/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        champagne: { DEFAULT: '#d9b97a', light: '#f3e3b5', deep: '#a8803f' },
        ivory: '#fbf7ee',
        cream: '#f3ead7',
        botanical: { DEFAULT: '#587a52', deep: '#2f4a2e' },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Snell Roundhand"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
