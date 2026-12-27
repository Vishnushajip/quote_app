import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { AppFonts } from '@/theme/app-fonts';

type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error';

interface AppBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-secondary-soft text-text-secondary border-border',
  primary: 'bg-primary-soft text-primary border-primary-border',
  success: 'bg-success-soft text-success border-success-border',
  warning: 'bg-warning-soft text-warning border-warning-border',
  error: 'bg-error-soft text-error border-error-border',
};

export function AppBadge({
  children,
  tone = 'neutral',
  icon,
  className,
}: AppBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 whitespace-nowrap',
        AppFonts.styles.badge,
        TONE_CLASSES[tone],
        className,
      )}
    >
      {icon && <span className="shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
