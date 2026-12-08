/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080B1A',
        navy: { 900: '#0A0E1F', 800: '#0F1530', 700: '#161D3F' },
        line: '#232B4D',
        mist: '#E7EAF6',
        dim: '#9AA3C4',
        violet: { DEFAULT: '#8B5CF6', soft: '#A78BFA' },
        azure: { DEFAULT: '#3B82F6', soft: '#60A5FA' },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
