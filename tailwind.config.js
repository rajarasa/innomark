/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        helve: ['"Helvetica Neue"', '"HelveNueThin"', '"HelveticaNeue-Thin"', '"Inter"', 'Arial', 'sans-serif'],
        akhand: ['"Akhand"', '"Barlow Condensed"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        montserrat: ['"Montserrat"', 'sans-serif'],
        roboto: ['"Roboto"', 'sans-serif'],
        urbanist: ['"Urbanist"', 'sans-serif'],
        barlow: ['"Barlow Condensed"', 'sans-serif'],
      },
      colors: {
        inno: {
          orange: '#F06423',
          amber: '#F59E0B',
          yellow: '#F7C927',
          bg: '#ECECEC',
          dark: '#0A0A0A',
        },
      },
    },
  },
  plugins: [],
};
