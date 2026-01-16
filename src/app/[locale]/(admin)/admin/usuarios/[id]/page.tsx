'use client';

import Link from 'next/link';
import { User, Mail, Calendar, Clock, Shield, Activity, Edit, Ban, CheckCircle, Video, MessageCircle, Heart, Eye, Loader2, ArrowLeft, XCircle } from 'lucide-react';
import { use, useState } from 'react';
import { useAdminUser, useUserStats, useBanUser, useUnbanUser, useSuspendUser, useVerifyUser } from '@/hooks/useUserAdmin';
import { format, isValid, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

// Mapeo de roles y estados
const roleDisplayNames: Record<string, string> = {
  admin: 'Administrador',
  moderator: 'Moderador',
  premium: 'Premium',
  user: 'Usuario',
  creator: 'Creador',
};

const statusDisplayNames: Record<string, string> = {
  active: 'Activo',
  inactive: 'Inactivo',
  suspended: 'Suspendido',
  banned: 'Baneado',
  pending: 'Pendiente',
};

// Helper para formatear fechas de forma segura
function formatDate(dateStr: string | null | undefined, formatStr: string = 'dd MMM yyyy'): string {
  if (!dateStr) return 'N/A';
  try {
    const date = parseISO(dateStr);
    if (!isValid(date)) return 'N/A';
    return format(date, formatStr, { locale: es });
  } catch {
    return 'N/A';
  }
}

// Helper para obtener iniciales
function getInitials(firstName?: string, lastName?: string, username?: string): string {
  if (firstName && lastName) {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
  if (username) {
    return username.slice(0, 2).toUpperCase();
  }
  return 'U';
}

export default function DetalleUsuarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Hooks para datos
  const { data: user, isLoading, error, refetch } = useAdminUser(id);
  const { data: userStats } = useUserStats(id);
  
  // Mutations
  const banUserMutation = useBanUser();
  const unbanUserMutation = useUnbanUser();
  const suspendUserMutation = useSuspendUser();
  const verifyUserMutation = useVerifyUser();

  // Debug
  console.log('User data:', user);
  console.log('User stats:', userStats);

  // Handler para banear/desbanear
  const handleBanToggle = async () => {
    if (!user) return;
    
    if (user.status === 'banned') {
      if (confirm('¿Deseas desbanear a este usuario?')) {
        setActionLoading('unban');
        try {
          await unbanUserMutation.mutateAsync({ id: user.id, reason: 'Desbaneado por administrador' });
          refetch();
        } catch (err) {
          console.error('Error al desbanear:', err);
          alert('Error al desbanear usuario');
        } finally {
          setActionLoading(null);
        }
      }
    } else {
      if (confirm('¿Estás seguro de que deseas banear a este usuario?')) {
        const reason = prompt('Razón del baneo:');
        if (reason) {
          setActionLoading('ban');
          try {
            await banUserMutation.mutateAsync({
              id: user.id,
              data: { reason, permanent: false },
            });
            refetch();
          } catch (err) {
            console.error('Error al banear:', err);
            alert('Error al banear usuario');
          } finally {
            setActionLoading(null);
          }
        }
      }
    }
  };

  // Handler para suspender
  const handleSuspend = async () => {
    if (!user) return;
    
    if (confirm('¿Estás seguro de que deseas suspender a este usuario?')) {
      const reason = prompt('Razón de la suspensión:');
      const days = prompt('Días de suspensión:', '7');
      if (reason && days) {
        setActionLoading('suspend');
        try {
          await suspendUserMutation.mutateAsync({
            id: user.id,
            data: { reason, durationDays: parseInt(days) },
          });
          refetch();
        } catch (err) {
          console.error('Error al suspender:', err);
          alert('Error al suspender usuario');
        } finally {
          setActionLoading(null);
        }
      }
    }
  };

  // Handler para verificar
  const handleVerify = async () => {
    if (!user) return;
    
    if (confirm('¿Deseas verificar a este usuario?')) {
      setActionLoading('verify');
      try {
        await verifyUserMutation.mutateAsync(user.id);
        refetch();
      } catch (err) {
        console.error('Error al verificar:', err);
        alert('Error al verificar usuario');
      } finally {
        setActionLoading(null);
      }
    }
  };

  // Stats para mostrar
  const stats = [
    { name: 'Videos Vistos', value: userStats?.videosWatched ?? 0, icon: Video, color: 'from-blue-600 to-cyan-600' },
    { name: 'Comentarios', value: userStats?.commentsCount ?? 0, icon: MessageCircle, color: 'from-purple-600 to-pink-600' },
    { name: 'Me Gusta', value: userStats?.likesGiven ?? 0, icon: Heart, color: 'from-red-600 to-orange-600' },
    { name: 'Horas Vistas', value: userStats?.watchTimeHours ?? 0, icon: Eye, color: 'from-green-600 to-emerald-600' },
  ];

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando usuario...</span>
      </div>
    );
  }

  // Error state
  if (error || !user) {
    return (
      <div className="py-12 text-center">
        <XCircle className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar usuario</h3>
        <p className="mt-2 text-sm text-zinc-400">{(error as Error)?.message || 'Usuario no encontrado'}</p>
        <div className="mt-4 flex justify-center gap-4">
          <button
            onClick={() => refetch()}
            className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
          >
            Reintentar
          </button>
          <Link
            href="/admin/usuarios/lista"
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
          >
            Volver a Lista
          </Link>
        </div>
      </div>
    );
  }

  const userName = user.firstName && user.lastName
    ? `${user.firstName} ${user.lastName}`
    : user.username;

  const permissions = user.permissions ?? [];
  const recentActivity = user.recentActivity ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/usuarios/lista"
              className="text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Usuarios
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">{userName}</h1>
          </div>
          <p className="mt-1 text-zinc-400">ID: {user.id}</p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/admin/usuarios/${id}/editar`}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Edit className="h-5 w-5" />
            Editar
          </Link>
          <button
            onClick={handleSuspend}
            disabled={actionLoading !== null || user.status === 'banned'}
            className="flex items-center gap-2 rounded-lg border border-red-900/50 bg-red-950/50 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-900/50 disabled:opacity-50"
          >
            {actionLoading === 'suspend' ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Ban className="h-5 w-5" />
            )}
            Suspender
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-start gap-6">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={userName}
                  className="h-24 w-24 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-3xl font-bold text-white">
                  {getInitials(user.firstName, user.lastName, user.username)}
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-white">{userName}</h2>
                  {user.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/20 px-2 py-0.5 text-xs font-medium text-blue-400">
                      <CheckCircle className="h-3 w-3" />
                      Verificado
                    </span>
                  )}
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${
                    user.status === 'active'
                      ? 'bg-green-500/20 text-green-400'
                      : user.status === 'banned'
                      ? 'bg-red-500/20 text-red-400'
                      : user.status === 'suspended'
                      ? 'bg-orange-500/20 text-orange-400'
                      : 'bg-zinc-700 text-zinc-400'
                  }`}>
                    {user.status === 'active' && <CheckCircle className="h-4 w-4" />}
                    {statusDisplayNames[user.status] || user.status}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Shield className="h-4 w-4" />
                    <span className="text-sm">{roleDisplayNames[user.role] || user.role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Registrado: {formatDate(user.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Última actividad: {formatDate(user.lastLoginAt, "dd MMM yyyy HH:mm")}</span>
                  </div>
                </div>
                {user.bio && (
                  <p className="mt-4 text-sm text-zinc-400">{user.bio}</p>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.name}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                >
                  <div className={`inline-flex rounded-lg bg-gradient-to-br ${stat.color} p-2`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="mt-3 text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-zinc-400">{stat.name}</p>
                </div>
              );
            })}
          </div>

          {/* Recent Activity */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Actividad Reciente</h3>
              <Link
                href={`/admin/usuarios/${id}/actividad`}
                className="text-sm text-purple-400 hover:text-purple-300"
              >
                Ver todo →
              </Link>
            </div>
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.slice(0, 5).map((activity: { id: string; type: string; action: string; content: string; time: string }, index: number) => (
                  <div
                    key={activity.id || index}
                    className="flex items-start gap-3 rounded-lg border border-zinc-800 p-3 hover:bg-zinc-800/50 transition-colors"
                  >
                    <div className={`mt-1 rounded-full p-2 ${
                      activity.type === 'video'
                        ? 'bg-blue-500/20 text-blue-400'
                        : activity.type === 'comment'
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {activity.type === 'video' && <Video className="h-4 w-4" />}
                      {activity.type === 'comment' && <MessageCircle className="h-4 w-4" />}
                      {activity.type === 'like' && <Heart className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        <span className="font-medium">{activity.action}</span>{' '}
                        <span className="text-zinc-400">{activity.content}</span>
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-zinc-500">No hay actividad reciente</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-4 font-semibold text-white">Información de Contacto</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-zinc-500">Teléfono</p>
                <p className="mt-1 text-sm text-white">{user.phone || 'No registrado'}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">País</p>
                <p className="mt-1 text-sm text-white">{user.country || 'No especificado'}</p>
              </div>
              {user.dateOfBirth && (
                <div>
                  <p className="text-xs text-zinc-500">Fecha de Nacimiento</p>
                  <p className="mt-1 text-sm text-white">{formatDate(user.dateOfBirth)}</p>
                </div>
              )}
            </div>
          </div>

          {/* Permissions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-4 font-semibold text-white">Permisos</h3>
            {permissions.length > 0 ? (
              <div className="space-y-2">
                {permissions.slice(0, 5).map((userPermission, index: number) => (
                  <div key={userPermission?.id || index} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-zinc-300">
                      {userPermission?.permission?.name || userPermission?.permission?.displayName || 'Permiso'}
                    </span>
                  </div>
                ))}
                {permissions.length > 5 && (
                  <p className="text-xs text-zinc-500">+{permissions.length - 5} permisos más</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-zinc-500">Sin permisos especiales asignados</p>
            )}
            <Link
              href="/admin/usuarios/permisos"
              className="mt-4 inline-flex text-sm text-purple-400 hover:text-purple-300"
            >
              Gestionar permisos →
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-4 font-semibold text-white">Acciones Rápidas</h3>
            <div className="space-y-2">
              <Link
                href={`/admin/usuarios/${id}/editar`}
                className="flex w-full items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                <Edit className="h-4 w-4" />
                Editar Usuario
              </Link>
              <Link
                href={`/admin/usuarios/${id}/actividad`}
                className="flex w-full items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                <Activity className="h-4 w-4" />
                Ver Actividad
              </Link>
              {!user.isVerified && (
                <button
                  onClick={handleVerify}
                  disabled={actionLoading !== null}
                  className="flex w-full items-center gap-2 rounded-lg border border-blue-900/50 bg-blue-950/50 px-4 py-2 text-sm font-medium text-blue-400 transition-colors hover:bg-blue-900/50 disabled:opacity-50"
                >
                  {actionLoading === 'verify' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle className="h-4 w-4" />
                  )}
                  Verificar Usuario
                </button>
              )}
              <button
                onClick={handleBanToggle}
                disabled={actionLoading !== null}
                className={`flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
                  user.status === 'banned'
                    ? 'border border-green-900/50 bg-green-950/50 text-green-400 hover:bg-green-900/50'
                    : 'border border-red-900/50 bg-red-950/50 text-red-400 hover:bg-red-900/50'
                }`}
              >
                {actionLoading === 'ban' || actionLoading === 'unban' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Ban className="h-4 w-4" />
                )}
                {user.status === 'banned' ? 'Desbanear Usuario' : 'Banear Usuario'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
