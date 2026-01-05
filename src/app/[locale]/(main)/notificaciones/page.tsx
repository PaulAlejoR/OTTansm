'use client';

import Link from 'next/link';
import { Bell, Video, Heart, MessageCircle, UserPlus, Tv, Calendar, Check, CheckCheck, Trash2, Settings } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

interface Notification {
  id: number;
  type: 'video' | 'like' | 'comment' | 'subscribe' | 'live' | 'reminder';
  title: string;
  message: string;
  thumbnail?: string;
  time: string;
  read: boolean;
  link: string;
  avatar?: string;
}

export default function NotificacionesPage() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'video',
      title: 'Canal Discovery',
      message: 'subió un nuevo video: "Los Secretos del Océano Profundo"',
      thumbnail: 'CD',
      time: 'Hace 5 minutos',
      read: false,
      link: '/video/1',
    },
    {
      id: 2,
      type: 'live',
      title: 'Canal Deportes',
      message: 'está transmitiendo en vivo: "Partido Final 2024"',
      thumbnail: 'CD',
      time: 'Hace 15 minutos',
      read: false,
      link: '/live/1',
    },
    {
      id: 3,
      type: 'comment',
      title: 'María García',
      message: 'comentó en tu video: "¡Excelente contenido, muy informativo!"',
      avatar: 'MG',
      time: 'Hace 1 hora',
      read: false,
      link: '/video/2',
    },
    {
      id: 4,
      type: 'like',
      title: 'Juan Pérez',
      message: 'le gustó tu comentario en "Documental de Naturaleza"',
      avatar: 'JP',
      time: 'Hace 2 horas',
      read: true,
      link: '/video/3',
    },
    {
      id: 5,
      type: 'subscribe',
      title: 'Carlos López',
      message: 'se suscribió a tu canal',
      avatar: 'CL',
      time: 'Hace 3 horas',
      read: true,
      link: '/canal/4',
    },
    {
      id: 6,
      type: 'reminder',
      title: 'Recordatorio',
      message: 'El estreno de "Serie Épica - Temporada 2" es hoy a las 20:00',
      time: 'Hace 4 horas',
      read: true,
      link: '/video/5',
    },
    {
      id: 7,
      type: 'video',
      title: 'TechChannel',
      message: 'subió un nuevo video: "Inteligencia Artificial en 2024"',
      thumbnail: 'TC',
      time: 'Hace 5 horas',
      read: true,
      link: '/video/6',
    },
    {
      id: 8,
      type: 'comment',
      title: 'Ana Martínez',
      message: 'respondió a tu comentario',
      avatar: 'AM',
      time: 'Hace 6 horas',
      read: true,
      link: '/video/7',
    },
    {
      id: 9,
      type: 'like',
      title: 'Pedro Sánchez',
      message: 'le gustó tu video: "Tutorial de Cocina"',
      avatar: 'PS',
      time: 'Hace 8 horas',
      read: true,
      link: '/video/8',
    },
    {
      id: 10,
      type: 'video',
      title: 'Cine Clásico',
      message: 'subió un nuevo video: "Películas de los 80s"',
      thumbnail: 'CC',
      time: 'Hace 12 horas',
      read: true,
      link: '/video/9',
    },
    {
      id: 11,
      type: 'subscribe',
      title: 'Laura Fernández',
      message: 'se suscribió a tu canal',
      avatar: 'LF',
      time: 'Hace 1 día',
      read: true,
      link: '/canal/10',
    },
    {
      id: 12,
      type: 'video',
      title: 'Canal Música',
      message: 'subió un nuevo video: "Los Mejores Hits 2024"',
      thumbnail: 'CM',
      time: 'Hace 1 día',
      read: true,
      link: '/video/11',
    },
  ]);

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'like':
        return <Heart className="h-5 w-5" />;
      case 'comment':
        return <MessageCircle className="h-5 w-5" />;
      case 'subscribe':
        return <UserPlus className="h-5 w-5" />;
      case 'live':
        return <Tv className="h-5 w-5" />;
      case 'reminder':
        return <Calendar className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getNotificationColor = (type: Notification['type']) => {
    switch (type) {
      case 'video':
        return 'bg-blue-500/20 text-blue-400';
      case 'like':
        return 'bg-red-500/20 text-red-400';
      case 'comment':
        return 'bg-purple-500/20 text-purple-400';
      case 'subscribe':
        return 'bg-green-500/20 text-green-400';
      case 'live':
        return 'bg-orange-500/20 text-orange-400';
      case 'reminder':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-zinc-500/20 text-zinc-400';
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const deleteAllRead = () => {
    setNotifications(notifications.filter(n => !n.read));
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Notificaciones</h1>
              {unreadCount > 0 && (
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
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
              Todas ({notifications.length})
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
                onClick={markAllAsRead}
                className="flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                <CheckCheck className="h-4 w-4" />
                Marcar todas como leídas
              </button>
            )}
            {notifications.some(n => n.read) && (
              <button
                onClick={deleteAllRead}
                className="flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
              >
                <Trash2 className="h-4 w-4" />
                Eliminar leídas
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <div className="space-y-2">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`group relative overflow-hidden rounded-xl border transition-all hover:border-zinc-700 ${
                  notification.read
                    ? 'border-zinc-800 bg-zinc-900/30'
                    : 'border-zinc-700 bg-zinc-900/80'
                }`}
              >
                <Link href={notification.link} className="block p-4">
                  <div className="flex gap-4">
                    {/* Icon/Avatar */}
                    <div className="flex-shrink-0">
                      {notification.thumbnail || notification.avatar ? (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white">
                          {notification.thumbnail || notification.avatar}
                        </div>
                      ) : (
                        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${getNotificationColor(notification.type)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="font-semibold text-white">
                              {notification.title}
                            </span>{' '}
                            <span className="text-zinc-400">
                              {notification.message}
                            </span>
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            {notification.time}
                          </p>
                        </div>

                        {/* Type Badge */}
                        <div className={`flex-shrink-0 rounded-full p-2 ${getNotificationColor(notification.type)}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>

                      {/* Special Badge for Live */}
                      {notification.type === 'live' && (
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                          EN VIVO
                        </div>
                      )}
                    </div>

                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div className="absolute right-4 top-4">
                        <div className="h-2 w-2 rounded-full bg-red-600" />
                      </div>
                    )}
                  </div>
                </Link>

                {/* Actions (visible on hover) */}
                <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  {!notification.read && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        markAsRead(notification.id);
                      }}
                      className="rounded-lg bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
                      title="Marcar como leída"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteNotification(notification.id);
                    }}
                    className="rounded-lg bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-red-900/50 hover:text-red-400"
                    title="Eliminar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <Bell className="h-10 w-10 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              {filter === 'unread' ? 'No tienes notificaciones sin leer' : 'No tienes notificaciones'}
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
            <Bell className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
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
