'use client';

import { type InputHTMLAttributes, useId } from 'react';
import { AppFormField } from '@/components/forms/app-form-field';
import { cn } from '@/lib/cn';

interface AppTextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function AppTextField({
  label,
  hint,
  error,
  id,
  required,
  className,
  ...props
}: AppTextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <AppFormField
      label={label}
      htmlFor={fieldId}
      required={required}
      hint={hint}
      error={error}
      errorId={errorId}
    >
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'h-10.5 w-full rounded-xl border bg-surface px-3.5 text-sm text-text-primary placeholder:text-text-muted/80',
          'transition-all duration-150',
          'focus:outline-none focus:ring-2 focus:ring-focus/25 focus:border-primary',
          'disabled:bg-disabled/50 disabled:text-disabled-text disabled:cursor-not-allowed',
          error
            ? 'border-error focus:border-error focus:ring-error/20'
            : 'border-border hover:border-border-strong',
          className,
        )}
        {...props}
      />
    </AppFormField>
  );
}
