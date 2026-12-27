import Link from 'next/link';
import { AppContainer } from '@/components/layout/app-container';
import { AppRoutes } from '@/constants/app-routes';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background py-12">
      <AppContainer className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-text-primary">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href={AppRoutes.home}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Back to Quote Requests
        </Link>
      </AppContainer>
    </div>
  );
}
