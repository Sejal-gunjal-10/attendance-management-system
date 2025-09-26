import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col space-y-3 ${className}`}>
      <Skeleton className="h-full w-full rounded-xl" />
    </div>
  );
}
