'use client';

import Link from 'next/link';
import {
  Bell,
  Video,
  Heart,
  MessageCircle,
  UserPlus,
  Tv,
  Calendar,
  Check,
  CheckCheck,
  Trash2,
  Settings,
  Loader2,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useNotificationPanel } from '@/hooks/useNotification';
import type { INotification } from '@/types/notification.types';
import { NotificationType } from '@/types/notification.types';

// Mapear tipos de notificación a iconos y estilos
const getNotificationConfig = (type: NotificationType) => {
  const configs: Record<string, { icon: typeof Video; color: string }> = {
    [NotificationType.NEW_VIDEO]: { icon: Video, color: 'bg-blue-500/20 text-blue-400' },
    [NotificationType.VIDEO_LIKED]: { icon: Heart, color: 'bg-red-500/20 text-red-400' },
    [NotificationType.VIDEO_COMMENTED]: { icon: MessageCircle, color: 'bg-purple-500/20 text-purple-400' },
    [NotificationType.COMMENT_REPLY]: {
      icon: MessageCircle,
      color: 'bg-purple-500/20 text-purple-400',
    },
    [NotificationType.NEW_FOLLOWER]: { icon: UserPlus, color: 'bg-green-500/20 text-green-400' },
    [NotificationType.LIVE_STARTED]: { icon: Tv, color: 'bg-orange-500/20 text-orange-400' },
    [NotificationType.REMINDER]: { icon: Calendar, color: 'bg-yellow-500/20 text-yellow-400' },
  };
  return configs[type] || { icon: Bell, color: 'bg-zinc-500/20 text-zinc-400' };
};

// Formatear fecha relativa
const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Ahora';
  if (diffMins < 60) return `Hace ${diffMins} minutos`;
  if (diffHours < 24) return `Hace ${diffHours} horas`;
  if (diffDays === 1) return 'Hace 1 día';
  return `Hace ${diffDays} días`;
};

export default function NotificacionesPage() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  // Hook de notificaciones
  const {
    notifications,
    unreadNotifications,
    unreadCount,
    total,
    isLoading,
    error,
    refetch,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    isMarkingRead,
    isMarkingAllRead,
    isDeleting,
  } = useNotificationPanel();

  // Filtrar notificaciones
  const filteredNotifications = useMemo(() => {
    if (filter === 'unread') {
      return unreadNotifications;
    }
    return notifications;
  }, [filter, notifications, unreadNotifications]);

  // Handlers
  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id);
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
  };

  const handleDelete = async (id: string) => {
    await deleteNotification(id);
  };

  // Estado de carga
  if (isLoading) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-red-500" />
          <p className="text-gray-400">Cargando notificaciones...</p>
        </div>
      </div>
    );
  }

  // Estado de error
  if (error) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <Bell className="mx-auto mb-4 h-16 w-16 text-gray-600" />
          <p className="mb-4 text-red-400">Error al cargar las notificaciones</p>
          <button
            onClick={() => refetch()}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[2000px] px-3 pt-20 pb-8 sm:px-4 sm:pt-24 sm:pb-12 md:px-6 md:pb-16 lg:px-8 lg:pb-20 xl:px-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Notificaciones</h1>
              {unreadCount > 0 && (
                <p className="mt-1 text-xs text-zinc-400 sm:mt-2 sm:text-sm">
                  Tienes {unreadCount} notificación{unreadCount !== 1 ? 'es' : ''} sin leer
                </p>
              )}
            </div>
            <Link
              href="/ajustes/notificaciones"
              className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-700"
            >
              <Settings className="h-4 w-4" />
              Configurar
            </Link>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              Todas ({total})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              Sin leer ({unreadCount})
            </button>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                disabled={isMarkingAllRead}
                className="flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
              >
                {isMarkingAllRead ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCheck className="h-4 w-4" />
                )}
                Marcar todas como leídas
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <div className="space-y-2">
            {filteredNotifications.map((notification: INotification) => {
              const config = getNotificationConfig(notification.type as NotificationType);
              const IconComponent = config.icon;

              return (
                <div
                  key={notification.id}
                  className={`group relative overflow-hidden rounded-xl border transition-all hover:border-zinc-700 ${
                    notification.isRead
                      ? 'border-zinc-800 bg-zinc-900/30'
                      : 'border-zinc-700 bg-zinc-900/80'
                  }`}
                >
                  <Link href={notification.actionUrl || '#'} className="block p-4">
                    <div className="flex gap-4">
                      {/* Icon/Avatar */}
                      <div className="flex-shrink-0">
                        {notification.imageUrl ? (
                          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full">
                            <img
                              src={notification.imageUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-full ${config.color}`}
                          >
                            <IconComponent className="h-5 w-5" />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm">
                              <span className="font-semibold text-white">{notification.title}</span>{' '}
                              <span className="text-zinc-400">{notification.body}</span>
                            </p>
                            <p className="mt-1 text-xs text-zinc-500">
                              {formatRelativeTime(notification.createdAt)}
                            </p>
                          </div>

                          {/* Type Badge */}
                          <div className={`flex-shrink-0 rounded-full p-2 ${config.color}`}>
                            <IconComponent className="h-4 w-4" />
                          </div>
                        </div>

                        {/* Special Badge for Live */}
                        {notification.type === NotificationType.LIVE_STARTED && (
                          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                            EN VIVO
                          </div>
                        )}
                      </div>

                      {/* Unread Indicator */}
                      {!notification.isRead && (
                        <div className="absolute top-4 right-4">
                          <div className="h-2 w-2 rounded-full bg-red-600" />
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Actions (visible on hover) */}
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    {!notification.isRead && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleMarkAsRead(notification.id);
                        }}
                        disabled={isMarkingRead}
                        className="rounded-lg bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white disabled:opacity-50"
                        title="Marcar como leída"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete(notification.id);
                      }}
                      disabled={isDeleting}
                      className="rounded-lg bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-red-900/50 hover:text-red-400 disabled:opacity-50"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <Bell className="h-10 w-10 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              {filter === 'unread'
                ? 'No tienes notificaciones sin leer'
                : 'No tienes notificaciones'}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              {filter === 'unread'
                ? 'Todas tus notificaciones están al día'
                : 'Las notificaciones aparecerán aquí cuando haya actividad'}
            </p>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 rounded-xl border border-blue-900/50 bg-blue-950/30 p-4">
          <div className="flex gap-3">
            <Bell className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" />
            <div>
              <h3 className="font-semibold text-blue-400">Gestiona tus notificaciones</h3>
              <p className="mt-1 text-sm text-blue-300/80">
                Puedes personalizar qué notificaciones recibes en la{' '}
                <Link href="/ajustes/notificaciones" className="underline hover:text-blue-300">
                  configuración
                </Link>
                . Controla los avisos de nuevos videos, comentarios, transmisiones en vivo y más.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
