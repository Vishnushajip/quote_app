import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { AppTheme } from '@/theme/app-theme';

interface AppContainerProps {
  children: ReactNode;
  className?: string;
}

export function AppContainer({ children, className }: AppContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-7xl',
        AppTheme.spacing.containerX,
        className,
      )}
    >
      {children}
    </div>
  );
}
