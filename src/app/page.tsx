import { Hero } from '@/components/sections/Hero';
import { Statement } from '@/components/sections/Statement';
import { ServiceCards } from '@/components/sections/ServiceCards';
import { Testimonial } from '@/components/sections/Testimonial';
import { BookingSection } from '@/components/sections/BookingSection';
import { SchedulingWidget } from '@/components/sections/SchedulingWidget';

import { SectionDivider } from '@/components/layout/SectionDivider';
import { Container } from '@/components/layout/Container';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { ShoutHeadline } from '@/components/ui/shout-headline';
import { homeContent as c } from '@/content/home';
import { SCHEDULING_EMBED_URL } from '@/lib/constants';

export default function HomePage() {
  return (
    <>
      <Hero hero={c.hero} />

      <SectionDivider tone="yellow" />

      <Statement
        id="about"
        eyebrow={c.intro.eyebrow}
        headline={c.intro.headline}
        body={c.intro.body}
        illustration="spiral"
      />

      <ServiceCards id="approach" eyebrow={c.services.eyebrow} headline={c.services.headline} items={c.services.items} />

      <Testimonial data={c.testimonial} />

      <SectionDivider tone="mint" />

      <section id="faqs" className="section-bloom">
        <Container>
          <header className="mx-auto mb-10 max-w-xl text-center">
            <span className="eyebrow-bloom mb-5 rounded-pill border-2 border-charcoal-ink bg-snow px-4 py-2">
              {c.faqTeaser.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-heading leading-[1.09]">
              <ShoutHeadline text={c.faqTeaser.headline} />
            </h2>
          </header>
          <div className="mx-auto max-w-2xl">
            <Accordion type="single" collapsible>
              {c.faqTeaser.items.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Container>
      </section>

      <BookingSection booking={c.booking} />

      <SchedulingWidget widget={c.schedulingWidget} embedUrl={SCHEDULING_EMBED_URL} />

    </>
  );
}
