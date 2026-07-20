// ─── Content Types ──────────────────────────────────────────────────────────
// Every content file imports its shape from here.

// ── Brand ────────────────────────────────────────────────────────────────────
export interface BrandColors {
  peachPaper: string;
  charcoalInk: string;
  snow: string;
  emberOrange: string;
  magentaPop: string;
  sunbeamYellow: string;
  mintWash: string;
  powderBlue: string;
  lilacTint: string;
  limeZest: string;
  cobaltSpark: string;
}

export interface Brand {
  colors: BrandColors;
  fonts: { display: string; sans: string };
  radius: { pill: string; card: string; small: string };
  maxWidth: string;
}

// ── Global / chrome ───────────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface GlobalContent {
  siteName: string;
  logo: string;
  navItems: NavItem[];
  ctaButton: { label: string; href: string };
  footer: {
    address: string[];
    email: string;
    phone: string;
    columns: FooterColumn[];
    copyright: string;
  };
  socials: SocialLink[];
}

// ── Shared section shapes ──────────────────────────────────────────────────────
/** Illustration key — maps to a named SVG in components/ui/illustrations.tsx */
export type IllustrationName =
  | 'leaf' | 'heart' | 'cloud' | 'chat' | 'sun' | 'spiral' | 'star' | 'wave';

/** A headline string may carry manual line breaks via \n — no italics/colour per Lpalo rules. */
export type ShoutHeadline = string;

export interface EyebrowStatement {
  eyebrow: string;
  headline: ShoutHeadline;
  body?: string[];
}

export interface HeroContent {
  eyebrow?: string;
  headline: ShoutHeadline;
  subheadline?: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export type AccentColor = 'orange' | 'magenta' | 'yellow' | 'mint' | 'blue' | 'lilac';

export interface ServiceCard {
  num: string;
  title: string;
  description: string;
  duration: string;
  format: string;
  forWho: string;
  ctaText: string;
  ctaLink: string;
  accent: AccentColor;
  illustration: IllustrationName;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SessionType {
  id: string;
  label: string;
  duration: string;
}

export interface BookingContent {
  eyebrow: string;
  headline: ShoutHeadline;
  subheadline?: string;
  sessionTypes: SessionType[];
}

export interface SchedulingWidgetContent {
  eyebrow: string;
  headline: ShoutHeadline;
  subheadline?: string;
  note: string;
  ctaText: string;
  ctaLink: string;
}

// ── Page content ───────────────────────────────────────────────────────────────
export interface HomeContent {
  hero: HeroContent;
  intro: EyebrowStatement;
  services: { eyebrow: string; headline: ShoutHeadline; items: ServiceCard[] };
  testimonial: Testimonial;
  faqTeaser: { eyebrow: string; headline: ShoutHeadline; items: FaqItem[] };
  booking: BookingContent;
  schedulingWidget: SchedulingWidgetContent;
}
