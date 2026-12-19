import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export function ApiSkeleton({
  rows = 4,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div className="grid gap-3" aria-busy="true">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className={cn('h-14 w-full rounded-lg', className)} />
      ))}
    </div>
  );
}
