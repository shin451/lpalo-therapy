import { cn } from '@/lib/utils';

interface LogoProps {
  tone?: 'ink' | 'cream';
  className?: string;
}

/** "Bloom" wordmark in Alfa Slab One with a single ember-orange punctuation dot. */
export function Logo({ tone = 'ink', className }: LogoProps) {
  return (
    <span
      className={cn(
        'font-display text-[1.375rem] leading-none',
        tone === 'ink' ? 'text-charcoal-ink' : 'text-peach-paper',
        className,
      )}
    >
      Bloom<span className="text-ember-orange">.</span>
    </span>
  );
}
