import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface AppResponsiveGridProps {
  children: ReactNode;
  className?: string;
}

export function AppResponsiveGrid({
  children,
  className,
}: AppResponsiveGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-2',
        className,
      )}
    >
      {children}
    </div>
  );
}
