/**
 * AdminSubSidebar - Sidebar secundario para submenús
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SubMenuItem {
  id: string;
  name: string;
  href: string;
  icon?: LucideIcon;
  badge?: number;
  children?: SubMenuItem[];
}

export interface AdminSubSidebarProps {
  title: string;
  items: SubMenuItem[];
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
}

export function AdminSubSidebar({
  title,
  items,
  isOpen,
  onClose,
  className,
}: AdminSubSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-y-0 left-16 z-40 w-64 border-r border-zinc-800 bg-zinc-900',
        className
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center border-b border-zinc-800 px-4">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
        </div>

        {/* Items */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <div key={item.id}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-purple-600/20 text-purple-400'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {Icon && <Icon className="h-4 w-4" />}
                      <span>{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className={cn(
                          'rounded-full px-2 py-0.5 text-xs font-medium',
                          active ? 'bg-purple-600 text-white' : 'bg-zinc-700 text-zinc-300'
                        )}>
                          {item.badge}
                        </span>
                      )}
                      {item.children && item.children.length > 0 && (
                        <ChevronRight className="h-4 w-4 text-zinc-500" />
                      )}
                    </div>
                  </Link>

                  {/* Nested items */}
                  {item.children && item.children.length > 0 && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-zinc-800 pl-3">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const childActive = isActive(child.href);

                        return (
                          <Link
                            key={child.id}
                            href={child.href}
                            className={cn(
                              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                              childActive
                                ? 'bg-purple-600/10 text-purple-400'
                                : 'text-zinc-500 hover:bg-zinc-800 hover:text-white'
                            )}
                          >
                            {ChildIcon && <ChildIcon className="h-4 w-4" />}
                            <span>{child.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export default AdminSubSidebar;
