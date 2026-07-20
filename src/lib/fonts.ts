import { Alfa_Slab_One, Manrope } from 'next/font/google';

const alfaSlabOne = Alfa_Slab_One({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-alfa-slab-one',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const fontClasses = `${alfaSlabOne.variable} ${manrope.variable}`;
