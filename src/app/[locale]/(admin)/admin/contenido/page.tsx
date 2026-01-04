'use client';

import Link from 'next/link';
import { Video, Radio, List, FolderOpen, Plus, TrendingUp } from 'lucide-react';

export default function ContenidoPage() {
  const stats = [
    { name: 'Total Videos', value: '1,234', icon: Video, color: 'from-purple-600 to-pink-600', href: '/admin/contenido/videos' },
    { name: 'Streams Activos', value: '23', icon: Radio, color: 'from-red-600 to-orange-600', href: '/admin/contenido/streams' },
    { name: 'Categorías', value: '45', icon: List, color: 'from-blue-600 to-cyan-600', href: '/admin/contenido/categorias' },
    { name: 'Playlists', value: '156', icon: FolderOpen, color: 'from-green-600 to-emerald-600', href: '/admin/contenido/playlists' },
  ];

  const quickActions = [
    { name: 'Subir Video', description: 'Añadir nuevo contenido de video', icon: Video, href: '/admin/contenido/videos/nuevo', color: 'purple' },
    { name: 'Crear Stream', description: 'Iniciar una transmisión en vivo', icon: Radio, href: '/admin/contenido/streams/crear', color: 'red' },
    { name: 'Nueva Categoría', description: 'Organizar el contenido', icon: List, href: '/admin/contenido/categorias/crear', color: 'blue' },
    { name: 'Nueva Playlist', description: 'Agrupar videos relacionados', icon: FolderOpen, href: '/admin/contenido/playlists/crear', color: 'green' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Gestión de Contenido</h1>
        <p className="mt-1 text-zinc-400">Administra videos, streams, categorías y playlists</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700 hover:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Acciones Rápidas</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              href={action.href}
              className="group flex items-start gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-900"
            >
              <div className={`rounded-lg bg-${action.color}-600/20 p-3`}>
                <action.icon className={`h-6 w-6 text-${action.color}-400`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">{action.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{action.description}</p>
              </div>
              <Plus className="h-5 w-5 text-zinc-500 group-hover:text-purple-400 transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Gestión de Videos</h3>
          <div className="space-y-3">
            <Link href="/admin/contenido/videos" className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800">
              <p className="font-medium text-white">Ver Todos los Videos</p>
              <p className="text-sm text-zinc-400">Buscar, editar y eliminar videos</p>
            </Link>
            <Link href="/admin/contenido/videos/nuevo" className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800">
              <p className="font-medium text-white">Subir Nuevo Video</p>
              <p className="text-sm text-zinc-400">Añadir contenido de video</p>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Gestión de Streams</h3>
          <div className="space-y-3">
            <Link href="/admin/contenido/streams" className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800">
              <p className="font-medium text-white">Ver Streams</p>
              <p className="text-sm text-zinc-400">Monitorear transmisiones activas</p>
            </Link>
            <Link href="/admin/contenido/streams/crear" className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800">
              <p className="font-medium text-white">Crear Stream</p>
              <p className="text-sm text-zinc-400">Iniciar nueva transmisión</p>
            </Link>
            <Link href="/admin/contenido/streams/monitor" className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800">
              <p className="font-medium text-white">Monitor de Streams</p>
              <p className="text-sm text-zinc-400">Vista en tiempo real</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
