/**
 * AdminDualSidebar - Layout con doble sidebar (iconos + submenú)
 */

'use client';

import { useState, useCallback, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { LucideIcon, Menu, Home, LogOut, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminIconSidebar, IconNavItem } from './AdminIconSidebar';
import { AdminSubSidebar, SubMenuItem } from './AdminSubSidebar';
import { AdminTopBar } from './AdminTopBar';

export interface DualSidebarSection {
  id: string;
  name: string;
  icon: LucideIcon;
  badge?: number;
  items: SubMenuItem[];
}

export interface AdminDualSidebarProps {
  children: React.ReactNode;
  sections: DualSidebarSection[];
  title?: string;
  user?: {
    name?: string;
    avatar?: string;
  };
  logo?: {
    icon?: LucideIcon;
    href?: string;
  };
  topBarActions?: React.ReactNode;
  onLogout?: () => void;
  className?: string;
}

export function AdminDualSidebar({
  children,
  sections,
  title = 'Panel de Administración',
  user = { name: 'Admin User' },
  logo,
  topBarActions,
  onLogout,
  className,
}: AdminDualSidebarProps) {
  const pathname = usePathname();
  
  // Determinar sección activa basada en la ruta
  const getActiveSectionFromPath = useCallback(() => {
    for (const section of sections) {
      for (const item of section.items) {
        if (pathname.startsWith(item.href)) {
          return section.id;
        }
      }
    }
    return sections[0]?.id || '';
  }, [pathname, sections]);

  const [activeSection, setActiveSection] = useState<string>(getActiveSectionFromPath);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Convertir sections a IconNavItems
  const iconItems: IconNavItem[] = useMemo(
    () =>
      sections.map((section) => ({
        id: section.id,
        name: section.name,
        icon: section.icon,
        badge: section.badge,
      })),
    [sections]
  );

  // Items del footer (settings, logout)
  const bottomItems: IconNavItem[] = useMemo(
    () => [
      { id: 'settings', name: 'Configuración', icon: Settings },
      ...(onLogout ? [{ id: 'logout', name: 'Cerrar sesión', icon: LogOut }] : []),
    ],
    [onLogout]
  );

  // Obtener la sección activa
  const currentSection = useMemo(
    () => sections.find((s) => s.id === activeSection),
    [sections, activeSection]
  );

  const handleIconClick = useCallback(
    (id: string) => {
      if (id === 'logout' && onLogout) {
        onLogout();
        return;
      }
      if (id === 'settings') {
        // Navegar a settings si existe
        setActiveSection(id);
        return;
      }
      setActiveSection(id);
    },
    [onLogout]
  );

  return (
    <div className={cn('min-h-screen bg-zinc-950', className)}>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Icon Sidebar (siempre visible en desktop) */}
      <div className="hidden lg:block">
        <AdminIconSidebar
          items={iconItems}
          activeItem={activeSection}
          onItemClick={handleIconClick}
          logo={logo}
          bottomItems={bottomItems}
        />
      </div>

      {/* Sub Sidebar */}
      <div className="hidden lg:block">
        {currentSection && (
          <AdminSubSidebar
            title={currentSection.name}
            items={currentSection.items}
            isOpen={true}
          />
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex transform transition-transform duration-300 lg:hidden',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <AdminIconSidebar
          items={iconItems}
          activeItem={activeSection}
          onItemClick={handleIconClick}
          logo={logo}
          bottomItems={bottomItems}
        />
        {currentSection && (
          <AdminSubSidebar
            title={currentSection.name}
            items={currentSection.items}
            isOpen={true}
            className="relative left-0"
          />
        )}
      </div>

      {/* Main Content */}
      <div className="lg:pl-80">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-zinc-800 bg-zinc-900/95 px-4 backdrop-blur-sm lg:px-8">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="text-zinc-400 hover:text-white lg:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex flex-1 items-center justify-between">
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <div className="flex items-center gap-3">
              {topBarActions}
              {user && (
                <div className="flex items-center gap-3">
                  <span className="hidden text-sm text-zinc-400 sm:block">
                    {user.name || 'Admin User'}
                  </span>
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

        {/* Page Content */}
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default AdminDualSidebar;
