import Link from 'next/link';
import { Container } from './Container';
import { Logo } from '@/components/ui/Logo';
import type { GlobalContent } from '@/types/content';

export function Footer({ content, socials }: {
  content: GlobalContent['footer'];
  socials: GlobalContent['socials'];
}) {
  return (
    <footer className="bg-peach-paper pb-10 pt-16 sm:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Link href="/" aria-label="Bloom Therapy — home">
              <Logo />
            </Link>
            <address className="not-italic space-y-1 font-sans text-body text-charcoal-ink">
              {content.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2">
                <a href={`mailto:${content.email}`} className="hover:underline">
                  {content.email}
                </a>
              </p>
              <p>
                <a href={`tel:${content.phone.replace(/\s/g, '')}`} className="hover:underline">
                  {content.phone}
                </a>
              </p>
            </address>
            <div className="flex gap-4 font-sans text-caption font-bold uppercase tracking-[0.1em] text-charcoal-ink">
              {socials.map((social) => (
                <a key={social.platform} href={social.url} target="_blank" rel="noreferrer noopener" className="hover:underline">
                  {social.platform}
                </a>
              ))}
            </div>
          </div>

          {content.columns.map((col) => (
            <div key={col.heading}>
              <h4 className="eyebrow-bloom mb-4">{col.heading}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="font-sans text-body text-charcoal-ink hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-14 text-center font-sans text-caption text-text-muted">{content.copyright}</p>
      </Container>
    </footer>
  );
}
