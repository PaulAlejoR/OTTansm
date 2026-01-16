/**
 * SubSidebar - Sidebar secundario para submenús
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SubMenuItem {
  id: string;
  name: string;
  href: string;
  icon?: LucideIcon;
  badge?: number;
  isFavorite?: boolean;
}

export interface SubMenuSection {
  id: string;
  title?: string;
  items: SubMenuItem[];
  collapsible?: boolean;
}

export interface SubSidebarProps {
  title: string;
  email?: string;
  sections: SubMenuSection[];
  isOpen: boolean;
  onClose?: () => void;
  favorites?: SubMenuItem[];
  className?: string;
}

export function SubSidebar({
  title,
  email,
  sections,
  isOpen,
  onClose,
  favorites,
  className,
}: SubSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-y-0 left-[72px] z-40 w-64 border-r border-zinc-800 bg-zinc-900',
        className
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex flex-col border-b border-zinc-800 px-4 py-4">
          <h2 className="text-sm font-semibold text-white truncate">{title}</h2>
          {email && (
            <span className="text-xs text-zinc-500 truncate mt-0.5">{email}</span>
          )}
        </div>

        {/* Content */}
        <nav className="flex-1 overflow-y-auto">
          {/* Favorites Section */}
          {favorites && favorites.length > 0 && (
            <div className="px-3 py-3">
              <div className="flex items-center gap-2 px-2 mb-2">
                <Star className="h-3 w-3 text-zinc-500" />
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Favoritos
                </span>
              </div>
              <div className="space-y-0.5">
                {favorites.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-purple-600/20 text-purple-400'
                          : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                      )}
                    >
                      {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
                      <span className="truncate">{item.name}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className={cn(
                          'ml-auto rounded-full px-2 py-0.5 text-xs font-medium',
                          active ? 'bg-purple-600 text-white' : 'text-zinc-400'
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Sections */}
          {sections.map((section, idx) => (
            <div key={section.id} className="px-3 py-3">
              {section.title && (
                <div className="flex items-center gap-2 px-2 mb-2">
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    {section.title}
                  </span>
                </div>
              )}
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                        active
                          ? 'bg-purple-600/20 text-purple-400'
                          : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                      )}
                    >
                      {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
                      <span className="truncate flex-1">{item.name}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className={cn(
                          'rounded-full px-2 py-0.5 text-xs font-medium',
                          active ? 'bg-purple-600 text-white' : 'text-zinc-400'
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default SubSidebar;
