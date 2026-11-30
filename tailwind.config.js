/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Art direction: white page, mint-gray bands, deep ink text, one active green for action,
        // warm yellow for tiny highlights only.
        page: '#FFFFFF',
        band: '#EEF5F3',
        ink: { DEFAULT: '#14232B', muted: '#4B5A62', soft: '#5F6E75' },
        primary: { DEFAULT: '#15803D', dark: '#116B33', deep: '#0F4F27', tint: '#E4F3E9' },
        accent: { DEFAULT: '#F2B544', soft: '#FDF3DC', ink: '#7A4E00' },
        line: '#D8E5E1',
        danger: { DEFAULT: '#A32727', soft: '#FBECEC' },
        warn: { DEFAULT: '#8A5300', soft: '#FFF4E0' },
      },
      fontFamily: {
        display: ['"Red Hat Display"', 'system-ui', 'sans-serif'],
        sans: ['"Red Hat Text"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(20,35,43,0.05), 0 8px 24px -14px rgba(20,35,43,0.16)',
        lift: '0 2px 4px rgba(20,35,43,0.06), 0 24px 48px -24px rgba(20,35,43,0.28)',
      },
      maxWidth: { site: '76rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        fade: 'fade 180ms ease-out',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
