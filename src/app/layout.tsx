import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { globalContent } from '@/content/global';
import { fontClasses } from '@/lib/fonts';
import { buildMetadata } from '@/lib/seo';
import '@/styles/globals.css';

export const metadata: Metadata = buildMetadata({
  title: 'Therapy in Portland & Online',
  description:
    'Bloom Therapy is a warm, human practice in Portland offering individual, couples, and family therapy — in person and online.',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body className="bg-surface-canvas">
        <Navbar items={globalContent.navItems} logo={globalContent.logo} ctaButton={globalContent.ctaButton} />
        <main>{children}</main>
        <Footer content={globalContent.footer} socials={globalContent.socials} />
      </body>
    </html>
  );
}
