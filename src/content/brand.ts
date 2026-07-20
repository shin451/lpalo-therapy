import type { Brand } from '@/types/content';

/** Canonical Bloom Therapy design tokens — matches globals.css exactly (Lpalo style reference). */
export const brand: Brand = {
  colors: {
    peachPaper:    '#f6e0db', // --color-peach-paper — page canvas
    charcoalInk:   '#000000', // --color-charcoal-ink — text, borders
    snow:          '#ffffff', // --color-snow — card surfaces
    emberOrange:   '#ef724f', // --color-ember-orange — primary accent
    magentaPop:    '#981082', // --color-magenta-pop — bold accent
    sunbeamYellow: '#e7db4c', // --color-sunbeam-yellow — highlight wash
    mintWash:      '#ace2df', // --color-mint-wash — soft accent
    powderBlue:    '#84bfff', // --color-powder-blue — illustration wash
    lilacTint:     '#e69dff', // --color-lilac-tint — soft accent
    limeZest:      '#6ed311', // --color-lime-zest — punctuation
    cobaltSpark:   '#5196ff', // --color-cobalt-spark — illustration accent
  },
  fonts: {
    display: "'Alfa Slab One', ui-sans-serif, system-ui, sans-serif",
    sans:    "'Manrope', ui-sans-serif, system-ui, sans-serif",
  },
  radius: {
    pill:  '47px',
    card:  '40px',
    small: '10px',
  },
  maxWidth: '1200px',
};
