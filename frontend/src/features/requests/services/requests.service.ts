import { AppRoutes } from '@/constants/app-routes';
import type {
  CreateQuoteRequestPayload,
  QuoteRequest,
} from '@/features/requests/types/request.types';
import { apiRequest } from '@/services/api-client';

export async function fetchQuoteRequests(
  category?: string,
  signal?: AbortSignal,
): Promise<QuoteRequest[]> {
  const query =
    category && category !== 'All' ? { category } : undefined;

  return apiRequest<QuoteRequest[]>(AppRoutes.api.requests, {
    method: 'GET',
    query,
    signal,
    cache: 'no-store',
  });
}

export async function createQuoteRequest(
  payload: CreateQuoteRequestPayload,
): Promise<QuoteRequest> {
  return apiRequest<QuoteRequest>(AppRoutes.api.requests, {
    method: 'POST',
    body: payload,
  });
}
