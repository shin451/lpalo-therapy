import * as React from 'react';
import { cn } from '@/lib/utils';

/** Centres content at 1200px with responsive gutters. */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('container-bloom', className)} {...props} />;
}
