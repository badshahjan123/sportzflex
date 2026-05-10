/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}", 
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#00D4FF',
        secondary: '#00FF88',
        dark: {
          base: '#000000',
          card: '#101015',
        }
      },
    },
  },
  plugins: [],
}
