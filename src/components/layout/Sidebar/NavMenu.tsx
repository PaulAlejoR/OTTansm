'use client';

import NotificationBell from '@/components/shared/Notifications/NotificationBell';
import UserMenu from '@/components/shared/User/UserMenu';
import MessagesMenu from '@/components/shared/Messages/MessagesMenu';
import Image from 'next/image';
import { useState } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';

const THEME = {
  primary: '#6366f1',
  light: '#eef2ff',
  hover: '#e0e7ff',
};

interface NavMenuProps {
  pageTitle: string;
  onMenuClick: () => void;
}

export default function NavMenu({ pageTitle, onMenuClick }: NavMenuProps) {
  const [logoError, setLogoError] = useState(false);
  const { user, isAuthenticated, logout } = useAuthContext();

  // Manejar logout con redirección
  const handleLogout = async () => {
    try {
      await logout();
      // Forzar recarga de la página para asegurar que se limpie todo el estado
      window.location.href = '/';
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      // Redirigir de todos modos para limpiar el estado
      window.location.href = '/';
    }
  };

  // Obtener nombre completo del usuario
  const getUserFullName = () => {
    if (!user) return 'Usuario';
    const firstName = user.firstName || '';
    const lastName = user.lastName || '';
    return `${firstName} ${lastName}`.trim() || user.username || 'Usuario';
  };

  // Obtener iniciales del nombre del usuario
  const getUserInitials = () => {
    if (!user) return 'U';
    if (user.firstName && user.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    if (user.username) {
      return user.username.substring(0, 2).toUpperCase();
    }
    return 'U';
  };

  return (
    <div
      className="flex h-full items-center border-b bg-black"
      style={{ borderBottomColor: '#1f2937' }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Grid de 3 columnas: Left - Center - Right */}
        <div className="grid grid-cols-3 items-center gap-4">
          {/* Left Side - Mobile Menu + Logo + Institution Name */}
          <div className="col-span-3 flex items-center gap-3 lg:col-span-1">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuClick}
              className="flex-shrink-0 rounded-lg p-2 transition-colors lg:hidden"
              style={{
                backgroundColor: '#1f2937',
                color: THEME.primary,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#374151')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1f2937')}
              aria-label="Abrir menú"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Institution Logo & Name */}
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {/* Logo */}
              <div className="relative h-10 w-10 flex-shrink-0">
                {!logoError ? (
                  <Image
                    src="/Logo-Anesma.png"
                    alt="Logo Admin Panel"
                    fill
                    className="object-contain"
                    onError={() => setLogoError(true)}
                    priority
                  />
                ) : (
                  // Fallback: Mostrar iniciales si el logo falla
                  <div
                    className="flex h-full w-full items-center justify-center rounded-lg text-sm font-bold text-white"
                    style={{ backgroundColor: THEME.primary }}
                  >
                    AP
                  </div>
                )}
              </div>

              {/* Institution Name + Page Title */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h1
                    className="truncate text-base font-bold sm:text-lg lg:text-xl"
                    style={{ color: THEME.primary }}
                  >
                    Admin Panel
                  </h1>
                  {/* Separator & Page Title (Hidden on mobile) */}
                  <div className="hidden items-center gap-2 sm:flex">
                    <span className="text-gray-600">|</span>
                    <span className="truncate text-sm text-gray-400">{pageTitle}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Search Bar */}
          <div className="col-span-1 hidden justify-center lg:flex">
            <div className="w-full max-w-md">
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    style={{ color: THEME.primary }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Buscar estudiantes, productos, órdenes..."
                  className="w-full rounded-lg border-2 py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-2 focus:outline-none"
                  style={{
                    backgroundColor: '#1f2937',
                    borderColor: 'transparent',
                    color: '#f3f4f6',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = THEME.primary;
                    e.currentTarget.style.backgroundColor = '#111827';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.backgroundColor = '#1f2937';
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Search + Messages + Notifications + Cart + User */}
          <div className="col-span-3 flex items-center justify-end gap-3 lg:col-span-1">
            {/* Mobile Search Button */}
            <button
              className="flex-shrink-0 rounded-lg p-2 transition-colors lg:hidden"
              style={{
                backgroundColor: '#1f2937',
                color: THEME.primary,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#374151')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1f2937')}
              aria-label="Buscar"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Messages Menu Component */}
            <MessagesMenu unreadCount={2} />

            {/* Notification Bell */}
            <NotificationBell />

            {/* User Menu Component */}
            {isAuthenticated && user ? (
              <UserMenu
                userName={getUserFullName()}
                userEmail={user.email}
                userRole={user.role}
                userInitials={getUserInitials()}
                userAvatar={user.avatarUrl || undefined}
                onLogout={handleLogout}
              />
            ) : (
              <UserMenu
                userName="Invitado"
                userEmail="guest@example.com"
                userRole="Invitado"
                userInitials="IN"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
