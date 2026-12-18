/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        recessed: 'var(--bg-recessed)',
        ink: {
          primary: 'var(--ink-primary)',
          secondary: 'var(--ink-secondary)',
          muted: 'var(--ink-muted)',
        },
        line: {
          hairline: 'var(--border-hairline)',
          control: 'var(--border-control)',
        },
        accent: {
          ink: 'var(--accent-ink)',
          motif: 'var(--accent-motif)',
        },
        btn: {
          primary: 'var(--btn-primary-bg)',
          'primary-hover': 'var(--btn-primary-hover)',
          'primary-text': 'var(--btn-primary-text)',
        },
      },
      borderRadius: {
        control: '8px',
        panel: '12px',
      },
    },
  },
  plugins: [],
};
