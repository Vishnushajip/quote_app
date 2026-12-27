import { AppLoader } from '@/components/feedback/app-loader';
import { AppStrings } from '@/constants/app-strings';

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <AppLoader size="lg" label={AppStrings.feedback.loadingRequests} />
    </div>
  );
}
