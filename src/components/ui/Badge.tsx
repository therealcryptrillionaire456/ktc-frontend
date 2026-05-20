import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Badge = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { variant?: 'coral' | 'yellow' | 'teal' }>(
  ({ className, variant = 'teal', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-coral/10 text-coral': variant === 'coral',
          'bg-yellow/20 text-yellow-800': variant === 'yellow',
          'bg-teal/10 text-teal': variant === 'teal',
        },
        className
      )}
      {...props}
    />
  )
);
Badge.displayName = 'Badge';
export { Badge };