/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#093E31',
          deep: '#062B22',
          soft: '#0E4A3A',
        },
        cream: {
          DEFAULT: '#F3F3F3',
          card: '#EDEDEA',
        },
        gold: {
          DEFAULT: '#F8D419',
          dark: '#E9C300',
        },
        muted: '#5F6B66',
        'muted-on-dark': '#C3CECA',
      },
      fontFamily: {
        display: ['"Clash Display"', 'Archivo', 'system-ui', 'sans-serif'],
        cond: ['Anton', '"Archivo Narrow"', 'Impact', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      borderRadius: {
        panel: '40px',
        card: '26px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 24px 60px -28px rgba(6, 43, 34, 0.45)',
        pill: '0 10px 30px -12px rgba(6, 43, 34, 0.25)',
        float: '0 18px 40px -16px rgba(6, 43, 34, 0.35)',
      },
      maxWidth: {
        shell: '1320px',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
}
