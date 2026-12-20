import type { Config } from 'tailwindcss'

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
          DEFAULT: '#F4F1EC',
          muted: '#E8E3DB',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Barlow', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Barlow Condensed', 'Arial Narrow', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        content: '74rem',
      },
    },
  },
  plugins: [],
} satisfies Config
