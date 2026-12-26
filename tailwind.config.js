/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50:  '#eef4fb',
          100: '#d5e5f4',
          200: '#a9cbe9',
          300: '#7db1de',
          400: '#4d91ce',
          500: '#2a73b5',
          600: '#1e5a92',
          700: '#1a4a7a',
          800: '#163d64',
          900: '#0f2a47',
          950: '#091a2e',
        },
        seafoam: {
          50:  '#edf7f5',
          100: '#d2ede9',
          200: '#a4dad3',
          300: '#73c4bb',
          400: '#4aab9f',
          500: '#3a9487',
          600: '#2e7a6e',
          700: '#265f57',
          800: '#1e4a43',
          900: '#153530',
        },
        mangrove: {
          50:  '#edf6f0',
          100: '#cfe8d6',
          200: '#9fd1ad',
          300: '#6fba84',
          400: '#44a25f',
          500: '#2d8a4b',
          600: '#24703c',
          700: '#1c5630',
          800: '#143d22',
          900: '#0c2515',
        },
        sand: {
          50:  '#fefcf8',
          100: '#fdf8ef',
          200: '#faf0d9',
          300: '#f5e6c8',
          400: '#eed4a2',
          500: '#e4bf78',
          600: '#d4a453',
          700: '#b8863a',
          800: '#8f652a',
          900: '#664a1e',
        },
        cream: '#faf7f2',
        charcoal: {
          DEFAULT: '#1f1f1f',
          soft: '#2d2d2d',
          muted: '#4a4a4a',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl':  ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg':  ['3rem',    { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md':  ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm':  ['1.875rem', { lineHeight: '1.25' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
        '144': '36rem',
      },
      maxWidth: {
        'prose-xl': '70ch',
        'prose-2xl': '80ch',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'reveal': 'reveal 1s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        reveal: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
