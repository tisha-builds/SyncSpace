/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cloud: {
          50:  '#f8f9fb',
          100: '#f0f2f7',
          200: '#e2e6f0',
          300: '#c8d0e4',
          400: '#a0aec8',
          500: '#7585a8',
          600: '#556080',
          700: '#3d4660',
          800: '#272d40',
          900: '#161b28',
        },
        iris: {
          50:  '#eef1ff',
          100: '#dde4ff',
          200: '#c0caff',
          300: '#9aaaff',
          400: '#7080f8',
          500: '#5060ee',
          600: '#3d4bd8',
          700: '#3139b0',
          800: '#2b318e',
          900: '#282e70',
        },
        mint: {
          400: '#4ecdc4',
          500: '#2bb5ac',
        },
        rose: {
          soft: '#ff6b8a',
        },
        amber: {
          soft: '#ffb347',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"Outfit"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(39,45,64,0.06), 0 1px 3px rgba(39,45,64,0.04)',
        'medium': '0 4px 24px rgba(39,45,64,0.10), 0 2px 6px rgba(39,45,64,0.06)',
        'lift': '0 8px 40px rgba(39,45,64,0.14), 0 2px 8px rgba(39,45,64,0.08)',
        'glow-iris': '0 0 30px rgba(80,96,238,0.20)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'typing': 'typing 1.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseDot: { '0%,100%': { transform: 'scale(1)', opacity: '1' }, '50%': { transform: 'scale(1.3)', opacity: '0.7' } },
        typing: { '0%,60%,100%': { transform: 'translateY(0)' }, '30%': { transform: 'translateY(-4px)' } },
      },
    },
  },
  plugins: [],
};
