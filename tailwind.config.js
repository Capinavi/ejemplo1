/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f8f7f1',
        forest: '#1d3024',
        olive: '#82915a',
        gold: '#c79e58',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        soft: '0 12px 40px rgba(30, 42, 31, 0.08)',
      },
    },
  },
  plugins: [],
}
