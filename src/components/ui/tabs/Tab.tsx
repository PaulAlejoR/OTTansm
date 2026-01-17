/**
 * Tab Component
 */

'use client';

import React, { createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tab must be used within Tabs');
  }
  return context;
}

export interface TabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: LucideIcon;
  children: React.ReactNode;
}

export const Tab = React.forwardRef<HTMLButtonElement, TabProps>(
  ({ value, icon: Icon, children, className, ...props }, ref) => {
    const { activeTab, setActiveTab } = useTabsContext();
    const isActive = activeTab === value;

    return (
      <button
        ref={ref}
        role="tab"
        aria-selected={isActive}
        className={cn(
          'px-4 py-2 text-sm font-medium transition-colors relative flex items-center gap-2',
          isActive
            ? 'text-purple-500 border-b-2 border-purple-500'
            : 'text-gray-400 hover:text-gray-300',
          className
        )}
        onClick={() => setActiveTab(value)}
        {...props}
      >
        {Icon && <Icon className="h-4 w-4" />}
        {children}
      </button>
    );
  }
);

Tab.displayName = 'Tab';

export default Tab;