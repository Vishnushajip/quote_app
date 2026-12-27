import type { Metadata, Viewport } from 'next';
import { AppColors } from '@/theme/app-colors';

export const envConfig = {
  apiBaseUrl: (
    process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api'
  ).replace(/\/+$/, ''),
} as const;

export const appMetadata: Metadata = {
  title: 'GetMyServ — Request a Quote',
  description:
    'Submit service quote requests with target AED budgets and compare provider quotes across Dubai, Abu Dhabi, Sharjah, and Ajman.',
  applicationName: 'GetMyServ',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/images/app-icon.png', type: 'image/png' },
    ],
    apple: [{ url: '/images/app-icon.png', type: 'image/png' }],
  },
  openGraph: {
    title: 'GetMyServ — Request a Quote',
    description:
      'Trusted home and business service quote requests across the UAE.',
    type: 'website',
    images: [{ url: '/images/hero-services.png', width: 1200, height: 675, alt: 'GetMyServ UAE Services Marketplace' }],
  },
};

export const appViewport: Viewport = {
  themeColor: AppColors.primary,
  width: 'device-width',
  initialScale: 1,
};
