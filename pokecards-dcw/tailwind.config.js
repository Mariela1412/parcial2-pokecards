/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        rose: {
          50:  '#fff5f7',
          100: '#ffe4ea',
          200: '#ffc2d1',
          300: '#ff9ab5',
          400: '#ff6b96',
          500: '#f43f72',
          600: '#d9265a',
          700: '#b01847',
          800: '#8a1238',
          900: '#660e2b',
        },
        blush: {
          50:  '#fdf8f8',
          100: '#faeef0',
          200: '#f5dde1',
          300: '#edc4cb',
          400: '#e0a3ae',
          500: '#cf7f8e',
          600: '#b85e70',
          700: '#964556',
          800: '#733340',
          900: '#4f222c',
        },
        nude: {
          50:  '#fdfaf8',
          100: '#f9f2ee',
          200: '#f2e4dc',
          300: '#e8d0c4',
          400: '#d9b5a3',
          500: '#c49480',
          600: '#a97260',
          700: '#875446',
          800: '#643c31',
          900: '#40251e',
        },
        cream: '#fdf8f5',
      },
      boxShadow: {
        'card': '0 2px 20px -4px rgb(244 63 114 / 0.08), 0 1px 4px -1px rgb(244 63 114 / 0.04)',
        'card-hover': '0 12px 40px -8px rgb(244 63 114 / 0.18), 0 4px 12px -4px rgb(244 63 114 / 0.10)',
        'album': 'inset 0 1px 0 rgb(255 255 255 / 0.8), 0 4px 24px -6px rgb(180 80 100 / 0.15)',
        'stamp': '2px 2px 0 rgb(207 127 142 / 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'float': 'float 5s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float: { '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' }, '50%': { transform: 'translateY(-8px) rotate(1deg)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
      }
    },
  },
  plugins: [],
}