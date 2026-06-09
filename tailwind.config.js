/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef3f1',
          100: '#d5e2dc',
          200: '#abc1b7',
          300: '#7ba08e',
          400: '#53826a',
          500: '#34664f',
          600: '#26513e',
          700: '#1f4032',
          800: '#1a3429',
          900: '#0F2A1E', // Deep forest green
        },
        secondary: {
          50: '#fefdfa',
          100: '#fcf8eb',
          200: '#f7ebcd',
          300: '#f2dcab',
          400: '#eeca83',
          500: '#E8A020', // Warm Gold
          600: '#d18413',
          700: '#ae6514',
          800: '#8b4e17',
          900: '#714016',
        },
        accent: {
          50: '#f0fcf6',
          100: '#dcf7ea',
          200: '#bbeed7',
          300: '#8ddfbe',
          400: '#5ac79f',
          500: '#1D9E75', // Savanna Teal
          600: '#168461',
          700: '#13694f',
          800: '#125441',
          900: '#104536',
        },
        success: {
          500: '#10b981',
        },
        text: {
          light: '#1F2937', // Light mode text
          dark: '#E0E3EA', // Dark mode text
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #4F9CFF 0%, #3B82F6 100%)',
        'hero-pattern-dark': 'linear-gradient(135deg, #1C1F26 0%, #4F9CFF 100%)',
      },
    },
  },
  plugins: [],
}