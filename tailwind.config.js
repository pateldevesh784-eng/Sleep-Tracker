/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#141B33',
          900: '#1D2542',
          800: '#263156',
          700: '#3D4D7C',
        },
        slatebg: '#F4F6FA',
        mutedblue: '#3D4D7C',
        cream: '#F3E7C5',
        mint: {
          soft: '#D9F0E6',
          text: '#236B52',
          border: '#B9E2D1',
        },
        ink: {
          primary: '#1E2744',
          secondary: '#6B7288',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(10, 15, 34, 0.32)',
        soft: '0 2px 10px rgba(29, 37, 66, 0.06)',
      },
    },
  },
  plugins: [],
};
