/**
 * AdminIconSidebar - Sidebar de iconos (menú principal)
 */

'use client';

import Link from 'next/link';
import { LucideIcon, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface IconNavItem {
  id: string;
  name: string;
  href?: string;
  icon: LucideIcon;
  badge?: number;
}

export interface AdminIconSidebarProps {
  items: IconNavItem[];
  activeItem: string;
  onItemClick: (id: string) => void;
  logo?: {
    icon?: LucideIcon;
    href?: string;
  };
  bottomItems?: IconNavItem[];
  className?: string;
}

export function AdminIconSidebar({
  items,
  activeItem,
  onItemClick,
  logo = { href: '/admin/dashboard' },
  bottomItems,
  className,
}: AdminIconSidebarProps) {
  const LogoIcon = logo.icon || Home;

  return (
    <div
      className={cn(
        'fixed inset-y-0 left-0 z-50 flex w-16 flex-col border-r border-zinc-800 bg-zinc-950',
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-center border-b border-zinc-800">
        <Link
          href={logo.href || '/admin/dashboard'}
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 transition-transform hover:scale-105"
        >
          <LogoIcon className="h-5 w-5 text-white" />
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-1 flex-col items-center gap-1 py-4">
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
                  ? 'bg-purple-600 text-white'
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
              <span className="absolute left-full ml-2 hidden whitespace-nowrap rounded-md bg-zinc-800 px-2 py-1 text-xs text-white group-hover:block">
                {item.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Items */}
      {bottomItems && bottomItems.length > 0 && (
        <div className="flex flex-col items-center gap-1 border-t border-zinc-800 py-4">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
                className={cn(
                  'group relative flex h-12 w-12 items-center justify-center rounded-xl transition-all',
                  item.id === 'logout'
                    ? 'text-red-400 hover:bg-red-500/10 hover:text-red-300'
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                )}
                title={item.name}
              >
                <Icon className="h-5 w-5" />
                <span className="absolute left-full ml-2 hidden whitespace-nowrap rounded-md bg-zinc-800 px-2 py-1 text-xs text-white group-hover:block">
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

export default AdminIconSidebar;
