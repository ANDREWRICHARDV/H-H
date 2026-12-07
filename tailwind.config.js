/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#003527',
        'primary-container': '#064e3b',
        'primary-fixed': '#b0f0d6',
        'primary-fixed-dim': '#95d3ba',
        'on-primary': '#ffffff',
        secondary: '#775a00',
        'secondary-container': '#fece57',
        'secondary-fixed': '#ffdf98',
        'secondary-light': '#fed488',
        'secondary-dark': '#5d4201',
        surface: '#fff8f5',
        'surface-mint': '#f0fdf4',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#faf2ee',
        'surface-container': '#f4ece8',
        'surface-container-high': '#eee7e3',
        'surface-container-highest': '#e9e1dd',
        'on-surface': '#1e1b19',
        'on-surface-variant': '#404944',
        'outline-variant': '#c0c9c2',
      },
      fontFamily: {
        serif: ['Newsreader', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        editorial: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
