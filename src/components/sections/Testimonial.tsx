import { Container } from '@/components/layout/Container';
import type { Testimonial as TestimonialType } from '@/types/content';

/** Tilted Content Card — white card rotated a few degrees, mint offset behind it. */
export function Testimonial({ data }: { data: TestimonialType }) {
  return (
    <section className="section-bloom">
      <Container>
        <div className="relative mx-auto max-w-2xl">
          <div aria-hidden className="absolute inset-0 -rotate-2 rounded-lg bg-mint-wash" />
          <figure className="relative rotate-1 rounded-lg border-2 border-charcoal-ink bg-snow p-8 text-center sm:p-10">
            <span aria-hidden className="font-display text-5xl leading-none text-ember-orange">
              &ldquo;
            </span>
            <blockquote className="mt-2 font-display text-heading-sm leading-[1.24] text-charcoal-ink">
              {data.quote}
            </blockquote>
            <figcaption className="mt-6 font-sans text-[0.9375rem] font-bold uppercase tracking-[0.08em] text-charcoal-ink">
              {data.name} <span className="font-medium normal-case tracking-normal text-text-muted">— {data.role}</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
