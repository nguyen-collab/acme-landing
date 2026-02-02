/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'nord-regular': ['NORD-Regular', 'sans-serif'],
        'nord-medium': ['NORD-Medium', 'sans-serif'],
        'nord-bold': ['NORD-Bold', 'sans-serif'],
        'instrument-serif': ['Instrument Serif', 'serif'],
        'instrument-sans': ['Instrument Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
