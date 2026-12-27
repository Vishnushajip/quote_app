import { AppColors } from './app-colors';

export const AppTheme = {
  colors: AppColors,
  spacing: {
    containerX: 'px-4 sm:px-6 lg:px-8',
    sectionY: 'py-6 sm:py-8 lg:py-10',
    cardPadding: 'p-5 sm:p-6',
    gridGap: 'gap-4 sm:gap-5',
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.25rem',
    full: '9999px',
  },
  shadows: {
    xs: '0 1px 2px rgba(15, 23, 42, 0.04)',
    sm: '0 2px 6px -1px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)',
    md: '0 10px 28px -12px rgba(15, 23, 42, 0.12), 0 2px 6px -2px rgba(15, 23, 42, 0.04)',
    lg: '0 20px 44px -16px rgba(15, 23, 42, 0.18), 0 6px 14px -6px rgba(15, 23, 42, 0.06)',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  motion: {
    durationFast: 0.16,
    durationBase: 0.24,
    durationSlow: 0.36,
    easeOut: [0.22, 1, 0.36, 1] as const,
    spring: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 },
  },
} as const;
