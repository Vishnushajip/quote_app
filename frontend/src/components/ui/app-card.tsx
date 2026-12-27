import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface AppCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md';
}

export function AppCard({
  children,
  interactive = false,
  padding = 'md',
  className,
  ...props
}: AppCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-surface shadow-[var(--shadow-sm)]',
        padding === 'sm' && 'p-4',
        padding === 'md' && 'p-5 sm:p-6',
        interactive &&
          'transition-all duration-200 hover:border-border-strong hover:shadow-[var(--shadow-md)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
