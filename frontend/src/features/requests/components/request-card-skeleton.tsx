import { AppSkeleton } from '@/components/feedback/app-skeleton';
import { AppCard } from '@/components/ui/app-card';
import { AppDivider } from '@/components/ui/app-divider';

export function RequestCardSkeleton() {
  return (
    <AppCard padding="sm" className="p-5">
      <div className="flex items-center justify-between gap-2">
        <AppSkeleton className="h-6 w-28 rounded-full" />
        <AppSkeleton className="h-6 w-20 rounded-full" />
      </div>
      <AppSkeleton className="mt-4 h-4 w-11/12" />
      <AppSkeleton className="mt-2 h-4 w-2/3" />
      <AppDivider className="mt-5 mb-3.5" />
      <div className="flex items-end justify-between">
        <div>
          <AppSkeleton className="h-3 w-12" />
          <AppSkeleton className="mt-1.5 h-5 w-24" />
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <AppSkeleton className="h-3.5 w-16" />
          <AppSkeleton className="h-3 w-12" />
        </div>
      </div>
    </AppCard>
  );
}
