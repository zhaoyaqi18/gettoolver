/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Georgia', 'serif'],
      },
      colors: {
        // Privacy-first 品牌色：深青 + 白，干净可信
        'brand': {
          DEFAULT: '#0f766e',      // teal-700
          light: '#14b8a6',        // teal-500
          dark: '#134e4a',         // teal-900
          bg: '#f0fdfa',           // teal-50
        },
        'ink': {
          DEFAULT: '#1e293b',      // slate-800
          light: '#475569',        // slate-600
          muted: '#94a3b8',        // slate-400
        },
        'card': '#ffffff',
        'accent': '#f59e0b',       // amber-500 评分星
      },
    },
  },
  plugins: [],
};
