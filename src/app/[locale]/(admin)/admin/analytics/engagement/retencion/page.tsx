'use client';

import { TrendingUp, Clock } from 'lucide-react';

export default function RetencionPage() {
  const retentionData = [
    { minute: 0, retention: 100 },
    { minute: 1, retention: 95 },
    { minute: 2, retention: 88 },
    { minute: 3, retention: 82 },
    { minute: 4, retention: 78 },
    { minute: 5, retention: 72 },
    { minute: 10, retention: 60 },
    { minute: 15, retention: 48 },
  ];

  const avgWatchTime = [
    { category: 'Tecnología', time: '12:30', retention: 78 },
    { category: 'Educación', time: '15:45', retention: 85 },
    { category: 'Entretenimiento', time: '8:20', retention: 65 },
    { category: 'Gaming', time: '18:30', retention: 82 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Retención</h1>
        <p className="mt-1 text-zinc-400">Tiempo de visualización y retención</p>
      </div>

      {/* Retention Chart */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Curva de Retención Promedio</h2>
        <div className="flex items-end justify-between gap-2" style={{ height: '250px' }}>
          {retentionData.map((point) => (
            <div key={point.minute} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative w-full">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-green-600 to-emerald-600"
                  style={{ height: `${point.retention * 2.3}px` }}
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-medium text-white">{point.retention}%</p>
                <p className="text-xs text-zinc-500">{point.minute}m</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Average Watch Time */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Tiempo de Visualización por Categoría</h2>
        <div className="space-y-4">
          {avgWatchTime.map((category) => (
            <div key={category.category} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-400" />
                  <span className="font-medium text-white">{category.category}</span>
                </div>
                <span className="text-lg font-bold text-white">{category.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 overflow-hidden rounded-full bg-zinc-700">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-cyan-600"
                    style={{ width: `${category.retention}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-blue-400">{category.retention}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
