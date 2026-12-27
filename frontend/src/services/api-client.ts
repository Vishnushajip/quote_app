import { envConfig } from '@/config/app.config';
import { AppStrings } from '@/constants/app-strings';
import type { ApiErrorEnvelope, ApiSuccessEnvelope } from '@/types/api.types';

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: string[];
  public readonly isNetworkError: boolean;

  constructor(options: {
    message: string;
    statusCode?: number;
    errors?: string[];
    isNetworkError?: boolean;
  }) {
    super(options.message);
    this.name = 'ApiError';
    this.statusCode = options.statusCode ?? 0;
    this.errors = options.errors ?? [];
    this.isNetworkError = options.isNetworkError ?? false;
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  query?: Record<string, string | undefined>;
}

function buildUrl(path: string, query?: Record<string, string | undefined>): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${envConfig.apiBaseUrl}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value.trim().length > 0) {
        url.searchParams.set(key, value.trim());
      }
    }
  }

  return url.toString();
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, query, headers, ...rest } = options;
  const url = buildUrl(path, query);

  let response: Response;
  try {
    response = await fetch(url, {
      ...rest,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new ApiError({
      message: AppStrings.feedback.networkError,
      isNetworkError: true,
    });
  }

  let payload: unknown = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const errPayload = payload as Partial<ApiErrorEnvelope> | null;
    throw new ApiError({
      message:
        errPayload?.message || AppStrings.feedback.loadErrorFallback,
      statusCode: response.status,
      errors: Array.isArray(errPayload?.errors) ? errPayload.errors : [],
    });
  }

  if (
    payload &&
    typeof payload === 'object' &&
    'success' in payload &&
    'data' in payload
  ) {
    return (payload as ApiSuccessEnvelope<T>).data;
  }

  return payload as T;
}
