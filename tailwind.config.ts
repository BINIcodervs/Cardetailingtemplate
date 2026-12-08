import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('--c-bg'),
        surface: token('--c-surface'),
        line: token('--c-hairline'),
        ink: token('--c-text'),
        muted: token('--c-muted'),
        accent: token('--c-accent'),
        'on-accent': token('--c-on-accent'),
        paper: token('--c-light'),
        'paper-ink': token('--c-light-text'),
        'paper-muted': token('--c-light-muted'),
        'paper-line': token('--c-light-hairline'),
        'accent-paper': token('--c-accent-on-light'),
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // 8px rhythm: every line-height is a multiple of 8 (or 4 for small UI text).
        micro: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
        small: ['0.875rem', { lineHeight: '1.5rem' }],
        body: ['1rem', { lineHeight: '1.625rem' }],
        lead: ['1.125rem', { lineHeight: '1.75rem' }],
        h4: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        h3: ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.015em' }],
        h2: ['clamp(2rem, 1.4rem + 2.2vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        h1: ['clamp(2.5rem, 1.5rem + 4vw, 4.75rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
      },
      maxWidth: { page: '1280px' },
      borderRadius: { DEFAULT: '4px', sm: '2px', md: '6px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
      transitionDuration: { 150: '150ms', 200: '200ms', 250: '250ms' },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // Styles for elements placed inside the light "paper" section.
      addVariant('on-paper', '.on-paper &');
    }),
  ],
} satisfies Config;
