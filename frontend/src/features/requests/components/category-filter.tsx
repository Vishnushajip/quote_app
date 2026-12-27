'use client';

import { motion } from 'framer-motion';
import { AppStrings } from '@/constants/app-strings';
import { SERVICE_CATEGORIES } from '@/features/requests/types/request.types';
import { cn } from '@/lib/cn';
import { AppTheme } from '@/theme/app-theme';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const FILTER_OPTIONS = [
  AppStrings.filters.allCategories,
  ...SERVICE_CATEGORIES,
] as const;

export function CategoryFilter({
  selectedCategory,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label={AppStrings.filters.categoryGroupLabel}
      className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
    >
      {FILTER_OPTIONS.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={cn(
              'relative shrink-0 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40',
              isSelected
                ? 'text-primary-foreground'
                : 'border border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary',
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="active-category-pill"
                transition={AppTheme.motion.spring}
                className="absolute inset-0 rounded-full bg-primary shadow-[var(--shadow-xs)]"
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
