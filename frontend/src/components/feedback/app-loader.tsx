'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface AppLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'primary' | 'light';
  label?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'h-4 w-4', dot: 'h-1.5 w-1.5' },
  md: { box: 'h-7 w-7', dot: 'h-2.5 w-2.5' },
  lg: { box: 'h-11 w-11', dot: 'h-3.5 w-3.5' },
} as const;

export function AppLoader({
  size = 'md',
  tone = 'primary',
  label,
  className,
}: AppLoaderProps) {
  const dims = SIZE_MAP[size];
  const colorClass = tone === 'light' ? 'bg-primary-foreground' : 'bg-primary';
  const ringClass =
    tone === 'light'
      ? 'border-primary-foreground/30'
      : 'border-primary/25';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label ?? 'Loading'}
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <span className={cn('relative inline-flex items-center justify-center', dims.box)}>
        <motion.span
          className={cn('absolute inset-0 rounded-[32%] border-2', ringClass)}
          animate={{ rotate: [0, 90, 180], scale: [1, 0.9, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className={cn('rounded-full', dims.dot, colorClass)}
          animate={{ scale: [0.75, 1.15, 0.75], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      {label ? (
        <span
          className={cn(
            'text-sm font-medium',
            tone === 'light' ? 'text-primary-foreground' : 'text-text-secondary',
          )}
        >
          {label}
        </span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );
}
