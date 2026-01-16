'use client';

import { ArrowLeft, Eye, Clock, TrendingUp, Users, ThumbsUp, Share2, Download, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';
import { useVideo } from '@/hooks/useVideo';

export default function EstadisticasVideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: videoData, isLoading } = useVideo(id);
  const video = videoData;

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <p className="text-lg text-zinc-400">Video no encontrado</p>
        <Link href="/admin/contenido/videos" className="mt-4 text-purple-400 hover:text-purple-300">
          Volver a videos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Estadísticas del Video</h1>
          <p className="mt-1 text-zinc-400">{video.title}</p>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Vistas Totales</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.views.toLocaleString()}</p>
          <p className="mt-1 text-xs text-zinc-400">{video.uniqueViews.toLocaleString()} únicas</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Duración</p>
          </div>
          <p className="text-2xl font-bold text-white">{formatDuration(video.duration)}</p>
          <p className="mt-1 text-xs text-zinc-400">
            {typeof video.avgWatchPercentage === 'number' 
              ? `${video.avgWatchPercentage.toFixed(1)}%` 
              : '0%'} retención
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <ThumbsUp className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Me Gusta</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.likes.toLocaleString()}</p>
          <p className="mt-1 text-xs text-red-400">{video.dislikes.toLocaleString()} no me gusta</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Share2 className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Compartido</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.sharesCount.toLocaleString()}</p>
          <p className="mt-1 text-xs text-zinc-400">{video.commentsCount} comentarios</p>
        </div>
      </div>

      {/* Views Chart */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Vistas en los últimos 7 días</h2>
        <div className="flex h-64 items-end gap-2">
          {[890, 1250, 1580, 1890, 2100, 1950, 2300].map((value, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-zinc-400">{value}</span>
              <div 
                className="w-full rounded-t bg-gradient-to-t from-blue-600 to-purple-600"
                style={{ height: `${(value / 2300) * 100}%` }}
              />
              <span className="text-xs text-zinc-500">{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'][i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Retention */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Curva de Retención</h2>
        <div className="space-y-4">
          {[
            { time: '0:00', retention: 100 },
            { time: '5:00', retention: 85 },
            { time: '10:00', retention: 72 },
            { time: '15:00', retention: 65 },
            { time: '20:00', retention: 58 },
            { time: '25:43', retention: 52 },
          ].map((point, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-12 text-sm text-zinc-400">{point.time}</span>
              <div className="flex-1 h-8 rounded-full bg-zinc-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                  style={{ width: `${point.retention}%` }}
                />
              </div>
              <span className="w-12 text-right text-sm font-medium text-white">{point.retention}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Demographics & Sources */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Users className="h-5 w-5 text-purple-400" />
            <h2 className="text-xl font-bold text-white">Demografía</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">18-24 años</span>
                <span className="text-white">35%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full w-[35%] rounded-full bg-purple-600" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">25-34 años</span>
                <span className="text-white">42%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full w-[42%] rounded-full bg-blue-600" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">35-44 años</span>
                <span className="text-white">18%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full w-[18%] rounded-full bg-green-600" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">45+ años</span>
                <span className="text-white">5%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full w-[5%] rounded-full bg-amber-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Fuentes de Tráfico</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Búsqueda directa</span>
              <span className="text-white font-medium">45%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Redes sociales</span>
              <span className="text-white font-medium">28%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Enlaces externos</span>
              <span className="text-white font-medium">15%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Sugerencias</span>
              <span className="text-white font-medium">12%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div className="flex justify-end gap-3">
        <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          <Download className="h-5 w-5" />
          Exportar CSV
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          <Download className="h-5 w-5" />
          Exportar PDF
        </button>
      </div>
    </div>
  );
}
