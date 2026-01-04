'use client';

import { Radio, Users, Clock, TrendingUp } from 'lucide-react';

export default function StreamsAnalyticsPage() {
  const topStreams = [
    { id: 1, title: 'Gaming Tournament Finals', peakViewers: 2300, avgViewers: 1800, duration: '3h 25m', engagement: 88 },
    { id: 2, title: 'Music Concert Live', peakViewers: 1900, avgViewers: 1500, duration: '2h 15m', engagement: 92 },
    { id: 3, title: 'Tech Talk Discussion', peakViewers: 1200, avgViewers: 950, duration: '1h 30m', engagement: 75 },
    { id: 4, title: 'Cooking Show', peakViewers: 980, avgViewers: 750, duration: '1h 45m', engagement: 82 },
  ];

  const streamMetrics = [
    { metric: 'Streams Totales', value: 156, change: '+23' },
    { metric: 'Horas Transmitidas', value: '450', change: '+35' },
    { metric: 'Espectadores Únicos', value: '23.8K', change: '+18%' },
    { metric: 'Engagement Promedio', value: '84%', change: '+5%' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Streams</h1>
        <p className="mt-1 text-zinc-400">Rendimiento de transmisiones en vivo</p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {streamMetrics.map((metric) => (
          <div key={metric.metric} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <p className="text-sm text-zinc-400">{metric.metric}</p>
            <p className="mt-2 text-2xl font-bold text-white">{metric.value}</p>
            <p className="mt-1 text-sm font-medium text-green-400">{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Top Streams */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Streams Más Exitosos</h2>
        <div className="space-y-3">
          {topStreams.map((stream, index) => (
            <div key={stream.id} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600/20 text-lg font-bold text-red-400">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{stream.title}</p>
                  <div className="mt-3 grid grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-blue-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Pico</p>
                        <p className="font-medium text-white">{stream.peakViewers.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Promedio</p>
                        <p className="font-medium text-white">{stream.avgViewers.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-400" />
                      <div>
                        <p className="text-xs text-zinc-500">Duración</p>
                        <p className="font-medium text-white">{stream.duration}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Engagement</p>
                      <p className="font-medium text-purple-400">{stream.engagement}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
