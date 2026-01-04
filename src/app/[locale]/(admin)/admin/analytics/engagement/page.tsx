'use client';

import Link from 'next/link';
import { ThumbsUp, MessageSquare, Share2, Heart, TrendingUp, Users } from 'lucide-react';

export default function EngagementPage() {
  const stats = [
    { name: 'Likes Totales', value: '234K', change: '+18.5%', icon: ThumbsUp, color: 'from-blue-600 to-cyan-600' },
    { name: 'Comentarios', value: '45.2K', change: '+12.3%', icon: MessageSquare, color: 'from-green-600 to-emerald-600' },
    { name: 'Compartidos', value: '23.8K', change: '+25.7%', icon: Share2, color: 'from-purple-600 to-pink-600' },
    { name: 'Rate Promedio', value: '78%', change: '+5.2%', icon: Heart, color: 'from-red-600 to-orange-600' },
  ];

  const engagementTrends = [
    { metric: 'Likes', current: 23400, previous: 19800, change: '+18.2%' },
    { metric: 'Comentarios', current: 4520, previous: 4020, change: '+12.4%' },
    { metric: 'Compartidos', current: 2380, previous: 1890, change: '+25.9%' },
    { metric: 'Guardados', current: 1560, previous: 1420, change: '+9.9%' },
  ];

  const topEngagingContent = [
    { title: 'Tutorial de React 2024', likes: 8200, comments: 1200, shares: 450, rate: '92%' },
    { title: 'JavaScript ES2024', likes: 6500, comments: 890, shares: 380, rate: '88%' },
    { title: 'Next.js Avanzado', likes: 5800, comments: 750, shares: 320, rate: '85%' },
    { title: 'CSS Grid Layout', likes: 4900, comments: 620, shares: 280, rate: '81%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Engagement</h1>
        <p className="mt-1 text-zinc-400">Interacción de usuarios con el contenido</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-green-400">{stat.change}</span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Trends */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Tendencias de Interacción</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {engagementTrends.map((trend) => (
            <div
              key={trend.metric}
              className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
            >
              <p className="text-sm font-medium text-zinc-400">{trend.metric}</p>
              <p className="mt-2 text-2xl font-bold text-white">{trend.current.toLocaleString()}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-zinc-500">Anterior: {trend.previous.toLocaleString()}</span>
                <span className="text-xs font-medium text-green-400">{trend.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Engaging Content */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Contenido con Mayor Engagement</h2>
          <Link
            href="/admin/analytics/engagement/interacciones"
            className="text-sm text-purple-400 hover:text-purple-300"
          >
            Ver detalles
          </Link>
        </div>
        <div className="space-y-3">
          {topEngagingContent.map((content, index) => (
            <div
              key={index}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 font-bold text-purple-400">
                      {index + 1}
                    </div>
                    <p className="font-medium text-white">{content.title}</p>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="h-4 w-4 text-blue-400" />
                      <span className="text-sm text-zinc-300">{content.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-zinc-300">{content.comments.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Share2 className="h-4 w-4 text-purple-400" />
                      <span className="text-sm text-zinc-300">{content.shares.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-green-400">Rate: {content.rate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/analytics/engagement/interacciones"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Heart className="h-8 w-8 text-red-400" />
          <h3 className="mt-3 font-semibold text-white">Interacciones</h3>
          <p className="mt-1 text-sm text-zinc-400">Likes, comentarios, compartidos</p>
        </Link>
        <Link
          href="/admin/analytics/engagement/retencion"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Retención</h3>
          <p className="mt-1 text-sm text-zinc-400">Tiempo de visualización</p>
        </Link>
      </div>
    </div>
  );
}
