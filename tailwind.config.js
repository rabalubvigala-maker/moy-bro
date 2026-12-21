/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF6',
          100: '#FAF6ED',
          200: '#F3ECDD',
        },
        beige: {
          100: '#EFE8D9',
          200: '#E4D9C3',
          300: '#D4C5A6',
        },
        sage: {
          50: '#F1F4ED',
          100: '#E3E9D8',
          200: '#C7D2B2',
          300: '#A5B58B',
          400: '#8A9B72',
          500: '#6E8058',
          600: '#556442',
          700: '#424E33',
          800: '#333B26',
        },
        terra: {
          50: '#FBF1EB',
          100: '#F5E0D3',
          200: '#E5B899',
          300: '#D48F66',
          400: '#C4744F',
          500: '#AA5B39',
          600: '#8A472C',
        },
        ink: {
          400: '#8C857A',
          500: '#6B6459',
          600: '#524C43',
          700: '#3E3A34',
          900: '#2B2823',
        },
        paper: {
          50: '#FBF8F0',
          100: '#F5F0E4',
          200: '#ECE4D2',
        },
        olive: {
          100: '#E6E8D8',
          500: '#767B57',
          600: '#5C6144',
        },
        tobacco: {
          100: '#EFE5D4',
          500: '#8F6B3F',
          600: '#74552F',
        },
        charcoal: {
          400: '#8E887A',
          500: '#6B6558',
          600: '#514C41',
          700: '#3C3830',
          900: '#232019',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 16px rgba(62, 58, 52, 0.06), 0 8px 32px rgba(62, 58, 52, 0.05)',
        lifted: '0 4px 12px rgba(62, 58, 52, 0.08), 0 20px 48px rgba(62, 58, 52, 0.12)',
      },
    },
  },
  plugins: [],
};
