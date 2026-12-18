/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#171512',
        walnut: '#30271F',
        gold: '#B79B70',
        parchment: '#D6C3A1',
        moss: '#64705B',
        burgundy: '#542B32',
      },
    },
  },
  plugins: [],
}
