'use client';

import Link from 'next/link';
import { User, Mail, Calendar, Clock, Shield, Activity, Edit, Ban, CheckCircle, Video, MessageCircle, Heart, Eye } from 'lucide-react';
import { use } from 'react';

export default function DetalleUsuarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  // Datos simulados - en producción vendrían de la API
  const user = {
    id,
    name: 'Juan Pérez',
    email: 'juan@example.com',
    avatar: 'JP',
    role: 'Usuario Premium',
    status: 'Activo',
    joined: '2024-01-03',
    lastActive: '2024-01-04 10:30',
    bio: 'Fan del contenido de streaming. Me encanta descubrir nuevas series y películas.',
    phone: '+34 612 345 678',
    country: 'España',
  };

  const stats = [
    { name: 'Videos Vistos', value: '245', icon: Video, color: 'from-blue-600 to-cyan-600' },
    { name: 'Comentarios', value: '89', icon: MessageCircle, color: 'from-purple-600 to-pink-600' },
    { name: 'Me Gusta', value: '156', icon: Heart, color: 'from-red-600 to-orange-600' },
    { name: 'Horas Vistas', value: '342', icon: Eye, color: 'from-green-600 to-emerald-600' },
  ];

  const recentActivity = [
    { id: 1, type: 'video', action: 'Vio', content: 'Documental de Naturaleza', time: 'Hace 2 horas' },
    { id: 2, type: 'comment', action: 'Comentó en', content: 'Serie de Drama 2024', time: 'Hace 5 horas' },
    { id: 3, type: 'like', action: 'Le gustó', content: 'Película de Acción', time: 'Hace 1 día' },
    { id: 4, type: 'video', action: 'Vio', content: 'Tutorial de Cocina', time: 'Hace 2 días' },
    { id: 5, type: 'comment', action: 'Comentó en', content: 'Programa de Entretenimiento', time: 'Hace 3 días' },
  ];

  const permissions = [
    'Ver contenido',
    'Comentar videos',
    'Dar me gusta',
    'Crear listas de reproducción',
    'Acceso a contenido premium',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/usuarios"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Usuarios
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">{user.name}</h1>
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
          <button className="flex items-center gap-2 rounded-lg border border-red-900/50 bg-red-950/50 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-900/50">
            <Ban className="h-5 w-5" />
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
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-3xl font-bold text-white">
                {user.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${
                    user.status === 'Activo'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-zinc-700 text-zinc-400'
                  }`}>
                    {user.status === 'Activo' && <CheckCircle className="h-4 w-4" />}
                    {user.status}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Shield className="h-4 w-4" />
                    <span className="text-sm">{user.role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Registrado: {user.joined}</span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Última actividad: {user.lastActive}</span>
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
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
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
                <p className="mt-1 text-sm text-white">{user.phone}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">País</p>
                <p className="mt-1 text-sm text-white">{user.country}</p>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="mb-4 font-semibold text-white">Permisos</h3>
            <div className="space-y-2">
              {permissions.map((permission, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-zinc-300">{permission}</span>
                </div>
              ))}
            </div>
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
              <button className="flex w-full items-center gap-2 rounded-lg border border-red-900/50 bg-red-950/50 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-900/50">
                <Ban className="h-4 w-4" />
                Suspender Usuario
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
