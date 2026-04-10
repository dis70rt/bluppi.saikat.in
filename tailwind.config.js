/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0C0A12',
        surface: '#161223',
        surfaceRaised: '#1E1930',
        primary: '#FF4D8D',
        primarySoft: '#FF85B2',
        accent: '#A18BFF',
        textPrimary: '#ECE8F7',
        textSecondary: '#9C95B5',
        textMuted: '#6F688A',
        divider: '#2A2440',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
