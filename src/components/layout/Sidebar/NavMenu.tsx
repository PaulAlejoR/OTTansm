'use client';

import NotificationBell from '@/components/shared/Notifications/NotificationBell';
import UserMenu from '@/components/shared/User/UserMenu';
import MessagesMenu from '@/components/shared/Messages/MessagesMenu';
import Image from 'next/image';
import { useState } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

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
  const router = useRouter();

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
      className="h-full bg-white border-b flex items-center"
      style={{ borderBottomColor: `${THEME.primary}20` }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Grid de 3 columnas: Left - Center - Right */}
        <div className="grid grid-cols-3 items-center gap-4">
          
          {/* Left Side - Mobile Menu + Logo + Institution Name */}
          <div className="flex items-center gap-3 col-span-3 lg:col-span-1">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg transition-colors flex-shrink-0"
              style={{ 
                backgroundColor: THEME.light,
                color: THEME.primary 
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = THEME.hover}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = THEME.light}
              aria-label="Abrir menú"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Institution Logo & Name */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {/* Logo */}
              <div className="flex-shrink-0 w-10 h-10 relative">
                {!logoError ? (
                  <Image
                    src="/image/logo.png"
                    alt="Logo Admin Panel"
                    fill
                    className="object-contain"
                    onError={() => setLogoError(true)}
                    priority
                  />
                ) : (
                  // Fallback: Mostrar iniciales si el logo falla
                  <div 
                    className="w-full h-full rounded-lg flex items-center justify-center text-white font-bold text-sm"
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
                    className="text-base sm:text-lg lg:text-xl font-bold truncate"
                    style={{ color: THEME.primary }}
                  >
                    Admin Panel
                  </h1>
                  {/* Separator & Page Title (Hidden on mobile) */}
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-600 truncate">
                      {pageTitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Search Bar */}
          <div className="hidden lg:flex justify-center col-span-1">
            <div className="w-full max-w-md">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg 
                    className="h-5 w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    style={{ color: THEME.primary }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Buscar estudiantes, productos, órdenes..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border-2 transition-all focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: THEME.light,
                    borderColor: 'transparent',
                    color: '#374151'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = THEME.primary;
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.backgroundColor = THEME.light;
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Search + Messages + Notifications + Cart + User */}
          <div className="flex items-center justify-end gap-3 col-span-3 lg:col-span-1">
            {/* Mobile Search Button */}
            <button 
              className="lg:hidden p-2 rounded-lg transition-colors flex-shrink-0"
              style={{ 
                backgroundColor: THEME.light,
                color: THEME.primary 
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = THEME.hover}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = THEME.light}
              aria-label="Buscar"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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