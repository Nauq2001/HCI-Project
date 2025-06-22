/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Add some custom colors to test dark mode
        'custom-bg': {
          light: '#F4F8FF',
          dark: '#1e293b'
        }
      }
    },
  },
  plugins: [],
} 