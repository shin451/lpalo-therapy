import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Outline Content Card — white fill, 2px black border, 40px radius, no
 * shadow. The signature outlined-card language.
 */
const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-lg border-2 border-charcoal-ink bg-snow p-8', className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export { Card };
