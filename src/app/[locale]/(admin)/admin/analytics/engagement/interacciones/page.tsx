'use client';

import { ThumbsUp, MessageSquare, Share2, Heart, Bookmark } from 'lucide-react';

export default function InteraccionesPage() {
  const interactions = [
    { type: 'Likes', total: 234000, thisMonth: 23400, icon: ThumbsUp, color: 'blue' },
    { type: 'Comentarios', total: 45200, thisMonth: 4520, icon: MessageSquare, color: 'green' },
    { type: 'Compartidos', total: 23800, thisMonth: 2380, icon: Share2, color: 'purple' },
    { type: 'Guardados', total: 15600, thisMonth: 1560, icon: Bookmark, color: 'yellow' },
  ];

  const topComments = [
    { video: 'Tutorial de React 2024', comments: 1200, sentiment: 'positivo' },
    { video: 'JavaScript ES2024', comments: 890, sentiment: 'positivo' },
    { video: 'Next.js Avanzado', comments: 750, sentiment: 'neutral' },
    { video: 'CSS Grid Layout', comments: 620, sentiment: 'positivo' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Interacciones</h1>
        <p className="mt-1 text-zinc-400">Likes, comentarios y compartidos</p>
      </div>

      {/* Interaction Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {interactions.map((interaction) => (
          <div key={interaction.type} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className={`mb-4 inline-flex rounded-lg bg-${interaction.color}-600/20 p-3`}>
              <interaction.icon className={`h-6 w-6 text-${interaction.color}-400`} />
            </div>
            <p className="text-2xl font-bold text-white">{interaction.total.toLocaleString()}</p>
            <p className="text-sm text-zinc-400">{interaction.type}</p>
            <p className="mt-2 text-xs text-green-400">+{interaction.thisMonth.toLocaleString()} este mes</p>
          </div>
        ))}
      </div>

      {/* Top Commented Videos */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Videos con Más Comentarios</h2>
        <div className="space-y-3">
          {topComments.map((item, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600/20 font-bold text-green-400">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-white">{item.video}</p>
                  <p className="text-sm text-zinc-400">{item.comments} comentarios</p>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                item.sentiment === 'positivo' ? 'bg-green-500/20 text-green-400' : 'bg-zinc-700 text-zinc-400'
              }`}>
                {item.sentiment}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
