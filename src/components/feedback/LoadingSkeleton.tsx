/**
 * Skeleton loading components.
 * Used to show content placeholders while data is fetching.
 */

import { cn } from "../../utils/cn";

interface SkeletonProps {
  className?: string;
}

/** Base animated skeleton block */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-gray-200 dark:bg-gray-700",
        className
      )}
      aria-hidden="true"
    />
  );
}

/** Skeleton for a menu item card */
export function MenuItemSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
      {/* Image placeholder */}
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-4 space-y-2">
        {/* Title */}
        <Skeleton className="h-5 w-3/4" />
        {/* Description lines */}
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        {/* Price */}
        <Skeleton className="h-4 w-1/4 mt-2" />
      </div>
    </div>
  );
}

/** Skeleton for category tabs */
export function CategoryTabsSkeleton() {
  return (
    <div className="flex gap-2 px-4 py-3 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-8 rounded-full flex-shrink-0" style={{ width: `${60 + i * 10}px` }} />
      ))}
    </div>
  );
}

/** Skeleton for location cards */
export function LocationSkeleton() {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-2">
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  );
}

/** Multiple menu item skeletons for a loading state */
export function MenuListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-4 p-4">
      {Array.from({ length: count }).map((_, i) => (
        <MenuItemSkeleton key={i} />
      ))}
    </div>
  );
}
