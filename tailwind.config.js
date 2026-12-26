/** @type {import('tailwindcss').Config} */
const blue = {50:'#EDF7F9',100:'#D3ECF1',200:'#A8D9E3',300:'#74C0D0',400:'#419FB5',500:'#2CA6A0',600:'#1D7F99',700:'#19697F',800:'#155567',900:'#0F3D4C',950:'#0A2833'}
const yellow = {50:'#FEFBEA',100:'#FDF5CC',200:'#FBEB9E',300:'#F7DE6E',400:'#F2D24B',500:'#E4BC26',600:'#C29C14',700:'#7C620C',800:'#654F0D',900:'#4F3E0C'}

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: blue, seafoam: blue, mangrove: { ...blue, 300:'#8FD0C8', 900:'#004443' }, sand: yellow, cream: '#F8F6EC', sunset: '#F2991F',
        charcoal: { DEFAULT: '#1f1f1f', soft: '#2d2d2d', muted: '#4a4a4a' },
      },
      fontFamily: {
        serif: ['"Young Serif"', 'Georgia', 'serif'],
        display: ['"Young Serif"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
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
