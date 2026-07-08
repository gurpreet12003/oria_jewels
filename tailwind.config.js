/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          dark: '#AD8A2B',
          light: '#E8D9B8',
          soft: '#FAF6EF',
        },
        charcoal: '#2a2a2a',
        ink: '#141414',
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        display: ["Cormorant Garamond", "serif"],   // 👈 h1,h2,h3,.display isko use karte hain
        body: ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        'lux': '0 8px 30px rgba(0,0,0,0.08)',
        'lux-lg': '0 20px 60px rgba(0,0,0,0.10)',
      },
      borderRadius: {
        'lux': '20px',
      },
    },
  },
  plugins: [],
}