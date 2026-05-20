import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Avatar = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement> & { src?: string; alt?: string }>(
  ({ className, src, alt, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('relative inline-block', className)}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt || 'Avatar'}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-coral to-yellow flex items-center justify-center text-white font-semibold">
            {(alt || 'U').charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    );
  }
);
Avatar.displayName = 'Avatar';
export { Avatar };