import { AppContainer } from '@/components/layout/app-container';
import { AppStrings } from '@/constants/app-strings';

export function AppFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <AppContainer className="py-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-secondary">{AppStrings.page.footerText}</p>
          <p className="text-xs text-text-muted whitespace-nowrap">
            {AppStrings.page.footerCopyright}
          </p>
        </div>
      </AppContainer>
    </footer>
  );
}
