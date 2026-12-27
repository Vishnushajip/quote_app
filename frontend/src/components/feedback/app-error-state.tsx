'use client';

import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { AppRetryButton } from '@/components/feedback/app-retry-button';
import { AppStrings } from '@/constants/app-strings';
import { AppTheme } from '@/theme/app-theme';

interface AppErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  isRetrying?: boolean;
}

export function AppErrorState({
  title = AppStrings.feedback.loadErrorTitle,
  message,
  onRetry,
  isRetrying = false,
}: AppErrorStateProps) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: AppTheme.motion.durationBase, ease: AppTheme.motion.easeOut }}
      className="flex flex-col items-center justify-center rounded-2xl border border-error-border bg-error-soft/60 px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-error-soft text-error border border-error-border">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-text-secondary">
        {message}
      </p>
      {onRetry && (
        <div className="mt-5">
          <AppRetryButton onClick={onRetry} isLoading={isRetrying} />
        </div>
      )}
    </motion.div>
  );
}
