/**
 * Mobile-first container component.
 * Centers content and constrains max width for mobile layout.
 * Looks great on both mobile (375px) and larger screens.
 */

import { type ReactNode } from "react";

interface MobileContainerProps {
  children: ReactNode;
  className?: string;
}

export function MobileContainer({ children, className }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div
        className={`mx-auto max-w-md md:max-w-2xl lg:max-w-4xl w-full min-h-screen bg-white dark:bg-gray-900 md:shadow-xl relative ${className ?? ""}`}
      >
        {children}
      </div>
    </div>
  );
}
