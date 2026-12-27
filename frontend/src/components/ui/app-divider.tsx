import { cn } from '@/lib/cn';

export function AppDivider({ className }: { className?: string }) {
  return <hr className={cn('border-0 border-t border-border', className)} />;
}
