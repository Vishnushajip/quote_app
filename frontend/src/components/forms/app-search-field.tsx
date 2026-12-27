'use client';

import { Search, X } from 'lucide-react';
import { AppIconButton } from '@/components/ui/app-icon-button';
import { AppStrings } from '@/constants/app-strings';
import { cn } from '@/lib/cn';

interface AppSearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function AppSearchField({
  value,
  onChange,
  placeholder = AppStrings.filters.searchPlaceholder,
  className,
}: AppSearchFieldProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={AppStrings.filters.searchLabel}
        className={cn(
          'h-10 w-full rounded-xl border border-border bg-surface pl-10 pr-9 text-sm text-text-primary placeholder:text-text-muted/85',
          'transition-all duration-150',
          'hover:border-border-strong focus:outline-none focus:border-primary focus:ring-2 focus:ring-focus/25',
          '[&::-webkit-search-cancel-button]:hidden',
        )}
      />
      {value.trim().length > 0 && (
        <AppIconButton
          label={AppStrings.filters.clearSearch}
          onClick={() => onChange('')}
          size="sm"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
        >
          <X className="h-3.5 w-3.5" />
        </AppIconButton>
      )}
    </div>
  );
}
