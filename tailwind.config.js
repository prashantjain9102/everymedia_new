/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Palatino Linotype', 'serif'],
      },
      boxShadow: {
        glass: '0 12px 40px rgba(0,0,0,0.15), inset 0 2px 4px rgba(255,255,255,0.7)',
        'glass-dark': '0 12px 40px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.1)',
      },
      colors: {
        off: '#F7F5F1',
        stone: '#EDEBE6',
        rule: '#E0DDD7',
        muted: '#9A9792',
        mid: '#5C5A56',
        ink: '#1C1B18',
      },
      transitionTimingFunction: {
        easecustom: 'cubic-bezier(.22,.68,0,1.2)',
      },
      keyframes: {
        scrollRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        scrollLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        chatIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dotPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.4' },
          '50%': { transform: 'scale(1.3)', opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        scrollRight: 'scrollRight 28s linear infinite',
        scrollLeft: 'scrollLeft 30s linear infinite',
        fadeUp: 'fadeUp .85s ease forwards',
        chatIn: 'chatIn .5s cubic-bezier(0.22,1,0.36,1) forwards',
        dotPulse: 'dotPulse 1.4s infinite',
        ticker: 'ticker 28s linear infinite',
      },
    },
  },
  plugins: [],
};
