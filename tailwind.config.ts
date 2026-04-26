import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,js,jsx,mdx}',
    './messages/**/*.json',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        // Brand palette — PRD §14.1
        brand: {
          DEFAULT: '#C1392B',
          dark: '#9B2420',
          light: '#E66257',
        },
        gold: {
          DEFAULT: '#D4A843',
          dark: '#A8852F',
          light: '#E4C16D',
        },
        teal: {
          DEFAULT: '#2A8A7A',
          dark: '#1F6B5E',
          light: '#4FB0A0',
        },
        page: '#FDFAF6', // Limestone White
        sand: '#F5EFE6', // Medina Sand
        cedar: '#4A3728', // Cedar Brown — text primary
        dust: '#8C7A68', // Dust — text muted
        // Semantic
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#128C7E',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
        arabic: ['var(--font-arabic)', 'Cairo', 'Noto Sans Arabic', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', fontWeight: '700' }],
        'display-2': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.15', fontWeight: '700' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        soft: '0 4px 16px -4px rgba(74, 55, 40, 0.08)',
        elevated: '0 12px 32px -8px rgba(74, 55, 40, 0.18)',
        ring: '0 0 0 4px rgba(193, 57, 43, 0.15)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(193, 57, 43, 0.45)' },
          '50%': { boxShadow: '0 0 0 14px rgba(193, 57, 43, 0)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'typing-bounce': {
          '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '40%': { transform: 'translateY(-4px)', opacity: '1' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fade-in 0.25s ease-out',
        'typing-bounce': 'typing-bounce 1.2s infinite ease-in-out',
      },
    },
  },
  plugins: [
    require('tailwindcss-rtl'),
  ],
};

export default config;
