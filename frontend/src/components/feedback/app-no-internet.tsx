'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { AppRetryButton } from '@/components/feedback/app-retry-button';
import { AppStrings } from '@/constants/app-strings';
import { AppTheme } from '@/theme/app-theme';

interface AppNoInternetProps {
  offline: boolean;
  onRetry: () => void;
  isRetrying?: boolean;
}

export function AppNoInternet({
  offline,
  onRetry,
  isRetrying = false,
}: AppNoInternetProps) {
  return (
    <AnimatePresence>
      {offline && (
        <motion.div
          role="status"
          aria-live="assertive"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: AppTheme.motion.durationFast }}
          className="mb-5 flex flex-col gap-3 rounded-2xl border border-warning-border bg-warning-soft px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                {AppStrings.feedback.offlineTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                {AppStrings.feedback.offlineMessage}
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <AppRetryButton onClick={onRetry} isLoading={isRetrying} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
