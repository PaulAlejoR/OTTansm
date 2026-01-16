/**
 * DualSidebarHeader - Header integrado con el dual sidebar layout
 */

'use client';

import Link from 'next/link';
import { Search, Bell, User, ChevronDown, Settings, Menu, PanelLeftClose, PanelLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect, useRef } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';

export interface HeaderNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  href?: string;
}

export interface DualSidebarHeaderProps {
  notifications?: HeaderNotification[];
  onSearch?: (query: string) => void;
  showSearch?: boolean;
  showNotifications?: boolean;
  adminLink?: string;
  withSidebar?: boolean;
  isSidebarCollapsed?: boolean;
  className?: string;
}

export function DualSidebarHeader({
  notifications = [],
  onSearch,
  showSearch = true,
  showNotifications = true,
  isSidebarCollapsed = false,
  adminLink,
  withSidebar = true,
  className,
}: DualSidebarHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const { isAuthenticated, user, logout, isLoading } = useAuthContext();

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotificationsDropdown(false);
      }
    }

    if (showUserMenu || showNotificationsDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu, showNotificationsDropdown]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 h-16 w-full border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-sm',
        className
      )}
    >
      <div className="flex h-full items-center justify-between gap-4 px-4 lg:px-6">
        {/* Left spacer for balance */}
        <div className="flex-1"></div>

        {/* Search Bar - Centered */}
        {showSearch && (
          <form onSubmit={handleSearch} className="flex flex-1 justify-center">
            <div className="relative w-full max-w-2xl">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar..."
                className="h-10 w-full rounded-lg border border-zinc-700 bg-zinc-800 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </form>
        )}

        {/* Right Section */}
        <div className="flex flex-1 items-center justify-end gap-2">
          {/* Show Login and Register buttons if not authenticated */}
          {!isAuthenticated ? (
            <>
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-purple-400"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-purple-500/25"
              >
                Registrarse
              </Link>
            </>
          ) : (
            <>
              {/* Notifications */}
              {showNotifications && (
                <div ref={notificationsRef} className="relative">
                  <button
                    onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                    className="relative flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                    aria-label="Notificaciones"
                  >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {showNotificationsDropdown && (
                    <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-lg border border-zinc-800 bg-zinc-900 shadow-2xl backdrop-blur-sm">
                      <div className="border-b border-zinc-800 px-4 py-3">
                        <h3 className="text-sm font-semibold text-white">Notificaciones</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map((notification) => (
                            <Link
                              key={notification.id}
                              href={notification.href || '#'}
                              className={cn(
                                'block border-b border-zinc-800 px-4 py-3 transition-colors hover:bg-zinc-800',
                                !notification.read && 'bg-purple-500/5'
                              )}
                              onClick={() => setShowNotificationsDropdown(false)}
                            >
                              <div className="flex items-start gap-3">
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-white">
                                    {notification.title}
                                  </p>
                                  <p className="mt-1 text-xs text-zinc-400">{notification.message}</p>
                                  <p className="mt-1 text-xs text-zinc-500">{notification.time}</p>
                                </div>
                                {!notification.read && (
                                  <div className="h-2 w-2 rounded-full bg-purple-500" />
                                )}
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="px-4 py-8 text-center text-sm text-zinc-500">
                            No hay notificaciones
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* User Menu */}
              {user && (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 rounded-lg transition-colors hover:bg-zinc-800 px-2 py-1.5"
                    aria-label="Perfil de usuario"
                  >
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.firstName || 'Usuario'}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-sm font-medium text-white">
                        {user.firstName?.charAt(0).toUpperCase() ||
                          user.email?.charAt(0).toUpperCase() ||
                          'U'}
                      </div>
                    )}
                    <div className="hidden flex-col items-start sm:flex">
                      <span className="text-sm font-medium text-white">
                        {user.firstName || user.username || 'Usuario'}
                      </span>
                      {user.role && <span className="text-xs text-zinc-500">{user.role}</span>}
                    </div>
                    <ChevronDown className="hidden h-4 w-4 text-zinc-500 sm:block" />
                  </button>

                  {/* User Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-lg border-2 border-purple-500/20 bg-zinc-900/98 shadow-2xl backdrop-blur-md">
                      {/* Profiles Section */}
                      <div className="border-b border-zinc-800 p-4">
                        <button
                          className="w-full rounded-lg bg-purple-500/15 px-3 py-2.5 transition-colors hover:bg-purple-500/25"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-base font-semibold text-white">
                              {user?.firstName?.charAt(0).toUpperCase() ||
                                user?.email?.charAt(0).toUpperCase() ||
                                'U'}
                            </div>
                            <div className="flex-1 text-left">
                              <div className="text-sm font-semibold text-white">
                                {user?.firstName || user?.username || 'Usuario'}
                              </div>
                              {user?.email && (
                                <div className="text-xs text-zinc-400">{user.email}</div>
                              )}
                            </div>
                            <ChevronDown className="h-4 w-4 text-zinc-400" />
                          </div>
                        </button>

                        {/* Additional Profiles */}
                        <div className="mt-2 space-y-1">
                          {[
                            { name: 'Niños', emoji: '👶', bg: 'bg-green-500' },
                            { name: 'Mamá', emoji: '👩', bg: 'bg-yellow-500' },
                            { name: 'Beto', emoji: '👨', bg: 'bg-purple-500' },
                          ].map((profile) => (
                            <button
                              key={profile.name}
                              className="w-full rounded-lg px-3 py-2 transition-colors hover:bg-zinc-800"
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={cn(
                                    'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg',
                                    profile.bg
                                  )}
                                >
                                  {profile.emoji}
                                </div>
                                <div className="text-sm font-medium text-zinc-400">
                                  {profile.name}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Manage Profiles */}
                      <div className="border-b border-zinc-800 p-2">
                        <Link
                          href="/perfiles"
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                          Administra los perfiles
                        </Link>
                      </div>

                      {/* Menu Options */}
                      <div className="border-b border-zinc-800 p-2">
                        {[
                          {
                            href: '/ajustes',
                            label: 'Ajustes',
                            icon: (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <circle cx="12" cy="12" r="3" />
                                <path d="M12 1v6m0 6v6M3.93 3.93l4.24 4.24m8.48 8.48l4.24 4.24M1 12h6m6 0h6M3.93 20.07l4.24-4.24m8.48-8.48l4.24-4.24" />
                              </svg>
                            ),
                          },
                          {
                            href: '/perfil',
                            label: 'Perfil',
                            icon: (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                              </svg>
                            ),
                          },
                          {
                            href: '/suscripciones',
                            label: 'Suscripción',
                            icon: (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <rect x="2" y="5" width="20" height="14" rx="2" />
                                <line x1="2" y1="10" x2="22" y2="10" />
                              </svg>
                            ),
                          },
                          {
                            href: '/privacidad',
                            label: 'Privacidad y Términos',
                            icon: (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                              </svg>
                            ),
                          },
                          {
                            href: '/ayuda',
                            label: 'Ayuda',
                            icon: (
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01" />
                              </svg>
                            ),
                          },
                        ].map((option) => (
                          <Link
                            key={option.href}
                            href={option.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <span className="flex">{option.icon}</span>
                            {option.label}
                          </Link>
                        ))}
                      </div>

                      {/* Logout */}
                      <div className="p-2">
                        <button
                          onClick={async () => {
                            await logout();
                            setShowUserMenu(false);
                          }}
                          disabled={isLoading}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                          </svg>
                          {isLoading ? 'Cerrando...' : 'Cerrar sesión'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default DualSidebarHeader;
