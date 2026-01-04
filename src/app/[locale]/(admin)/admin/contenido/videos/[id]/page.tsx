'use client';

import { ArrowLeft, Edit, Play, Eye, ThumbsUp, MessageSquare, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function VideoDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Tutorial completo de React</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id} • Publicado hace 3 días</p>
        </div>
        <Link
          href={`/admin/contenido/videos/${params.id}/editar`}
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
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Vistas</p>
          </div>
          <p className="text-2xl font-bold text-white">12,450</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <ThumbsUp className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Me Gusta</p>
          </div>
          <p className="text-2xl font-bold text-white">1,234</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Comentarios</p>
          </div>
          <p className="text-2xl font-bold text-white">89</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Engagement</p>
          </div>
          <p className="text-2xl font-bold text-white">9.8%</p>
        </div>
      </div>

      {/* Video Preview */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="aspect-video bg-zinc-800 flex items-center justify-center">
          <div className="text-center">
            <Play className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-400">Vista previa del video</p>
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Información del Video</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400">Estado</span>
              <span className="rounded-full bg-green-500/20 px-3 py-0.5 text-sm font-medium text-green-400">Publicado</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Categoría</span>
              <span className="text-white">Tecnología</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Duración</span>
              <span className="text-white">25:43</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Idioma</span>
              <span className="text-white">Español</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Fecha</span>
              <span className="text-white">20/12/2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Tamaño</span>
              <span className="text-white">1.2 GB</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Descripción</h2>
          <p className="text-zinc-300 leading-relaxed">
            Aprende React desde cero con este tutorial completo. 
            Cubrimos componentes, hooks, estado, y mucho más.
          </p>
          <div className="mt-4">
            <h3 className="text-sm font-medium text-zinc-400 mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">react</span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">javascript</span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">tutorial</span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">frontend</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href={`/admin/contenido/videos/${params.id}/estadisticas`}
          className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-purple-400" />
          <div>
            <h3 className="font-bold text-white">Ver Estadísticas</h3>
            <p className="text-sm text-zinc-400">Análisis completo</p>
          </div>
        </Link>
        <Link
          href={`/admin/contenido/videos/${params.id}/editar`}
          className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
        >
          <Edit className="h-8 w-8 text-blue-400" />
          <div>
            <h3 className="font-bold text-white">Editar Video</h3>
            <p className="text-sm text-zinc-400">Modificar detalles</p>
          </div>
        </Link>
        <button className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700">
          <MessageSquare className="h-8 w-8 text-green-400" />
          <div className="text-left">
            <h3 className="font-bold text-white">Comentarios</h3>
            <p className="text-sm text-zinc-400">Moderar (89)</p>
          </div>
        </button>
      </div>
    </div>
  );
}
