/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Editorial palette driven by RGB CSS variables for light/dark + opacity modifier support
        paper: 'rgb(var(--rgb-paper) / <alpha-value>)',
        ink: 'rgb(var(--rgb-ink) / <alpha-value>)',
        accent: '#D9381E',
        'accent-dark': '#B02E18',
        muted: 'rgb(var(--rgb-muted) / <alpha-value>)',
        border: 'rgb(var(--rgb-border) / <alpha-value>)',
        // Explicit dark mode tokens
        'dark-bg': '#0E0E0E',
        'dark-surface': '#1A1A18',
        'dark-border': '#2A2A27',
        'dark-text': '#EAE8E3',
        'dark-muted': '#8A8884',
      },
      fontFamily: {
        serif: ['Newsreader', 'Source Serif 4', 'Georgia', 'serif'],
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'display-md': ['2.5rem', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body-md': ['1rem', { lineHeight: '1.75' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.6' }],
        'meta': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.08em' }],
        'meta-sm': ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.1em' }],
      },
      spacing: {
        'reading': '65ch',
      },
      maxWidth: {
        'reading': '65ch',
        'magazine': '1440px',
      },
      gridTemplateColumns: {
        'magazine': '1fr 1fr 1fr 320px',
        'feature': '1.618fr 1fr',
        'article': '240px 65ch 1fr',
      },
      animation: {
        'progress': 'progress linear',
        'fadeIn': 'fadeIn 0.4s ease-out',
        'slideUp': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        progress: {
          from: { width: '0%' },
          to: { width: '100%' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      typography: (theme) => ({
        editorial: {
          css: {
            '--tw-prose-body': theme('colors.ink'),
            '--tw-prose-headings': theme('colors.ink'),
            '--tw-prose-lead': theme('colors.muted'),
            '--tw-prose-links': theme('colors.accent'),
            '--tw-prose-bold': theme('colors.ink'),
            '--tw-prose-counters': theme('colors.muted'),
            '--tw-prose-bullets': theme('colors.accent'),
            '--tw-prose-hr': theme('colors.border'),
            '--tw-prose-quotes': theme('colors.ink'),
            '--tw-prose-quote-borders': theme('colors.accent'),
            '--tw-prose-captions': theme('colors.muted'),
            '--tw-prose-code': theme('colors.ink'),
            '--tw-prose-pre-code': theme('colors.dark-text'),
            '--tw-prose-pre-bg': '#1A1A18',
            '--tw-prose-th-borders': theme('colors.border'),
            '--tw-prose-td-borders': theme('colors.border'),
          },
        },
      }),
    },
  },
  plugins: [],
}

