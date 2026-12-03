/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bp: {
          canvas: 'var(--bp-canvas)',
          surface: 'var(--bp-surface)',
          'surface-alt': 'var(--bp-surface-alt)',
          stage: 'var(--bp-stage)',
          border: 'var(--bp-border)',
          'border-strong': 'var(--bp-border-strong)',
          ink: 'var(--bp-ink)',
          muted: 'var(--bp-ink-muted)',
          subtle: 'var(--bp-ink-subtle)',
          primary: 'var(--bp-primary)',
          brass: 'var(--bp-brass)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
