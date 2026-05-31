/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6F3F7',
          100: '#CCE7EF',
          200: '#99CFDF',
          300: '#66B7CF',
          400: '#339FBF',
          500: '#1A5F7A',
          600: '#154C63',
          700: '#113A4C',
          800: '#0C2734',
          900: '#06141A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
