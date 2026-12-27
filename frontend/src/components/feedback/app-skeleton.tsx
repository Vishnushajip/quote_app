import { cn } from '@/lib/cn';

export function AppSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-xl bg-border/60',
        className,
      )}
    />
  );
}
