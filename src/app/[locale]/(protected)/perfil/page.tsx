'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useMyStats, useMyActivity } from '@/hooks/useSocial';
import { useMySubscription } from '@/hooks/useSubscription';
import { useMyPlaylistStats } from '@/hooks/usePlaylist';

// Avatar colors
const avatarColors = ['#1E88E5', '#4CAF50', '#FFC107', '#9C27B0', '#F44336', '#00BCD4'];

export default function PerfilPage() {
  // Fetch data from backend
  const { user, isLoading: authLoading } = useAuth();
  const { data: stats, isLoading: statsLoading } = useMyStats();
  const { data: activityData, isLoading: activityLoading } = useMyActivity({ limit: 3 });
  const { data: subscription, isLoading: subscriptionLoading } = useMySubscription();
  const { data: playlistStats, isLoading: playlistLoading } = useMyPlaylistStats();

  const isLoading = authLoading || statsLoading || activityLoading || subscriptionLoading || playlistLoading;

  // Transform user data
  const userStats = useMemo(() => {
    const avatarIndex = user?.id ? user.id.charCodeAt(0) % avatarColors.length : 0;
    const planName = subscription?.plan?.name || 'Básico';

    return {
      name: user?.firstName || user?.username || 'Usuario',
      email: user?.email || '',
      memberSince: user?.id ? 'Miembro activo' : '-',
      plan: planName,
      avatar: user?.avatarUrl || (user?.firstName?.[0] || user?.username?.[0] || 'U').toUpperCase(),
      color: avatarColors[avatarIndex],
      watchedHours: stats?.totalWatchTime ? Math.floor(stats.totalWatchTime / 3600) : 0,
      favorites: stats?.favoritesCount || 0,
      lists: playlistStats?.totalPlaylists || 0,
      followers: stats?.followersCount || 0,
    };
  }, [user, stats, subscription, playlistStats]);

  const menuSections = [
    {
      title: 'Mi Contenido',
      items: [
        { href: '/perfil/favoritos', label: 'Favoritos', icon: '❤️', count: userStats.favorites },
        { href: '/perfil/historial', label: 'Historial', icon: '🕐' },
        { href: '/perfil/listas', label: 'Mis Listas', icon: '📋', count: userStats.lists },
      ],
    },
    {
      title: 'Cuenta',
      items: [
        { href: '/perfil/editar', label: 'Editar Perfil', icon: '👤' },
        { href: '/perfil/suscripciones', label: 'Suscripción', icon: '💳', badge: userStats.plan },
        { href: '/perfiles', label: 'Administrar Perfiles', icon: '👥' },
      ],
    },
    {
      title: 'Configuración',
      items: [
        { href: '/perfil/configuracion/cuenta', label: 'Cuenta', icon: '⚙️' },
        { href: '/perfil/configuracion/notificaciones', label: 'Notificaciones', icon: '🔔' },
        { href: '/perfil/configuracion/privacidad', label: 'Privacidad', icon: '🔒' },
        { href: '/perfil/configuracion/preferencias', label: 'Preferencias', icon: '🎨' },
        { href: '/perfil/configuracion/seguridad', label: 'Seguridad', icon: '🛡️' },
      ],
    },
  ];

  // Transform activity data
  const recentActivity = useMemo(() => {
    if (!activityData?.data) {
      return [];
    }
    return activityData.data.slice(0, 3).map((activity) => ({
      type: activity.type,
      title: activity.content || activity.description || 'Actividad',
      time: formatRelativeTime(activity.createdAt),
      thumbnail: getActivityEmoji(activity.type),
    }));
  }, [activityData]);

  if (isLoading) {
    return (
      <div className="w-full min-h-full bg-[#0a0a0a] text-white pt-20 sm:pt-24 pb-12 sm:pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  // Helper functions
  function formatRelativeTime(date: string | Date): string {
    const now = new Date();
    const then = new Date(date);
    const diffMs = now.getTime() - then.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return 'Hace unos minutos';
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    return then.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }

  function getActivityEmoji(type: string): string {
    const emojis: Record<string, string> = {
      watch: '🎬',
      favorite: '❤️',
      list: '📋',
      follow: '👤',
      comment: '💬',
      like: '👍',
      share: '📤',
    };
    return emojis[type] || '📺';
  }

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pt-20 sm:pt-24 pb-12 sm:pb-20">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        {/* Header con Perfil */}
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-pink-900/30 border border-purple-500/20 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-4 sm:gap-6">
            {/* Avatar */}
            <div
              className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full flex items-center justify-center text-white text-4xl sm:text-5xl font-bold shadow-2xl"
              style={{ backgroundColor: userStats.color }}
            >
              {userStats.avatar}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">{userStats.name}</h1>
              <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4">{userStats.email}</p>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
                ⭐ {userStats.plan}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4 text-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-400">{userStats.watchedHours}</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Horas vistas</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-400">{userStats.favorites}</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Favoritos</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-pink-400">{userStats.lists}</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Listas</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-400">{userStats.followers}</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Seguidores</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Menu Sections */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {menuSections.map((section) => (
              <div key={section.title} className="bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">📂</span>
                  {section.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-purple-500/50 rounded-lg sm:rounded-xl p-3 sm:p-4 transition-all duration-300 hover:scale-105"
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <span className="text-xl sm:text-2xl">{item.icon}</span>
                        <span className="text-sm sm:text-base font-semibold group-hover:text-purple-400 transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {'count' in item && item.count && (
                          <span className="text-[10px] sm:text-xs bg-purple-600 text-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full font-bold">
                            {item.count}
                          </span>
                        )}
                        {'badge' in item && item.badge && (
                          <span className="text-[10px] sm:text-xs bg-gradient-to-r from-purple-600 to-blue-600 text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-bold">
                            {item.badge}
                          </span>
                        )}
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar - Actividad Reciente */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
                <span className="text-xl sm:text-2xl">⚡</span>
                Actividad Reciente
              </h2>
              <div className="space-y-2 sm:space-y-3">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="bg-zinc-900 border border-zinc-800 rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-purple-500/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className="text-2xl sm:text-3xl">{activity.thumbnail}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-xs sm:text-sm text-white line-clamp-1">
                          {activity.title}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">{activity.time}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Member Info */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
                <span className="text-xl sm:text-2xl">👤</span>
                Información
              </h2>
              <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Miembro desde</span>
                  <span className="font-semibold">{userStats.memberSince}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Plan</span>
                  <span className="font-semibold text-purple-400">{userStats.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Estado</span>
                  <span className="font-semibold text-green-400">Activo</span>
                </div>
              </div>
              <Link
                href="/perfil/editar"
                className="mt-3 sm:mt-4 block text-center bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg sm:rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
              >
                Editar Perfil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
