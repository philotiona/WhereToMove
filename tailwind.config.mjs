/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}', 
    './pages/**/*.{js,ts,jsx,tsx}', 
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        a: ['var(--font-atkinson)', 'sans-serif'],
      },
      colors: {
        main: 'var(--color-main)',
        black: 'var(--color-black)',
        white: 'var(--color-white)',
      }
    },
  },
  plugins: [],
}
