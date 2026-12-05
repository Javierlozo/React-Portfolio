/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        burtons: 'burtons',
      },
      colors: {
        // The neutral ramp. Overrides Tailwind's blue-leaning gray so the
        // hundreds of raw gray-* classes on inner pages sit on the same
        // graphite as the tokens in globals.css.
        gray: {
          50: '#F6F7F8',
          100: '#EEEFF1',
          200: '#E2E4E7',
          300: '#CDD0D5',
          400: '#A0A4AC',
          500: '#747983',
          600: '#575C66',
          700: '#3F434B',
          800: '#2A2D33',
          900: '#1B1D21',
          950: '#111214',
        },
        surface: {
          DEFAULT: 'var(--bg)',
          elevated: 'var(--bg-elev)',
          card: 'var(--card)',
        },
        content: {
          DEFAULT: 'var(--text-primary)',
          muted: 'var(--text-muted)',
          subtle: 'var(--text-subtle)',
        },
        // Logo orange, the only accent. 400 is the logo dot itself. The
        // numeric ramp is for tints and callouts; DEFAULT follows the theme.
        accent: {
          50: '#FDF5EB',
          100: '#FBE8D1',
          200: '#F6CF9F',
          300: '#EFB46C',
          400: '#E39840',
          500: '#CC7F25',
          600: '#A65E0A',
          700: '#874B0B',
          800: '#6B3C0E',
          900: '#57320F',
          950: '#321A06',
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          warm: 'var(--accent-warm)',
          'warm-soft': 'var(--accent-warm-soft)',
          'warm-border': 'var(--accent-warm-border)',
        },
        divider: 'var(--border)',
        link: {
          DEFAULT: 'var(--link)',
          hover: 'var(--link-hover)',
        },
      },
      maxWidth: {
        measure: 'var(--measure-narrow)',
        'measure-wide': 'var(--measure-wide)',
        'measure-page': 'var(--measure-page)',
      },
      zIndex: {
        nav: '100',
        modal: '200',
        toast: '300',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      keyframes: {
        'clip-reveal': {
          from: { clipPath: 'inset(0 0 100% 0)' },
          to: { clipPath: 'inset(0 0 0% 0)' },
        },
      },
      animation: {
        'clip-reveal': 'clip-reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
