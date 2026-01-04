'use client';

import { ArrowLeft, Edit, Users, Eye, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function StreamDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Gaming Session en Vivo</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id} • En vivo hace 2h 30m</p>
        </div>
        <Link
          href={`/admin/contenido/streams/${params.id}/editar`}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <Edit className="h-5 w-5" />
          Editar
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Espectadores Actuales</p>
          </div>
          <p className="text-2xl font-bold text-white">1,250</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Vistas Totales</p>
          </div>
          <p className="text-2xl font-bold text-white">3,845</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Tiempo Promedio</p>
          </div>
          <p className="text-2xl font-bold text-white">35m</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Pico de Audiencia</p>
          </div>
          <p className="text-2xl font-bold text-white">1,890</p>
        </div>
      </div>

      {/* Stream Info */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Información del Stream</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400">Estado</span>
              <span className="rounded-full bg-red-500/20 px-3 py-0.5 text-sm font-medium text-red-400">● EN VIVO</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Categoría</span>
              <span className="text-white">Gaming</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Idioma</span>
              <span className="text-white">Español</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Inicio</span>
              <span className="text-white">14:30 PM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Resolución</span>
              <span className="text-white">1080p @ 60fps</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Bitrate</span>
              <span className="text-white">4500 kbps</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Descripción</h2>
          <p className="text-zinc-300 leading-relaxed">
            Sesión de gaming en vivo jugando los últimos lanzamientos. 
            ¡Únete al chat y participa en la comunidad!
          </p>
          <div className="mt-4">
            <h3 className="text-sm font-medium text-zinc-400 mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">gaming</span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">español</span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Audiencia en el Tiempo</h2>
        <div className="flex h-64 items-end gap-2">
          {[420, 680, 890, 1250, 1650, 1890, 1720, 1450, 1250].map((value, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className="w-full rounded-t bg-gradient-to-t from-purple-600 to-blue-600"
                style={{ height: `${(value / 1890) * 100}%` }}
              />
              <span className="text-xs text-zinc-500">{i * 20}m</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Chat */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Chat Reciente</h2>
        <div className="space-y-3">
          {[
            { user: 'Usuario123', message: '¡Excelente stream!', time: 'Hace 2 min' },
            { user: 'Gamer456', message: 'Qué buen gameplay', time: 'Hace 5 min' },
            { user: 'Viewer789', message: 'Saludos desde México', time: 'Hace 8 min' },
          ].map((chat, i) => (
            <div key={i} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-white">{chat.user}</span>
                <span className="text-xs text-zinc-500">{chat.time}</span>
              </div>
              <p className="text-sm text-zinc-300">{chat.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
