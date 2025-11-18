/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#7CB342',
          600: '#558B2F',
          700: '#166534',
          800: '#14532d',
          900: '#052e16',
        },
        olive: {
          DEFAULT: '#8BC34A',
          light: '#A5D66E',
          dark: '#558B2F',
        },
      },
    },
  },
  plugins: [],
};
