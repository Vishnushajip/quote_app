'use client';

import { RefreshCw } from 'lucide-react';
import { AppButton } from '@/components/ui/app-button';
import { AppStrings } from '@/constants/app-strings';

interface AppRetryButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  label?: string;
}

export function AppRetryButton({
  onClick,
  isLoading = false,
  label = AppStrings.feedback.retryLabel,
}: AppRetryButtonProps) {
  return (
    <AppButton
      variant="secondary"
      size="sm"
      isLoading={isLoading}
      onClick={onClick}
      leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
    >
      {label}
    </AppButton>
  );
}
