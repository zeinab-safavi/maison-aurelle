import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'aurelle-black': '#0a0806',
        'aurelle-espresso': '#1a1410',
        'aurelle-stone': '#8a7d6b',
        'aurelle-ivory': '#f5f0e8',
        'aurelle-pearl': '#e8e0d0',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        spotlight: 'spotlightMove 10s ease-in-out infinite',
        'fade-in': 'fadeIn 1.5s ease-out forwards',
      },
      keyframes: {
        spotlightMove: {
          '0%':   { backgroundPosition: '20% 30%' },
          '25%':  { backgroundPosition: '70% 20%' },
          '50%':  { backgroundPosition: '60% 70%' },
          '75%':  { backgroundPosition: '30% 60%' },
          '100%': { backgroundPosition: '20% 30%' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
