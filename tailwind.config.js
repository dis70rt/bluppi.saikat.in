/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0C0A12',
        surface: '#161223',
        surfaceRaised: '#1E1930',
        primary: '#FF4D8D',
        primarySoft: '#FF85B2',
        accent: '#A18BFF',
        textPrimary: '#ECE8F7',
        textSecondary: '#9C95B5',
        textDisabled: '#6F688A',
        error: '#FF5C7A',
        warning: '#FFB703',
        divider: '#2A2440',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'], // Outfit is very modern, clean, and neon-friendly
      },
      animation: {
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
