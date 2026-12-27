'use client';

import { type InputHTMLAttributes, useId } from 'react';
import { AppFormField } from '@/components/forms/app-form-field';
import { cn } from '@/lib/cn';
import { AppFonts } from '@/theme/app-fonts';

interface AppNumberFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
  hint?: string;
  error?: string;
}

export function AppNumberField({
  label,
  prefix,
  hint,
  error,
  id,
  required,
  className,
  ...props
}: AppNumberFieldProps) {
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
      <div className="relative flex items-center">
        {prefix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 text-xs font-semibold tracking-wide text-text-muted select-none"
          >
            {prefix}
          </span>
        )}
        <input
          id={fieldId}
          type="number"
          inputMode="decimal"
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-10.5 w-full rounded-xl border bg-surface pr-3.5 text-sm text-text-primary placeholder:text-text-muted/80',
            prefix ? 'pl-12' : 'pl-3.5',
            AppFonts.styles.numeric,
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
      </div>
    </AppFormField>
  );
}
