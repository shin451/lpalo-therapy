'use client';

import * as React from 'react';
import Link from 'next/link';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/button';
import type { NavItem } from '@/types/content';

interface NavbarProps {
  items: NavItem[];
  logo: string;
  ctaButton: { label: string; href: string };
}

export function Navbar({ items, ctaButton }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-peach-paper">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Bloom Therapy — home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-2 min-[900px]:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-pill border-2 border-charcoal-ink bg-snow px-5 py-[10px] font-sans text-[0.875rem] font-medium text-charcoal-ink transition-colors hover:bg-sunbeam-yellow"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden min-[900px]:inline-flex">
            <Link href={ctaButton.href}>{ctaButton.label}</Link>
          </Button>
          <MobileMenu items={items} ctaButton={ctaButton} />
        </div>
      </Container>
    </header>
  );
}
