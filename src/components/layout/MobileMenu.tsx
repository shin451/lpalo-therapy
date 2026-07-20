'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetClose } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/ui/Logo';
import type { NavItem } from '@/types/content';

interface MobileMenuProps {
  items: NavItem[];
  ctaButton: { label: string; href: string };
}

/** Hamburger → full-screen peach-paper drawer with large slab-serif links. Shown below 900px. */
export function MobileMenu({ items, ctaButton }: MobileMenuProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="flex h-11 w-11 items-center justify-center rounded-pill border-2 border-charcoal-ink text-charcoal-ink min-[900px]:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent title="Navigation">
        <Logo />
        <nav className="mt-16 flex flex-col gap-5">
          {items.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link href={item.href} className="font-display text-heading-sm text-charcoal-ink">
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto pt-10">
          <SheetClose asChild>
            <Button asChild>
              <Link href={ctaButton.href}>{ctaButton.label}</Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
