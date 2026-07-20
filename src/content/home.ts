import type { HomeContent } from '@/types/content';

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'Now accepting new clients',
    headline: 'Therapy that\nfeels like home.',
    subheadline:
      'One-on-one, couples, and family sessions in a space built to feel calm, human, and unhurried — in Portland and online.',
    ctaText: 'Book a Free Consult',
    ctaLink: '#contact',
    secondaryCtaText: 'See Our Approach',
    secondaryCtaLink: '#approach',
  },
  intro: {
    eyebrow: 'What to expect',
    headline: 'Not clinical.\nNot performative.\nJust real conversation.',
    body: [
      'Bloom is a small practice built around one idea: therapy works best when it doesn’t feel like a waiting room. Warm light, unhurried pace, no jargon.',
      'We draw on evidence-based approaches — CBT, ACT, and attachment-based therapy — but every session is shaped around you, not a script.',
    ],
  },
  services: {
    eyebrow: 'How we can help',
    headline: 'Three ways to\nbegin the work.',
    items: [
      {
        num: '01',
        title: 'Individual Therapy',
        description: 'A one-on-one space to work through anxiety, burnout, grief, or big life transitions.',
        duration: '50 min',
        format: 'In-person or online',
        forWho: 'Adults & young adults',
        ctaText: 'Book this session',
        ctaLink: '#contact',
        accent: 'orange',
        illustration: 'leaf',
      },
      {
        num: '02',
        title: 'Couples Therapy',
        description: 'A guided session for partners to rebuild communication, trust, and connection — together.',
        duration: '75 min',
        format: 'In-person',
        forWho: 'Couples & partners',
        ctaText: 'Book this session',
        ctaLink: '#contact',
        accent: 'lilac',
        illustration: 'heart',
      },
      {
        num: '03',
        title: 'Family Therapy',
        description: 'A steady space for families navigating change, conflict, or a difficult transition.',
        duration: '60 min',
        format: 'In-person',
        forWho: 'Families & caregivers',
        ctaText: 'Book this session',
        ctaLink: '#contact',
        accent: 'mint',
        illustration: 'cloud',
      },
    ],
  },
  testimonial: {
    quote:
      'I walked in dreading it and walked out feeling like someone finally understood. It’s the one hour of my week that’s entirely mine.',
    name: 'Priya',
    role: 'Client since 2025',
  },
  faqTeaser: {
    eyebrow: 'Good to know',
    headline: 'Quick answers\nbefore you book.',
    items: [
      { question: 'Do you accept insurance?', answer: 'We’re in-network with several major plans and offer superbills for out-of-network reimbursement — ask us at your consult.' },
      { question: 'How soon can I get an appointment?', answer: 'Most new clients are seen within a week of their free consult call.' },
      { question: 'Is online therapy available?', answer: 'Yes — every individual session can be done in-person or via secure video, whichever fits your week.' },
    ],
  },
  booking: {
    eyebrow: 'Ready when you are',
    headline: 'Let’s find\nyour time.',
    subheadline: 'Pick a session type, a day, and a time that works — we’ll confirm by email within one business day.',
    sessionTypes: [
      { id: 'individual', label: 'Individual', duration: '50 min' },
      { id: 'couples', label: 'Couples', duration: '75 min' },
      { id: 'family', label: 'Family', duration: '60 min' },
    ],
  },
  schedulingWidget: {
    eyebrow: 'Prefer a live calendar?',
    headline: 'Schedule directly\nwith our calendar.',
    subheadline: 'See real-time openings and book instantly — no back-and-forth email needed.',
    note: 'Live scheduling calendar embeds here (Calendly, Cal.com, or Acuity).',
    ctaText: 'Pick a time above instead',
    ctaLink: '#contact',
  },
};
