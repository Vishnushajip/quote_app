'use client';

import { ArrowRight } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { AppDropdown } from '@/components/forms/app-dropdown';
import { AppNumberField } from '@/components/forms/app-number-field';
import { AppTextField } from '@/components/forms/app-text-field';
import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { AppDivider } from '@/components/ui/app-divider';
import { AppStrings } from '@/constants/app-strings';
import {
  type CreateRequestFieldErrors,
  type CreateRequestFormValues,
  createRequestSchema,
} from '@/features/requests/schemas/request.schema';
import {
  CATEGORY_OPTIONS,
  CITY_OPTIONS,
  type CreateQuoteRequestPayload,
} from '@/features/requests/types/request.types';
import { AppFonts } from '@/theme/app-fonts';

interface CreateRequestFormProps {
  isSubmitting: boolean;
  onSubmit: (payload: CreateQuoteRequestPayload) => Promise<boolean>;
  titleInputId?: string;
}

const INITIAL_VALUES: CreateRequestFormValues = {
  title: '',
  category: '',
  budget: '',
  city: '',
};

export function CreateRequestForm({
  isSubmitting,
  onSubmit,
  titleInputId = 'request-title-input',
}: CreateRequestFormProps) {
  const [values, setValues] = useState<CreateRequestFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CreateRequestFieldErrors>({});

  const updateField = <K extends keyof CreateRequestFormValues>(
    field: K,
    value: CreateRequestFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = createRequestSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: CreateRequestFieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof CreateRequestFormValues;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const succeeded = await onSubmit(result.data);
    if (succeeded) {
      setValues(INITIAL_VALUES);
    }
  };

  return (
    <AppCard className="border-border/90 shadow-[var(--shadow-md)]">
      <div>
        <h2 className={`text-text-primary ${AppFonts.styles.sectionTitle}`}>
          {AppStrings.page.formTitle}
        </h2>
        <p className="mt-1 text-sm text-text-secondary leading-relaxed">
          {AppStrings.page.formSubtitle}
        </p>
      </div>

      <AppDivider className="my-5" />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AppTextField
          id={titleInputId}
          name="title"
          label={AppStrings.form.titleLabel}
          placeholder={AppStrings.form.titlePlaceholder}
          hint={AppStrings.form.titleHint}
          value={values.title}
          onChange={(event) => updateField('title', event.target.value)}
          error={errors.title}
          maxLength={120}
          required
          disabled={isSubmitting}
        />

        <AppDropdown
          id="request-category-select"
          label={AppStrings.form.categoryLabel}
          placeholder={AppStrings.form.categoryPlaceholder}
          options={CATEGORY_OPTIONS}
          value={values.category}
          onChange={(value) => updateField('category', value)}
          error={errors.category}
          required
          disabled={isSubmitting}
        />

        <AppNumberField
          id="request-budget-input"
          name="budget"
          label={AppStrings.form.budgetLabel}
          prefix={AppStrings.form.budgetPrefix}
          placeholder={AppStrings.form.budgetPlaceholder}
          hint={AppStrings.form.budgetHint}
          value={values.budget}
          onChange={(event) => updateField('budget', event.target.value)}
          error={errors.budget}
          min="1"
          step="any"
          required
          disabled={isSubmitting}
        />

        <AppDropdown
          id="request-city-select"
          label={AppStrings.form.cityLabel}
          placeholder={AppStrings.form.cityPlaceholder}
          options={CITY_OPTIONS}
          value={values.city}
          onChange={(value) => updateField('city', value)}
          error={errors.city}
          required
          disabled={isSubmitting}
        />

        <div className="pt-2">
          <AppButton
            type="submit"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            loadingText={AppStrings.form.submittingLabel}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {AppStrings.form.submitLabel}
          </AppButton>
        </div>
      </form>
    </AppCard>
  );
}
