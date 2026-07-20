import { cn } from '@/lib/utils';

const TONE_CLASS = {
  orange: 'bg-ember-orange',
  mint: 'bg-mint-wash',
  yellow: 'bg-sunbeam-yellow',
  lilac: 'bg-lilac-tint',
} as const;

/** Wide, thin band of flat colour — pure rhythm, no text (Lpalo "Section Divider"). */
export function SectionDivider({ tone = 'orange' }: { tone?: keyof typeof TONE_CLASS }) {
  return <div aria-hidden className={cn('h-16 w-full sm:h-20', TONE_CLASS[tone])} />;
}
