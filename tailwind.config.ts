import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Primitive tokens (Lpalo crayon-box palette) ─────────────────
        'peach-paper':    'var(--color-peach-paper)',
        'charcoal-ink':   'var(--color-charcoal-ink)',
        snow:             'var(--color-snow)',
        'ember-orange':   'var(--color-ember-orange)',
        'magenta-pop':    'var(--color-magenta-pop)',
        'sunbeam-yellow': 'var(--color-sunbeam-yellow)',
        'mint-wash':      'var(--color-mint-wash)',
        'powder-blue':    'var(--color-powder-blue)',
        'lilac-tint':     'var(--color-lilac-tint)',
        'lime-zest':      'var(--color-lime-zest)',
        'cobalt-spark':   'var(--color-cobalt-spark)',

        // ── Semantic tokens ──────────────────────────────────────────────
        'surface-canvas': 'var(--surface-canvas)',
        'surface-card':   'var(--surface-card)',
        'text-primary':   'var(--text-primary)',
        'text-on-dark':   'var(--text-on-dark)',
        'text-muted':     'var(--text-muted)',

        // ── shadcn/ui semantic aliases ───────────────────────────────────
        background: 'var(--surface-canvas)',
        foreground: 'var(--text-primary)',
        border:     'var(--border-ink)',
        input:      'var(--border-ink)',
        ring:       'var(--focus-ring)',
        primary: {
          DEFAULT:    'var(--color-charcoal-ink)',
          foreground: 'var(--color-snow)',
        },
        secondary: {
          DEFAULT:    'var(--color-mint-wash)',
          foreground: 'var(--color-charcoal-ink)',
        },
        muted: {
          DEFAULT:    'var(--color-peach-paper)',
          foreground: 'var(--text-muted)',
        },
        accent: {
          DEFAULT:    'var(--color-ember-orange)',
          foreground: 'var(--color-snow)',
        },
      },
      fontFamily: {
        display: 'var(--font-alfa-slab-one)',
        sans:    'var(--font-manrope)',
      },
      fontSize: {
        caption:      ['0.75rem',  { lineHeight: '1.5' }],
        body:         ['1rem',     { lineHeight: '1.6' }],
        'heading-sm': ['1.5625rem', { lineHeight: '1.24' }],
        subheading:   ['2.125rem', { lineHeight: '1.16' }],
        heading:      ['2.875rem', { lineHeight: '1.09' }],
        'heading-lg': ['3.125rem', { lineHeight: '1.12' }],
        display:      ['clamp(3.5rem, 9vw, 7.5rem)', { lineHeight: '1' }],
      },
      maxWidth: {
        content: '1200px',
        prose:   '62ch',
      },
      // Only non-colliding Lpalo tokens — 4/8/10/16/20/24/40/80 are left to
      // Tailwind's default scale (which already lines up with card padding
      // etc.); redefining them here would shrink every existing p-8/h-16/...
      // utility down to a literal single-digit pixel value.
      spacing: {
        13: '13px',
        15: '15px',
        17: '17px',
        25: '25px',
        27: '27px',
        30: '30px',
        38: '38px',
        46: '46px',
      },
      borderRadius: {
        none: '0px',
        sm:   '10px',
        md:   '10px',
        lg:   '40px',
        xl:   '47px',
        pill: '47px',
        full: '999px',
      },
      borderWidth: {
        DEFAULT: '2px',
        3: '3px',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to:   { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to:   { height: '0' },
        },
      },
      animation: {
        'fade-up':        'fade-up 0.5s ease both',
        'accordion-down': 'accordion-down 0.25s ease-out',
        'accordion-up':   'accordion-up 0.25s ease-out',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
