/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        ivory: '#FAFAF7',
        beige: '#E8E0D0',
        'warm-black': '#0A0A0A',
        'warm-gray': '#6B6B6B',
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.3em',
      }
    },
  },
  plugins: [],
}