/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          darkred: '#B20710',
          black: '#141414',
          dark: '#1a1a1a',
          card: '#2F2F2F',
          gray: '#808080',
        }
      },
      fontFamily: {
        sans: ['Bebas Neue', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
