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
        // StockFlow Premium Dark-First Palette
        obsidian: '#0B0D0F',      // Main background
        charcoal: '#12161A',      // Secondary sections
        graphite: '#181D22',      // Cards
        slateElevated: '#20262D', // Elevated elements
        
        gold: {
          DEFAULT: '#D6B36A',     // Champagne Gold (Primary accent)
          champagne: '#D6B36A',
          soft: '#E7C982',        // Soft Gold (Hover/highlight states)
          muted: '#9E834B',
          deep: '#735E32',
          light: '#F5E8C7'
        },

        ivory: '#F5F3EE',         // Primary text
        warmGray: '#A7AAA8',      // Secondary text
        darkBorder: '#2A3036',    // Borders
        
        // Semantic Accents
        status: {
          emerald: '#22C55E',     // Success
          amber: '#EAB308',       // Warning
          crimson: '#EF4444'      // Error
        },

        brand: {
          50: '#FBF8F0',
          100: '#F5EEDD',
          200: '#EBDEBA',
          300: '#E1CD97',
          400: '#E7C982', // Soft Gold
          500: '#D6B36A', // Champagne Gold
          600: '#C49F54',
          700: '#9E7E3E',
          800: '#785F2C',
          900: '#52401C',
          950: '#2E230D',
        },

        dark: {
          bg: '#0B0D0F',
          charcoal: '#12161A',
          card: '#181D22',
          cardHover: '#20262D',
          border: '#2A3036',
          muted: '#A7AAA8',
          text: '#F5F3EE'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-gold': '0 0 25px -5px rgba(214, 179, 106, 0.25)',
        'glow-gold-lg': '0 0 45px -10px rgba(214, 179, 106, 0.35)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(42, 48, 54, 0.8)',
        'card-light': '0 10px 30px -10px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.05)'
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' }
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
