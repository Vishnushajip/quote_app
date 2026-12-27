import type { ReactNode } from 'react';
import { appMetadata, appViewport } from '@/config/app.config';
import { MotionProvider } from '@/providers/motion-provider';
import { AppFonts } from '@/theme/app-fonts';
import './globals.css';

export const metadata = appMetadata;
export const viewport = appViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={AppFonts.variableClass}>
      <body className="min-h-screen antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
