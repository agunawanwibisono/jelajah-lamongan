import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Identitas visual: biru laut (pantai utara Lamongan) + terracotta (tanah/kuliner) + emerald (alam)
        lamongan: {
          50: '#eefbfb',
          100: '#d4f3f4',
          200: '#aee5e8',
          300: '#78d0d6',
          400: '#3fb2ba',
          500: '#22949e',
          600: '#1c7680',
          700: '#1c5f68',
          800: '#1c4d54',
          900: '#1b4148',
          950: '#0b262b',
        },
        terracotta: {
          50: '#fdf5f0',
          100: '#fbe6d8',
          200: '#f6c9ab',
          300: '#efa373',
          400: '#e77943',
          500: '#dd5a24',
          600: '#c1441a',
          700: '#a03518',
          800: '#822c1a',
          900: '#6c2718',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(15, 60, 65, 0.25)',
        'soft-dark': '0 8px 30px -12px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
