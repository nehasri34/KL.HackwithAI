/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          25: '#fbfcfe',
          50: '#f6f7fb',
          100: '#eceef6',
          200: '#d7dcee',
          300: '#b4bddf',
          400: '#8693c8',
          500: '#5f6fb2',
          600: '#4b5691',
          700: '#3e4675',
          800: '#353c61',
          900: '#2e3452',
        },
        neon: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        glass: {
          light: 'rgba(255,255,255,0.66)',
          dark: 'rgba(18, 24, 38, 0.56)',
          strokeLight: 'rgba(255,255,255,0.35)',
          strokeDark: 'rgba(255,255,255,0.10)',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 16px 60px rgba(0,0,0,0.35)',
        glass: '0 0 0 1px rgba(255,255,255,0.10), 0 30px 80px rgba(0,0,0,0.22)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}

