import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import { Illustration } from '@/components/ui/illustrations';
import { Button } from '@/components/ui/button';
import type { ServiceCard, AccentColor } from '@/types/content';
import { cn } from '@/lib/utils';

const ACCENT_BG: Record<AccentColor, string> = {
  orange: 'bg-ember-orange',
  magenta: 'bg-magenta-pop',
  yellow: 'bg-sunbeam-yellow',
  mint: 'bg-mint-wash',
  blue: 'bg-powder-blue',
  lilac: 'bg-lilac-tint',
};

/** Flat Color Card grid — one vivid crayon fill per card, black text, no border. */
export function ServiceCards({
  id,
  eyebrow,
  headline,
  items,
}: {
  id?: string;
  eyebrow: string;
  headline: string;
  items: ServiceCard[];
}) {
  return (
    <section id={id} className="section-bloom">
      <Container>
        <header className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow-bloom mb-5 rounded-pill border-2 border-charcoal-ink bg-snow px-4 py-2">{eyebrow}</span>
          <h2 className="mt-5 font-display text-heading leading-[1.09]">
            <ShoutHeadline text={headline} />
          </h2>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((service, i) => (
            <article
              key={service.title}
              className={cn(
                'flex flex-col rounded-lg p-8',
                ACCENT_BG[service.accent],
                i % 2 === 1 && 'sm:rotate-1',
                i % 2 === 0 && 'sm:-rotate-1',
              )}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-[1.75rem] leading-none text-charcoal-ink">{service.num}</span>
                <Illustration name={service.illustration} className="h-10 w-10 text-charcoal-ink" />
              </div>
              <h3 className="mt-5 font-display text-heading-sm leading-[1.24] text-charcoal-ink">{service.title}</h3>
              <p className="mt-3 font-sans text-body text-charcoal-ink">{service.description}</p>
              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t-2 border-charcoal-ink/15 pt-5">
                {[['Length', service.duration], ['Format', service.format], ['For', service.forWho]].map(
                  ([label, value]) => (
                    <div key={label}>
                      <dt className="font-sans text-caption font-bold uppercase tracking-[0.1em] text-charcoal-ink/70">
                        {label}
                      </dt>
                      <dd className="mt-1 font-sans text-[0.9375rem] text-charcoal-ink">{value}</dd>
                    </div>
                  ),
                )}
              </dl>
              <div className="mt-6">
                <Button asChild size="sm" variant="ghost" className="bg-snow">
                  <Link href={service.ctaLink}>{service.ctaText}</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
