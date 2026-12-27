'use client';

import { AppErrorState } from '@/components/feedback/app-error-state';
import { AppContainer } from '@/components/layout/app-container';
import { AppStrings } from '@/constants/app-strings';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background py-12">
      <AppContainer className="max-w-lg">
        <AppErrorState
          message={AppStrings.feedback.loadErrorFallback}
          onRetry={reset}
        />
      </AppContainer>
    </div>
  );
}
