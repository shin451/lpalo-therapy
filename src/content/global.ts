import type { GlobalContent } from '@/types/content';

export const globalContent: GlobalContent = {
  siteName: 'Bloom Therapy',
  logo: 'Bloom Therapy',
  navItems: [
    { label: 'About', href: '#about' },
    { label: 'Approach', href: '#approach' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaButton: { label: 'Book a Session', href: '#contact' },
  footer: {
    address: ['1420 SE Willow Lane, Suite 3', 'Portland, OR 97214'],
    email: 'hello@bloom.therapy',
    phone: '+1 (503) 555-0142',
    columns: [
      {
        heading: 'Explore',
        links: [
          { label: 'Our Approach', href: '#approach' },
          { label: 'FAQs', href: '#faqs' },
          { label: 'Book a Session', href: '#contact' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About Us', href: '#about' },
          { label: 'Contact', href: '#contact' },
        ],
      },
    ],
    copyright: '© 2026 Bloom Therapy, PLLC. All rights reserved.',
  },
  socials: [
    { platform: 'Instagram', url: 'https://instagram.com' },
    { platform: 'LinkedIn', url: 'https://linkedin.com' },
    { platform: 'Facebook', url: 'https://facebook.com' },
  ],
};
