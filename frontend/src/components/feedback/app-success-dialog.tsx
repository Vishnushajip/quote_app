'use client';

import { CheckCircle2 } from 'lucide-react';
import { AppButton } from '@/components/ui/app-button';
import { AppModal } from '@/components/ui/app-modal';
import { AppStrings } from '@/constants/app-strings';

interface AppSuccessDialogProps {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
}

export function AppSuccessDialog({
  open,
  title = AppStrings.feedback.createSuccessTitle,
  message,
  onClose,
}: AppSuccessDialogProps) {
  return (
    <AppModal open={open} onClose={onClose} title={title} maxWidthClass="max-w-sm">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success border border-success-border">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="mt-3.5 text-sm leading-relaxed text-text-secondary">
          {message}
        </p>
        <div className="mt-6 w-full">
          <AppButton fullWidth onClick={onClose}>
            {AppStrings.feedback.dismissLabel}
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
}
