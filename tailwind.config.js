/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    borderWidth: {
      DEFAULT: '1px',
      '0': '0',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '6': '6px',
      '8': '8px',
    },
    extend: {
      colors: {
        // Values are set per theme in src/index.css.
        primary: {
          // Accent for text, borders and icons: red-800 in light mode, red-400 in dark mode (readable on dark backgrounds).
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          // Fill behind white text (buttons, dots): red-800 in light mode, red-700 in dark mode.
          solid: 'rgb(var(--color-primary-solid) / <alpha-value>)',
        },
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
