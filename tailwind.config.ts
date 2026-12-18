import type { Config } from 'tailwindcss'

/**
 * Design tokens 3B Location
 * Anthracite #1E242B · Orange sécurité #E85D04
 */
export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './composables/**/*.{js,ts}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          anthracite: '#1E242B',
          orange: '#E85D04',
          'orange-dark': '#C44E03',
          'anthracite-soft': '#2A323B',
        },
        surface: {
          DEFAULT: '#F7F8F9',
          muted: '#EEF0F2',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: [
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        display: [
          'Arial Black',
          'Helvetica Neue',
          'Arial',
          'ui-sans-serif',
          'sans-serif',
        ],
      },
      letterSpacing: {
        brand: '0.35em',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
} satisfies Config
