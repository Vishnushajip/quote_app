'use client';

import { motion } from 'framer-motion';
import { AppContainer } from '@/components/layout/app-container';
import { AppImage } from '@/components/ui/app-image';
import { AppStrings } from '@/constants/app-strings';
import { AppFonts } from '@/theme/app-fonts';
import { AppTheme } from '@/theme/app-theme';

interface AppPageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function AppPageHeader({ eyebrow, title, subtitle }: AppPageHeaderProps) {
  return (
    <section className="app-hero-backdrop border-b border-border/75">
      <AppContainer className="py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: AppTheme.motion.durationSlow,
              ease: AppTheme.motion.easeOut,
            }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-border bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </div>

            <h1
              className={`mt-3.5 text-text-primary ${AppFonts.styles.pageTitle} lg:text-[2.5rem] lg:leading-[1.12]`}
            >
              {title}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-[15px]">
              {subtitle}
            </p>

            <ol className="mt-6 flex flex-wrap gap-2.5">
              {AppStrings.page.steps.map((step, index) => (
                <li
                  key={step}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-3 py-2 text-xs font-medium text-text-secondary shadow-[var(--shadow-xs)]"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary-soft text-[11px] font-bold text-primary ${AppFonts.styles.numeric}`}
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: AppTheme.motion.durationSlow,
              delay: 0.1,
              ease: AppTheme.motion.easeOut,
            }}
            className="relative hidden sm:block"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-[var(--shadow-lg)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                <AppImage
                  src="/images/hero-services.png"
                  alt={AppStrings.page.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  wrapperClassName="h-full w-full"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/65 via-secondary/10 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {AppStrings.page.heroCaptionTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-white/80">
                      {AppStrings.page.heroCaptionSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </AppContainer>
    </section>
  );
}
