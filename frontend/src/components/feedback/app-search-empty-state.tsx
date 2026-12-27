'use client';

import { SearchX } from 'lucide-react';
import { AppEmptyState } from '@/components/feedback/app-empty-state';
import { AppButton } from '@/components/ui/app-button';
import { AppStrings } from '@/constants/app-strings';

interface AppSearchEmptyStateProps {
  onClear: () => void;
}

export function AppSearchEmptyState({ onClear }: AppSearchEmptyStateProps) {
  return (
    <AppEmptyState
      icon={<SearchX className="h-6 w-6" />}
      title={AppStrings.feedback.searchEmptyTitle}
      description={AppStrings.feedback.searchEmptyDescription}
      action={
        <AppButton variant="secondary" size="sm" onClick={onClear}>
          {AppStrings.filters.clearSearch}
        </AppButton>
      }
    />
  );
}
