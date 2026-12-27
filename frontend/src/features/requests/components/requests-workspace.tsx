'use client';

import { AnimatePresence } from 'framer-motion';
import { useCallback, useMemo, useRef, useState } from 'react';
import { AppEmptyState } from '@/components/feedback/app-empty-state';
import { AppErrorDialog } from '@/components/feedback/app-error-dialog';
import { AppErrorState } from '@/components/feedback/app-error-state';
import { AppLoader } from '@/components/feedback/app-loader';
import { AppNoInternet } from '@/components/feedback/app-no-internet';
import { AppSearchEmptyState } from '@/components/feedback/app-search-empty-state';
import { AppSplashScreen } from '@/components/feedback/app-splash-screen';
import { AppSuccessDialog } from '@/components/feedback/app-success-dialog';
import { AppToast, type ToastMessage } from '@/components/feedback/app-toast';
import { AppSearchField } from '@/components/forms/app-search-field';
import { AppBar } from '@/components/layout/app-bar';
import { AppContainer } from '@/components/layout/app-container';
import { AppFooter } from '@/components/layout/app-footer';
import { AppPageHeader } from '@/components/layout/app-page-header';
import { AppResponsiveGrid } from '@/components/layout/app-responsive-grid';
import { AppButton } from '@/components/ui/app-button';
import { AppStrings } from '@/constants/app-strings';
import { CategoryFilter } from '@/features/requests/components/category-filter';
import { CreateRequestForm } from '@/features/requests/components/create-request-form';
import { RequestCard } from '@/features/requests/components/request-card';
import { RequestCardSkeleton } from '@/features/requests/components/request-card-skeleton';
import { useRequests } from '@/features/requests/hooks/use-requests';
import type { CreateQuoteRequestPayload } from '@/features/requests/types/request.types';
import { useOnlineStatus } from '@/hooks/use-online-status';
import { AppFonts } from '@/theme/app-fonts';

export function RequestsWorkspace() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    AppStrings.filters.allCategories,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [errorDialogState, setErrorDialogState] = useState<{
    open: boolean;
    message: string;
    details: string[];
  }>({
    open: false,
    message: '',
    details: [],
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const listSectionRef = useRef<HTMLElement | null>(null);
  const isOnline = useOnlineStatus();

  const {
    requests,
    isLoading,
    isRefreshing,
    isSubmitting,
    error,
    refetch,
    submitRequest,
  } = useRequests(selectedCategory);

  const filteredRequests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return requests;
    return requests.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query),
    );
  }, [requests, searchQuery]);

  const handleScrollToForm = useCallback(() => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const input = document.getElementById('request-title-input');
    if (input instanceof HTMLInputElement) {
      window.setTimeout(() => input.focus({ preventScroll: true }), 350);
    }
  }, []);

  const handleScrollToList = useCallback(() => {
    listSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleCreateRequest = useCallback(
    async (payload: CreateQuoteRequestPayload): Promise<boolean> => {
      const result = await submitRequest(payload);
      if (result.ok) {
        setSuccessDialogOpen(true);
        setToast({
          id: `${Date.now()}-success`,
          tone: 'success',
          message: AppStrings.feedback.createSuccessToast,
        });
        return true;
      }

      setErrorDialogState({
        open: true,
        message: result.error.message || AppStrings.feedback.createErrorFallback,
        details: result.error.errors,
      });
      setToast({
        id: `${Date.now()}-error`,
        tone: 'error',
        message: result.error.message || AppStrings.feedback.createErrorFallback,
      });
      return false;
    },
    [submitRequest],
  );

  const countLabel =
    filteredRequests.length === 1
      ? AppStrings.cards.showingSingle
      : AppStrings.cards.showingPlural(filteredRequests.length);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppSplashScreen />
      <AppBar
        onCreateClick={handleScrollToForm}
        onBrowseClick={handleScrollToList}
      />

      <main className="flex-1">
        <AppPageHeader
          eyebrow={AppStrings.page.eyebrow}
          title={AppStrings.page.title}
          subtitle={AppStrings.page.subtitle}
        />

        <AppContainer className="py-6 sm:py-8 lg:py-10">
          <AppNoInternet
            offline={!isOnline}
            onRetry={() => void refetch()}
            isRetrying={isLoading || isRefreshing}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[360px_minmax(0,1fr)] xl:grid-cols-[390px_minmax(0,1fr)] lg:items-start">
            <aside
              id="request-form"
              ref={formSectionRef}
              className="scroll-mt-20 lg:sticky lg:top-24"
            >
              <CreateRequestForm
                isSubmitting={isSubmitting}
                onSubmit={handleCreateRequest}
              />
            </aside>

            <section
              id="open-requests"
              ref={listSectionRef}
              className="min-w-0 scroll-mt-20"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2
                      className={`text-text-primary ${AppFonts.styles.sectionTitle}`}
                    >
                      {AppStrings.page.listTitle}
                    </h2>
                    <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                      {isLoading ? (
                        <span>{AppStrings.feedback.loadingRequests}</span>
                      ) : (
                        <span className={AppFonts.styles.numeric}>{countLabel}</span>
                      )}
                      {isRefreshing && <AppLoader size="sm" />}
                    </div>
                  </div>

                  <div className="w-full shrink-0 sm:w-64 lg:w-72">
                    <AppSearchField
                      value={searchQuery}
                      onChange={setSearchQuery}
                    />
                  </div>
                </div>

                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              </div>

              <div className="mt-5">
                {isLoading ? (
                  <AppResponsiveGrid>
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <RequestCardSkeleton key={idx} />
                    ))}
                  </AppResponsiveGrid>
                ) : error ? (
                  <AppErrorState
                    message={error}
                    onRetry={() => void refetch()}
                    isRetrying={isRefreshing}
                  />
                ) : filteredRequests.length === 0 ? (
                  searchQuery.trim().length > 0 ? (
                    <AppSearchEmptyState onClear={() => setSearchQuery('')} />
                  ) : (
                    <AppEmptyState
                      title={AppStrings.feedback.emptyTitle}
                      description={AppStrings.feedback.emptyDescription}
                      action={
                        selectedCategory !== AppStrings.filters.allCategories ? (
                          <AppButton
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              setSelectedCategory(AppStrings.filters.allCategories)
                            }
                          >
                            {AppStrings.filters.resetFilter}
                          </AppButton>
                        ) : undefined
                      }
                    />
                  )
                ) : (
                  <AppResponsiveGrid>
                    <AnimatePresence mode="popLayout">
                      {filteredRequests.map((item, index) => (
                        <RequestCard
                          key={item.id}
                          request={item}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </AppResponsiveGrid>
                )}
              </div>
            </section>
          </div>
        </AppContainer>
      </main>

      <AppFooter />

      <AppSuccessDialog
        open={successDialogOpen}
        message={AppStrings.feedback.createSuccessMessage}
        onClose={() => setSuccessDialogOpen(false)}
      />

      <AppErrorDialog
        open={errorDialogState.open}
        message={errorDialogState.message}
        details={errorDialogState.details}
        onClose={() =>
          setErrorDialogState((prev) => ({ ...prev, open: false }))
        }
      />

      <AppToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
