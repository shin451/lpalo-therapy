import { Container } from '@/components/layout/Container';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import { Illustration } from '@/components/ui/illustrations';
import type { IllustrationName } from '@/types/content';
import { cn } from '@/lib/utils';

interface StatementProps {
  id?: string;
  eyebrow: string;
  headline: string;
  body?: string[];
  illustration?: IllustrationName;
  className?: string;
  children?: React.ReactNode;
}

/** Repeating editorial unit: eyebrow pill → slab-serif statement → body copy. */
export function Statement({ id, eyebrow, headline, body, illustration, className, children }: StatementProps) {
  return (
    <section id={id} className={cn('section-bloom', className)}>
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div>
            <span className="eyebrow-bloom mb-5 rounded-pill border-2 border-charcoal-ink bg-snow px-4 py-2">{eyebrow}</span>
            <h2 className="mt-5 max-w-3xl font-display text-heading leading-[1.09]">
              <ShoutHeadline text={headline} />
            </h2>
            {body?.map((p, i) => (
              <p key={i} className="mt-5 max-w-prose font-sans text-[1.0625rem] leading-[1.6] text-charcoal-ink">
                {p}
              </p>
            ))}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {illustration && (
            <div className="hidden shrink-0 md:block">
              <Illustration name={illustration} className="h-28 w-28 opacity-80" rotate={-6} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
