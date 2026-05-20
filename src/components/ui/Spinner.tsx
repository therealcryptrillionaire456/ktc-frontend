import { cn } from '@/lib/utils';

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('animate-spin rounded-full h-8 w-8 border-2 border-coral border-t-transparent', className)} />
  );
}