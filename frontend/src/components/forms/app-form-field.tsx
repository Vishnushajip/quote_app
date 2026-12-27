import type { ReactNode } from 'react';
import { AppFieldError } from '@/components/forms/app-field-error';
import { cn } from '@/lib/cn';
import { AppFonts } from '@/theme/app-fonts';

interface AppFormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  errorId?: string;
  children: ReactNode;
  className?: string;
}

export function AppFormField({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  errorId,
  children,
  className,
}: AppFormFieldProps) {
  return (
    <div className={cn('w-full', className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          'mb-1.5 flex items-center gap-1 text-text-primary',
          AppFonts.styles.label,
        )}
      >
        <span>{label}</span>
        {required && (
          <span className="text-error" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <AppFieldError id={errorId} message={error} />
      ) : (
        hint && <p className="mt-1.5 text-xs text-text-muted">{hint}</p>
      )}
    </div>
  );
}
