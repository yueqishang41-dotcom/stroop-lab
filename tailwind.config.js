/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lab-black': '#0A0A0A',
        'lab-darker': '#111111',
        'lab-dark': '#1A1A1A',
        'lab-light': '#F0F0F0',
        'lab-gray': '#888888',
        'lab-red': '#E74C3C',
        'lab-blue': '#3498DB',
        'lab-green': '#2ECC71',
        'lab-yellow': '#F1C40F',
        'lab-accent': '#C4956A',
      },
      fontFamily: {
        'sans': ['Inter', 'Noto Sans SC', 'sans-serif'],
        'display': ['Space Grotesk', 'Inter', 'sans-serif'],
        'serif': ['Noto Serif SC', 'serif'],
      }
    },
  },
  plugins: [],
}