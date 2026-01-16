/**
 * AdminShell - Layout shell completo del admin
 */

'use client';

import { useState, useCallback } from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopBar } from './AdminTopBar';
import { NavItemConfig } from './AdminNavItem';

export interface AdminShellProps {
  children: React.ReactNode;
  navigation: NavItemConfig[];
  title?: string;
  user?: {
    name?: string;
    avatar?: string;
  };
  logo?: {
    icon?: LucideIcon;
    text?: string;
    href?: string;
  };
  topBarActions?: React.ReactNode;
  onLogout?: () => void;
  className?: string;
}

export function AdminShell({
  children,
  navigation,
  title = 'Panel de Administración',
  user = { name: 'Admin User' },
  logo,
  topBarActions,
  onLogout,
  className,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className={cn('min-h-screen bg-zinc-950', className)}>
      {/* Sidebar */}
      <AdminSidebar
        navigation={navigation}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
        logo={logo}
        onLogout={onLogout}
      />

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <AdminTopBar
          title={title}
          user={user}
          onMenuClick={openSidebar}
          actions={topBarActions}
        />

        {/* Page content */}
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default AdminShell;
