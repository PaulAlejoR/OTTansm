/**
 * AdminNavItem - Item de navegación del sidebar admin
 */

'use client';

import Link from 'next/link';
import { ChevronDown, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItemConfig {
  name: string;
  href: string;
  icon: LucideIcon;
  children?: NavItemConfig[];
}

export interface AdminNavItemProps {
  item: NavItemConfig;
  isActive: (href: string) => boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function AdminNavItem({
  item,
  isActive,
  isExpanded,
  onToggleExpand,
}: AdminNavItemProps) {
  const Icon = item.icon;
  const active = isActive(item.href);

  // Item con hijos (expandible)
  if (item.children) {
    return (
      <div>
        <button
          onClick={onToggleExpand}
          className={cn(
            'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors',
            active
              ? 'bg-purple-600 text-white'
              : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
          )}
        >
          <div className="flex items-center gap-3">
            <Icon className="h-5 w-5" />
            <span>{item.name}</span>
          </div>
          <ChevronDown
            className={cn('h-4 w-4 transition-transform', isExpanded && 'rotate-180')}
          />
        </button>

        {/* Sub-items */}
        {isExpanded && (
          <div className="mt-1 ml-4 space-y-1">
            {item.children.map((child) => {
              const ChildIcon = child.icon;
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive(child.href)
                      ? 'bg-purple-600/20 text-purple-400'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  )}
                >
                  <ChildIcon className="h-4 w-4" />
                  <span>{child.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Item simple (sin hijos)
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        active
          ? 'bg-purple-600 text-white'
          : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{item.name}</span>
    </Link>
  );
}

export default AdminNavItem;
