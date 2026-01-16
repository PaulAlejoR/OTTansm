/**
 * AdminTopBar - Barra superior del admin
 */

'use client';

import { Menu, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AdminTopBarProps {
  title?: string;
  user?: {
    name?: string;
    avatar?: string;
  };
  onMenuClick: () => void;
  actions?: React.ReactNode;
  className?: string;
}

export function AdminTopBar({
  title = 'Panel de Administración',
  user,
  onMenuClick,
  actions,
  className,
}: AdminTopBarProps) {
  return (
    <div
      className={cn(
        'sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-zinc-800 bg-zinc-900/95 px-4 backdrop-blur-sm lg:px-8',
        className
      )}
    >
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="text-zinc-400 hover:text-white lg:hidden"
        aria-label="Abrir menú"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Content */}
      <div className="flex flex-1 items-center justify-between">
        <h2 className="text-lg font-semibold text-white">{title}</h2>

        <div className="flex items-center gap-3">
          {/* Custom actions */}
          {actions}

          {/* User info */}
          {user && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-400">{user.name || 'Admin User'}</span>
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || 'Avatar'}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600" />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminTopBar;
