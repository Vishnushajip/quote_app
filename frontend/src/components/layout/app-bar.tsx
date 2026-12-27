'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { AppContainer } from '@/components/layout/app-container';
import { AppButton } from '@/components/ui/app-button';
import { AppImage } from '@/components/ui/app-image';
import { AppRoutes } from '@/constants/app-routes';
import { AppStrings } from '@/constants/app-strings';

interface AppBarProps {
  onCreateClick?: () => void;
  onBrowseClick?: () => void;
}

export function AppBar({ onCreateClick, onBrowseClick }: AppBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/90 backdrop-blur-md">
      <AppContainer>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href={AppRoutes.home}
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40"
          >
            <AppImage
              src="/images/app-icon.png"
              alt={AppStrings.brand.name}
              width={36}
              height={36}
              priority
              wrapperClassName="h-9 w-9 rounded-xl shadow-[var(--shadow-xs)] ring-1 ring-primary/15"
              className="h-full w-full object-cover"
            />
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-text-primary">
                {AppStrings.brand.name}
              </span>
              <span className="mt-0.5 hidden text-[11px] font-medium text-text-muted sm:block">
                {AppStrings.brand.tagline}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2 sm:gap-3"
          >
            {onBrowseClick && (
              <button
                type="button"
                onClick={onBrowseClick}
                className="hidden rounded-lg px-3 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary md:inline-flex cursor-pointer"
              >
                {AppStrings.brand.headerNavBrowse}
              </button>
            )}
            {onCreateClick && (
              <AppButton
                size="sm"
                onClick={onCreateClick}
                rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              >
                {AppStrings.brand.headerCta}
              </AppButton>
            )}
          </nav>
        </div>
      </AppContainer>
    </header>
  );
}
