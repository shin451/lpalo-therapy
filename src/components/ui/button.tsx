import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Lpalo — pill-shaped, black-bordered actions. No solid-colour "Buy now"
 * button; primary actions are white-on-black-border pills or ghost pills on
 * colour cards (Don'ts §"Don't add a traditional CTA button...").
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill border-2 border-charcoal-ink font-sans text-body font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-snow text-charcoal-ink hover:bg-charcoal-ink hover:text-snow',
        ghost:   'bg-transparent text-charcoal-ink hover:bg-charcoal-ink/10',
        onDark:  'bg-peach-paper text-charcoal-ink hover:bg-snow',
        link:    'border-0 rounded-none px-0 font-bold underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-5 py-[10px] text-[0.9375rem]',
        sm:      'px-4 py-2 text-[0.8125rem]',
        link:    'p-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const resolvedSize = variant === 'link' ? 'link' : size;
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size: resolvedSize, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
