import * as React from 'react';
import { cn } from '@/lib/utils';

/** White fill, 2px black border, 10px radius (small token), Manrope body. */
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'w-full rounded-sm border-2 border-charcoal-ink bg-snow px-4 py-3 font-sans text-body text-charcoal-ink outline-none transition-colors placeholder:text-text-muted focus:border-ember-orange',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export { Input };
