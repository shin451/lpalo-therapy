import { cn } from '@/lib/utils';

/**
 * Renders a headline with manual line breaks (`\n`) as separate lines — the
 * Lpalo "shout rhythm." No italic/colour accent on display headlines: "the
 * slab-serif weight alone carries impact."
 */
export function ShoutHeadline({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={cn('block', className)}>
          {line}
        </span>
      ))}
    </>
  );
}
