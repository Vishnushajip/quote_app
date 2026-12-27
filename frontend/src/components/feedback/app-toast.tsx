'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';
import { AppIconButton } from '@/components/ui/app-icon-button';
import { AppStrings } from '@/constants/app-strings';
import { cn } from '@/lib/cn';
import { AppTheme } from '@/theme/app-theme';

export interface ToastMessage {
  id: string;
  tone: 'success' | 'error';
  message: string;
}

interface AppToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function AppToast({ toast, onDismiss }: AppToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm justify-end px-4 sm:bottom-6 sm:right-6 sm:px-0"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={AppTheme.motion.spring}
            className={cn(
              'pointer-events-auto flex w-full items-center gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-[var(--shadow-lg)]',
              toast.tone === 'success'
                ? 'border-success-border'
                : 'border-error-border',
            )}
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-error" />
            )}
            <p className="flex-1 text-sm font-medium text-text-primary">
              {toast.message}
            </p>
            <AppIconButton
              label={AppStrings.feedback.closeLabel}
              onClick={onDismiss}
              size="sm"
              className="h-7 w-7"
            >
              <X className="h-3.5 w-3.5" />
            </AppIconButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
