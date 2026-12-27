import { z } from 'zod';
import { AppStrings } from '@/constants/app-strings';
import {
  SERVICE_CATEGORIES,
  UAE_CITIES,
} from '@/features/requests/types/request.types';

export const createRequestSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, AppStrings.validation.titleRequired)
    .min(5, AppStrings.validation.titleMin)
    .max(120, AppStrings.validation.titleMax),
  category: z
    .string()
    .trim()
    .min(1, AppStrings.validation.categoryRequired)
    .refine(
      (value) => (SERVICE_CATEGORIES as readonly string[]).includes(value),
      AppStrings.validation.categoryRequired,
    ),
  budget: z
    .string()
    .trim()
    .min(1, AppStrings.validation.budgetRequired)
    .refine((value) => /^\d+(\.\d{1,2})?$/.test(value), {
      message: AppStrings.validation.budgetInvalid,
    })
    .transform((value) => Number(value))
    .refine((value) => Number.isFinite(value) && value > 0, {
      message: AppStrings.validation.budgetPositive,
    })
    .refine((value) => value <= 10_000_000, {
      message: AppStrings.validation.budgetMax,
    }),
  city: z
    .string()
    .trim()
    .min(1, AppStrings.validation.cityRequired)
    .refine(
      (value) => (UAE_CITIES as readonly string[]).includes(value),
      AppStrings.validation.cityRequired,
    ),
});

export type CreateRequestFormValues = {
  title: string;
  category: string;
  budget: string;
  city: string;
};

export type CreateRequestFieldErrors = Partial<
  Record<keyof CreateRequestFormValues, string>
>;
