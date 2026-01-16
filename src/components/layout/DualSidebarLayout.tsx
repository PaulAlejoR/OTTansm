/**
 * DualSidebarLayout - Layout con doble sidebar (iconos + submenú)
 */

'use client';

import React, { useState, useCallback, useMemo, cloneElement, isValidElement } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LucideIcon, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IconSidebar, IconNavItem } from './IconSidebar';
import { SubSidebar, SubMenuItem, SubMenuSection } from './SubSidebar';

export interface SidebarSection {
  id: string;
  name: string;
  icon: LucideIcon;
  badge?: number;
  title?: string;
  email?: string;
  favorites?: SubMenuItem[];
  sections: SubMenuSection[];
}

export interface DualSidebarLayoutProps {
  children: React.ReactNode;
  sidebarSections: SidebarSection[];
  logo?: React.ReactNode;
  bottomItems?: IconNavItem[];
  onBottomItemClick?: (id: string) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  showSidebar?: boolean;
  className?: string;
}

export function DualSidebarLayout({
  children,
  sidebarSections,
  logo,
  bottomItems,
  onBottomItemClick,
  header,
  footer,
  showSidebar = true,
  className,
}: DualSidebarLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  
  // Determinar sección activa basada en la ruta
  const getActiveSectionFromPath = useCallback(() => {
    for (const section of sidebarSections) {
      for (const menuSection of section.sections) {
        for (const item of menuSection.items) {
          if (pathname.startsWith(item.href)) {
            return section.id;
          }
        }
      }
      // Check favorites too
      if (section.favorites) {
        for (const fav of section.favorites) {
          if (pathname.startsWith(fav.href)) {
            return section.id;
          }
        }
      }
    }
    return sidebarSections[0]?.id || '';
  }, [pathname, sidebarSections]);

  const [activeSection, setActiveSection] = useState<string>(getActiveSectionFromPath);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  // Convertir sections a IconNavItems
  const iconItems: IconNavItem[] = useMemo(
    () =>
      sidebarSections.map((section) => ({
        id: section.id,
        name: section.name,
        icon: section.icon,
        badge: section.badge,
      })),
    [sidebarSections]
  );

  // Obtener la sección activa
  const currentSection = useMemo(
    () => sidebarSections.find((s) => s.id === activeSection),
    [sidebarSections, activeSection]
  );

  const handleIconClick = useCallback(
    (id: string) => {
      // Check if it's a bottom item
      if (bottomItems?.some(item => item.id === id)) {
        onBottomItemClick?.(id);
        return;
      }
      setActiveSection(id);
    },
    [bottomItems, onBottomItemClick]
  );

  const handleBottomClick = useCallback(
    (id: string) => {
      onBottomItemClick?.(id);
    },
    [onBottomItemClick]
  );

  return (
    <div className={cn('relative min-h-screen bg-zinc-950 z-50', className)}>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Desktop Sidebars */}
      {showSidebar && (
        <div className="hidden lg:block">
          <IconSidebar
            items={iconItems}
            activeItem={activeSection}
            onItemClick={handleIconClick}
            logo={logo}
            bottomItems={bottomItems}
            onToggleSubmenu={toggleSidebar}
            isSubmenuCollapsed={isCollapsed}
          />
          {currentSection && !isCollapsed && (
            <SubSidebar
              title={currentSection.title || currentSection.name}
              email={currentSection.email}
              sections={currentSection.sections}
              favorites={currentSection.favorites}
              isOpen={true}
            />
          )}
        </div>
      )}

      {/* Mobile Menu */}
      {showSidebar && (
        <>
          <div
            className={cn(
              'fixed inset-y-0 left-0 z-40 flex transform transition-transform duration-300 lg:hidden',
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            )}
          >
            <IconSidebar
              items={iconItems}
              activeItem={activeSection}
              onItemClick={handleIconClick}
              logo={logo}
              bottomItems={bottomItems}
            />
            {currentSection && (
              <SubSidebar
                title={currentSection.title || currentSection.name}
                email={currentSection.email}
                sections={currentSection.sections}
                favorites={currentSection.favorites}
                isOpen={true}
                className="relative left-0"
              />
            )}
            {/* Close button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-0 top-4 translate-x-full rounded-r-lg bg-zinc-800 p-2 text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="fixed left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-zinc-400 hover:text-white lg:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Main Content */}
      <div className={cn('min-h-screen', showSidebar && 'lg:pl-[72px]', showSidebar && !isCollapsed && 'lg:pl-[calc(72px+256px)]')}>
        {/* Header */}
        {header && (
          <div className="w-full">
            {isValidElement(header)
              ? cloneElement(header, {
                  withSidebar: showSidebar,
                  isSidebarCollapsed: isCollapsed,
                } as any)
              : header}
          </div>
        )}
        
        {/* Page Content */}
        <div className="w-full pt-16">{children}</div>
        
        {/* Footer */}
        {footer && <div className="w-full">{footer}</div>}
      </div>
    </div>
  );
}

export default DualSidebarLayout;
