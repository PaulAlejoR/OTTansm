/**
 * AdminSidebar - Sidebar de navegación del admin
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useCallback } from 'react';
import { X, Home, LogOut, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminNavItem, NavItemConfig } from './AdminNavItem';

export interface AdminSidebarProps {
  navigation: NavItemConfig[];
  isOpen: boolean;
  onClose: () => void;
  logo?: {
    icon?: LucideIcon;
    text?: string;
    href?: string;
  };
  onLogout?: () => void;
  className?: string;
}

export function AdminSidebar({
  navigation,
  isOpen,
  onClose,
  logo = { text: 'Admin', href: '/admin/dashboard' },
  onLogout,
  className,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = useCallback((name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }, []);

  const isActive = useCallback(
    (href: string) => {
      return pathname === href || pathname.startsWith(href + '/');
    },
    [pathname]
  );

  const LogoIcon = logo.icon || Home;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 transform border-r border-zinc-800 bg-zinc-900 transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0',
          className
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-6">
            <Link href={logo.href || '/admin/dashboard'} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                <LogoIcon className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">{logo.text}</span>
            </Link>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white lg:hidden"
              aria-label="Cerrar menú"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <div className="space-y-1">
              {navigation.map((item) => (
                <AdminNavItem
                  key={item.name}
                  item={item}
                  isActive={isActive}
                  isExpanded={expandedItems.includes(item.name)}
                  onToggleExpand={() => toggleExpanded(item.name)}
                />
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="border-t border-zinc-800 p-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
            >
              <Home className="h-5 w-5" />
              <span>Ir al sitio</span>
            </Link>
            {onLogout && (
              <button
                onClick={onLogout}
                className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-zinc-800 hover:text-red-300"
              >
                <LogOut className="h-5 w-5" />
                <span>Cerrar sesión</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminSidebar;
