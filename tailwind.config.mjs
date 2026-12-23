const themeColor = (shade) => `rgb(var(--theme-${shade}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Diseño de diciembre de 2026: un solo azul para enlaces y botones, y grises neutros.
        brand: {
          50: '#eaf2fd',
          100: '#d5e5fb',
          200: '#a9cbf7',
          300: '#6fb1ff',
          400: '#2b7de9',
          500: '#0a66d8',
          600: '#0958bd',
          700: '#084b9f',
          800: '#073e84',
          900: '#0b2f5e',
          950: '#0b1f3a',
        },
        cta: {
          300: '#6fb1ff',
          400: '#2b7de9',
          500: '#0a66d8',
          600: '#0958bd',
        },
        accent: {
          green: '#11713a',
          orange: '#8a5200',
        },
        dark: {
          50: themeColor(50),
          100: themeColor(100),
          200: themeColor(200),
          300: themeColor(300),
          400: themeColor(400),
          500: themeColor(500),
          600: themeColor(600),
          700: themeColor(700),
          800: themeColor(800),
          900: themeColor(900),
        },
      },
      fontFamily: {
        sans: ['Inter', '"Inter respaldo"', 'system-ui', 'sans-serif'],
        display: ['Inter', '"Inter respaldo"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Cascadia Code', 'Consolas', 'monospace'],
      },
      fontSize: {
        xs: ['13px', '1.5'],
        sm: ['15px', '1.55'],
      },
      fontWeight: {
        semibold: '600',
        bold: '600',
        extrabold: '600',
        black: '600',
      },
      borderRadius: {
        lg: '14px',
        xl: '20px',
        '2xl': '28px',
      },
      typography: {
        DEFAULT: {
          css: {
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
          },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
