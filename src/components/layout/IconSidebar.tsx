/**
 * IconSidebar - Sidebar de iconos (menú principal)
 */

'use client';

import Link from 'next/link';
import { LucideIcon, PanelLeftClose, PanelLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface IconNavItem {
  id: string;
  name: string;
  href?: string;
  icon: LucideIcon;
  badge?: number;
  color?: string;
}

export interface IconSidebarProps {
  items: IconNavItem[];
  activeItem: string;
  onItemClick: (id: string) => void;
  logo?: React.ReactNode;
  bottomItems?: IconNavItem[];
  onToggleSubmenu?: () => void;
  isSubmenuCollapsed?: boolean;
  className?: string;
}

export function IconSidebar({
  items,
  activeItem,
  onItemClick,
  logo,
  bottomItems,
  onToggleSubmenu,
  isSubmenuCollapsed = false,
  className,
}: IconSidebarProps) {
  return (
    <div
      className={cn(
        'fixed inset-y-0 left-0 z-50 flex w-[72px] flex-col border-r border-zinc-800 bg-zinc-950',
        className
      )}
    >
      {/* Logo */}
      {logo && (
        <div className="flex h-16 items-center justify-center border-b border-zinc-800">
          {logo}
        </div>
      )}

      {/* Toggle Submenu Button */}
      {onToggleSubmenu && (
        <div className="flex items-center justify-center border-b border-zinc-800 py-3">
          <button
            onClick={onToggleSubmenu}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 transition-all hover:bg-zinc-800 hover:text-white"
            title={isSubmenuCollapsed ? 'Mostrar submenú' : 'Ocultar submenú'}
          >
            {isSubmenuCollapsed ? (
              <PanelLeft className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="flex flex-1 flex-col items-center gap-2 py-4 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={cn(
                'group relative flex h-12 w-12 items-center justify-center rounded-xl transition-all',
                isActive
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              )}
              title={item.name}
            >
              <Icon className="h-5 w-5" />
              
              {/* Badge */}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}

              {/* Tooltip */}
              <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-medium text-white shadow-xl group-hover:block">
                {item.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Items */}
      {bottomItems && bottomItems.length > 0 && (
        <div className="flex flex-col items-center gap-2 border-t border-zinc-800 py-4 px-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
                className={cn(
                  'group relative flex h-12 w-12 items-center justify-center rounded-xl transition-all',
                  item.id === 'logout'
                    ? 'text-red-400 hover:bg-red-500/10 hover:text-red-300'
                    : isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                )}
                title={item.name}
              >
                <Icon className="h-5 w-5" />
                <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-medium text-white shadow-xl group-hover:block">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default IconSidebar;
