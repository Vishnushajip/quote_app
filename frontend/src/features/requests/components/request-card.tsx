'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, MessageSquareQuote } from 'lucide-react';
import { AppBadge } from '@/components/ui/app-badge';
import { AppCard } from '@/components/ui/app-card';
import { AppDivider } from '@/components/ui/app-divider';
import { AppStrings } from '@/constants/app-strings';
import { getCategoryIcon } from '@/features/requests/components/category-icon';
import type { QuoteRequest } from '@/features/requests/types/request.types';
import { cn } from '@/lib/cn';
import { AppFonts } from '@/theme/app-fonts';
import { AppTheme } from '@/theme/app-theme';
import { formatAed, formatRelativeDate } from '@/utils/format';

interface RequestCardProps {
  request: QuoteRequest;
  index: number;
}

export function RequestCard({ request, index }: RequestCardProps) {
  const quoteLabel =
    request.quoteCount === 0
      ? AppStrings.cards.quotesZero
      : request.quoteCount === 1
        ? AppStrings.cards.quotesSingular
        : AppStrings.cards.quotesPlural(request.quoteCount);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      whileHover={{ y: -2 }}
      transition={{
        duration: AppTheme.motion.durationBase,
        delay: Math.min(index * 0.03, 0.22),
        ease: AppTheme.motion.easeOut,
      }}
      className="group h-full"
    >
      <AppCard
        interactive
        padding="sm"
        className="relative flex h-full flex-col justify-between overflow-hidden p-5"
      >
        {/* Subtle brand accent bar on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary to-focus transition-transform duration-200 ease-out group-hover:scale-x-100"
        />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <AppBadge
              tone="primary"
              icon={getCategoryIcon(request.category, 'h-3.5 w-3.5')}
            >
              {request.category}
            </AppBadge>

            <AppBadge
              tone={request.quoteCount > 0 ? 'success' : 'neutral'}
              icon={<MessageSquareQuote className="h-3.5 w-3.5" />}
              className={AppFonts.styles.numeric}
            >
              {quoteLabel}
            </AppBadge>
          </div>

          <h3
            className={cn(
              'mt-3.5 text-text-primary line-clamp-2 transition-colors group-hover:text-primary',
              AppFonts.styles.cardTitle,
            )}
          >
            {request.title}
          </h3>
        </div>

        <div className="mt-5">
          <AppDivider className="mb-3.5" />
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
                {AppStrings.cards.budgetLabel}
              </p>
              <p
                className={cn(
                  'mt-0.5 text-base font-bold tracking-tight text-text-primary',
                  AppFonts.styles.numeric,
                )}
              >
                {formatAed(request.budget)}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1 font-medium text-text-secondary">
                <MapPin className="h-3.5 w-3.5 text-text-muted" />
                {request.city}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatRelativeDate(request.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </AppCard>
    </motion.article>
  );
}
