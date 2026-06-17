/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b',
        surface: '#131316',
        'surface-hover': '#1c1c20',
        accent: '#c2410c',
        gold: '#d97706',
        text: '#f4f4f5',
        muted: '#a1a1aa',
        'border-hairline': 'rgba(255, 255, 255, 0.07)',
        'border-gold': 'rgba(217, 119, 6, 0.2)'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      },
      keyframes: {
        shine: {
          '0%': { 'background-position': '100%' },
          '100%': { 'background-position': '-100%' },
        },
      },
      animation: {
        shine: 'shine 5s linear infinite',
      },
    },
  },
  plugins: [],
}
