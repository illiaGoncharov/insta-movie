import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary — приглушённый индиго, как чернила на бумаге
        primary: {
          DEFAULT: '#6366F1',
          hover: '#818CF8',
          muted: '#4F46E5',
        },

        // Background (тёмная тема) — глубокий графит
        bg: {
          DEFAULT: '#0A0A0B',
          surface: '#141416',
          elevated: '#1C1C1F',
          hover: '#242428',
        },

        // Text — от яркого к приглушённому
        text: {
          primary: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#52525B',
          inverse: '#09090B',
        },

        // Borders — едва заметные
        border: {
          DEFAULT: '#27272A',
          muted: '#1C1C1F',
          focus: '#6366F1',
        },

        // States
        success: '#22C55E',
        error: '#EF4444',
        warning: '#F59E0B',

        // Progress — градиент от серого к primary
        progress: {
          track: '#27272A',
          fill: '#6366F1',
        },

        // Accent для художественности — кремовый как бумага
        cream: '#FAF7F2',
        ink: '#1A1A1A',
      },

      fontFamily: {
        // Основной — DM Sans: современный, но с характером
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        // Моноширинный — для технических элементов
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
        // Акцентный — для заголовков
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        // Кастомные размеры с line-height
        'display-lg': ['3rem', { lineHeight: '1.1', fontWeight: '600' }],
        'display-md': ['2rem', { lineHeight: '1.2', fontWeight: '600' }],
        'display-sm': ['1.5rem', { lineHeight: '1.3', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['1rem', { lineHeight: '1.5', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.4', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
      },

      spacing: {
        // Дополнительные значения
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      borderRadius: {
        '4xl': '2rem',
      },

      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-up': 'fadeUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },

      backgroundImage: {
        'shimmer-gradient':
          'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
