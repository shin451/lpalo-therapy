import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/button';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import type { SchedulingWidgetContent } from '@/types/content';

/**
 * Slot for a real third-party scheduler (Calendly / Cal.com / Acuity).
 * Renders the provider's inline embed when `embedUrl` is set (see
 * NEXT_PUBLIC_SCHEDULING_EMBED_URL in .env.local); otherwise falls back to a
 * styled placeholder so the section still looks intentional.
 */
export function SchedulingWidget({ widget, embedUrl }: { widget: SchedulingWidgetContent; embedUrl?: string }) {
  return (
    <section className="section-bloom">
      <Container>
        <header className="mx-auto mb-12 max-w-xl text-center">
          <span className="eyebrow-bloom mb-5 rounded-pill border-2 border-charcoal-ink bg-snow px-4 py-2">{widget.eyebrow}</span>
          <h2 className="mt-5 font-display text-heading leading-[1.09]">
            <ShoutHeadline text={widget.headline} />
          </h2>
          {widget.subheadline && <p className="mt-5 font-sans text-[1.0625rem] text-charcoal-ink">{widget.subheadline}</p>}
        </header>

        <div className="mx-auto max-w-3xl rounded-lg border-2 border-charcoal-ink bg-snow p-8 sm:p-10">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title="Book a session"
              loading="lazy"
              className="h-[700px] w-full rounded-sm border-2 border-charcoal-ink/15"
            />
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-sm border-2 border-dashed border-charcoal-ink/30 bg-peach-paper/40 p-10 text-center">
              <span className="text-4xl" aria-hidden>
                📅
              </span>
              <p className="max-w-sm font-sans text-body text-text-muted">{widget.note}</p>
              <Button asChild variant="ghost">
                <Link href={widget.ctaLink}>{widget.ctaText}</Link>
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
