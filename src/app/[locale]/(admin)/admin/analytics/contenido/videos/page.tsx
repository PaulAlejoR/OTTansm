'use client';

import { Video, Eye, Clock, ThumbsUp, TrendingUp } from 'lucide-react';

export default function VideosAnalyticsPage() {
  const topVideos = [
    { id: 1, title: 'Tutorial de React 2024', views: 125000, likes: 8200, avgTime: '15:30', completion: 85, engagement: 92 },
    { id: 2, title: 'JavaScript ES2024', views: 98000, likes: 6500, avgTime: '18:20', completion: 92, engagement: 88 },
    { id: 3, title: 'Next.js Avanzado', views: 87000, likes: 5800, avgTime: '12:45', completion: 78, engagement: 85 },
    { id: 4, title: 'CSS Grid Layout', views: 76000, likes: 4900, avgTime: '10:15', completion: 71, engagement: 81 },
    { id: 5, title: 'TypeScript Basics', views: 65000, likes: 4200, avgTime: '14:30', completion: 80, engagement: 79 },
  ];

  const categories = [
    { name: 'Tecnología', videos: 89, views: 456000 },
    { name: 'Educación', videos: 56, views: 234000 },
    { name: 'Entretenimiento', videos: 45, views: 189000 },
    { name: 'Gaming', videos: 34, views: 156000 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Videos</h1>
        <p className="mt-1 text-zinc-400">Rendimiento detallado de contenido</p>
      </div>

      {/* Top Videos */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Videos Más Exitosos</h2>
        <div className="space-y-3">
          {topVideos.map((video, index) => (
            <div key={video.id} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600/20 text-lg font-bold text-purple-400">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{video.title}</p>
                  <div className="mt-3 grid grid-cols-5 gap-4">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-blue-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Vistas</p>
                        <p className="font-medium text-white">{(video.views / 1000).toFixed(1)}K</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4 text-green-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Likes</p>
                        <p className="font-medium text-white">{(video.likes / 1000).toFixed(1)}K</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Tiempo Prom.</p>
                        <p className="font-medium text-white">{video.avgTime}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Completado</p>
                      <p className="font-medium text-green-400">{video.completion}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Engagement</p>
                      <p className="font-medium text-purple-400">{video.engagement}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Rendimiento por Categoría</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div key={category.name} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <Video className="h-8 w-8 text-purple-400" />
              <p className="mt-3 font-semibold text-white">{category.name}</p>
              <p className="mt-1 text-sm text-zinc-400">{category.videos} videos</p>
              <p className="mt-2 text-lg font-bold text-white">{(category.views / 1000).toFixed(0)}K vistas</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
