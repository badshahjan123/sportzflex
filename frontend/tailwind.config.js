// ============================================
// SportzFlex - Tailwind Config for NativeWind
// ============================================

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'sf-bg': {
          primary: '#0A0A0F',
          secondary: '#12121A',
          tertiary: '#1A1A25',
          card: '#16161F',
          elevated: '#1E1E2A',
        },
        'sf-neon': {
          blue: '#00D4FF',
          green: '#00FF88',
          purple: '#9B5CFF',
          pink: '#FF3CAC',
          orange: '#FF8C32',
          yellow: '#FFD700',
          red: '#FF4757',
          cyan: '#00E5FF',
        },
        'sf-text': {
          primary: '#FFFFFF',
          secondary: '#A0A0B8',
          tertiary: '#6B6B80',
          muted: '#45455A',
        },
      },
    },
  },
  plugins: [],
};
