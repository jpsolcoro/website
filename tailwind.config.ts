import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#8B1E2F',
        'bg-alt': '#701828',
        text: '#E8D4B8',
        'text-secondary': 'rgba(232, 212, 184, 0.8)',
        'text-muted': 'rgba(232, 212, 184, 0.5)',
        accent: '#E8D4B8',
        'accent-hover': '#F5EBD9',
        border: 'rgba(232, 212, 184, 0.25)',
      },
      fontFamily: {
        heading: ['Oswald', 'system-ui', 'sans-serif'],
        body: ['Merriweather', 'Georgia', 'serif'],
      },
      fontSize: {
        hero: ['clamp(3.5rem, 10vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        h1: ['clamp(2.5rem, 6vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.75rem, 4vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        h3: ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        body: ['1.125rem', { lineHeight: '1.7' }],
        small: ['0.9375rem', { lineHeight: '1.6' }],
      },
      maxWidth: {
        content: '48rem',
      },
    },
  },
  plugins: [],
}
export default config
