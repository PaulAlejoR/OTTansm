/**
 * TabList Component
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface TabListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const TabList = React.forwardRef<HTMLDivElement, TabListProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex border-b border-zinc-800 mb-4',
          className
        )}
        role="tablist"
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabList.displayName = 'TabList';

export default TabList;