/**
 * DropdownItem Component
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

export interface DropdownItemProps
  extends React.HTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;
  danger?: boolean;
  disabled?: boolean;
}

export const DropdownItem = React.forwardRef<
  HTMLButtonElement,
  DropdownItemProps
>(({ icon: Icon, danger, disabled, className, children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        'w-full px-4 py-2 text-left text-sm transition-colors flex items-center gap-2',
        'hover:bg-zinc-800',
        danger ? 'text-red-400 hover:text-red-300' : 'text-gray-300 hover:text-white',
        disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent',
        className
      )}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </button>
  );
});

DropdownItem.displayName = 'DropdownItem';

export default DropdownItem;