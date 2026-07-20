import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/button';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import { IllustrationScatter } from '@/components/ui/illustrations';
import type { HeroContent } from '@/types/content';

export function Hero({ hero }: { hero: HeroContent }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-20">
      <IllustrationScatter
        items={[
          { name: 'leaf', className: 'absolute left-[4%] top-[12%] h-16 w-16 opacity-70 sm:h-20 sm:w-20', rotate: -12 },
          { name: 'cloud', className: 'absolute right-[6%] top-[8%] h-14 w-14 opacity-70 sm:h-20 sm:w-20', rotate: 6 },
          { name: 'heart', className: 'absolute left-[8%] bottom-[10%] h-12 w-12 opacity-70 sm:h-16 sm:w-16', rotate: 8 },
          { name: 'sun', className: 'absolute right-[8%] bottom-[14%] h-16 w-16 opacity-70 sm:h-20 sm:w-20', rotate: -6 },
          { name: 'star', className: 'absolute left-[20%] top-[2%] h-8 w-8 opacity-60 sm:h-10 sm:w-10', rotate: 15 },
          { name: 'wave', className: 'absolute right-[18%] bottom-[4%] h-10 w-14 opacity-60', rotate: -4 },
        ]}
      />
      <Container className="relative flex flex-col items-center text-center">
        {hero.eyebrow && (
          <span className="mb-6 rounded-pill border-2 border-charcoal-ink bg-snow px-5 py-[10px] font-sans text-[0.8125rem] font-bold uppercase tracking-[0.1em]">
            {hero.eyebrow}
          </span>
        )}
        <h1 className="max-w-4xl font-display text-[2.75rem] leading-[1.09] sm:text-heading-lg sm:leading-[1.12] md:text-display">
          <ShoutHeadline text={hero.headline} />
        </h1>
        {hero.subheadline && (
          <p className="mt-8 max-w-xl font-sans text-[1.125rem] leading-[1.6] text-charcoal-ink">{hero.subheadline}</p>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild>
            <Link href={hero.ctaLink}>{hero.ctaText}</Link>
          </Button>
          {hero.secondaryCtaText && hero.secondaryCtaLink && (
            <Button asChild variant="ghost">
              <Link href={hero.secondaryCtaLink}>{hero.secondaryCtaText}</Link>
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
