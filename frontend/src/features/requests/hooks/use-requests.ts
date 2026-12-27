'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AppStrings } from '@/constants/app-strings';
import {
  createQuoteRequest,
  fetchQuoteRequests,
} from '@/features/requests/services/requests.service';
import type {
  CreateQuoteRequestPayload,
  QuoteRequest,
} from '@/features/requests/types/request.types';
import { ApiError } from '@/services/api-client';

interface UseRequestsResult {
  requests: QuoteRequest[];
  isLoading: boolean;
  isRefreshing: boolean;
  isSubmitting: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  submitRequest: (
    payload: CreateQuoteRequestPayload,
  ) => Promise<{ ok: true; data: QuoteRequest } | { ok: false; error: ApiError }>;
}

export function useRequests(selectedCategory: string): UseRequestsResult {
  const [requests, setRequests] = useState<QuoteRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasLoadedRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadRequests = useCallback(
    async (category: string, mode: 'initial' | 'refresh' = 'initial') => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      if (mode === 'refresh' && hasLoadedRef.current) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const data = await fetchQuoteRequests(category, controller.signal);
        if (controller.signal.aborted) return;
        setRequests(data);
        hasLoadedRef.current = true;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const message =
          err instanceof ApiError
            ? err.message
            : AppStrings.feedback.loadErrorFallback;
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    void loadRequests(selectedCategory, hasLoadedRef.current ? 'refresh' : 'initial');
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [selectedCategory, loadRequests]);

  const refetch = useCallback(async () => {
    await loadRequests(selectedCategory, hasLoadedRef.current ? 'refresh' : 'initial');
  }, [selectedCategory, loadRequests]);

  const submitRequest = useCallback(
    async (payload: CreateQuoteRequestPayload) => {
      setIsSubmitting(true);
      try {
        const created = await createQuoteRequest(payload);
        await loadRequests(selectedCategory, 'refresh');
        return { ok: true as const, data: created };
      } catch (err) {
        const apiError =
          err instanceof ApiError
            ? err
            : new ApiError({
                message: AppStrings.feedback.createErrorFallback,
              });
        return { ok: false as const, error: apiError };
      } finally {
        setIsSubmitting(false);
      }
    },
    [selectedCategory, loadRequests],
  );

  return {
    requests,
    isLoading,
    isRefreshing,
    isSubmitting,
    error,
    refetch,
    submitRequest,
  };
}
