'use client';

import { AlertCircle } from 'lucide-react';
import { AppButton } from '@/components/ui/app-button';
import { AppModal } from '@/components/ui/app-modal';
import { AppStrings } from '@/constants/app-strings';

interface AppErrorDialogProps {
  open: boolean;
  title?: string;
  message: string;
  details?: string[];
  onClose: () => void;
}

export function AppErrorDialog({
  open,
  title = AppStrings.feedback.createErrorTitle,
  message,
  details = [],
  onClose,
}: AppErrorDialogProps) {
  return (
    <AppModal open={open} onClose={onClose} title={title} maxWidthClass="max-w-md">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error-soft text-error border border-error-border">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-relaxed text-text-secondary">{message}</p>
          {details.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-error">
              {details.map((item, idx) => (
                <li key={`${idx}-${item}`}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <AppButton variant="secondary" onClick={onClose}>
          {AppStrings.feedback.closeLabel}
        </AppButton>
      </div>
    </AppModal>
  );
}
