import { Plus_Jakarta_Sans } from 'next/font/google';

export const appSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-app-sans',
  display: 'swap',
});

export const AppFonts = {
  familyVar: 'var(--font-app-sans)',
  variableClass: appSansFont.variable,
  styles: {
    pageTitle: 'text-2xl sm:text-3xl font-bold tracking-tight leading-tight',
    sectionTitle: 'text-lg font-semibold tracking-tight leading-snug',
    cardTitle: 'text-[15px] font-semibold leading-snug',
    body: 'text-sm font-normal leading-relaxed',
    bodyStrong: 'text-sm font-medium leading-relaxed',
    label: 'text-[13px] font-medium leading-snug',
    caption: 'text-xs font-normal leading-normal',
    badge: 'text-xs font-semibold leading-none',
    numeric: 'tabular-nums',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;
