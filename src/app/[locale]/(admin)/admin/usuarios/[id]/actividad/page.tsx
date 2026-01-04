'use client';

import Link from 'next/link';
import { Activity, Video, MessageCircle, Heart, UserPlus, Settings, Shield, Search, Filter, Calendar } from 'lucide-react';
import { useState, use } from 'react';

export default function ActividadUsuarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('todos');

  const activities = [
    { id: 1, type: 'video', action: 'Vio', content: 'Documental de Naturaleza - Episodio 3', time: '2024-01-04 10:30', duration: '45 min', icon: Video, color: 'blue' },
    { id: 2, type: 'video', action: 'Vio', content: 'Documental de Naturaleza - Episodio 2', time: '2024-01-04 09:15', duration: '42 min', icon: Video, color: 'blue' },
    { id: 3, type: 'comment', action: 'Comentó en', content: 'Serie de Drama 2024', time: '2024-01-04 08:45', details: '"Excelente episodio, no puedo esperar al siguiente"', icon: MessageCircle, color: 'purple' },
    { id: 4, type: 'like', action: 'Le gustó', content: 'Película de Acción', time: '2024-01-03 22:10', icon: Heart, color: 'red' },
    { id: 5, type: 'video', action: 'Vio', content: 'Tutorial de Cocina - Recetas Fáciles', time: '2024-01-03 20:30', duration: '28 min', icon: Video, color: 'blue' },
    { id: 6, type: 'like', action: 'Le gustó', content: 'Serie de Comedia', time: '2024-01-03 19:45', icon: Heart, color: 'red' },
    { id: 7, type: 'comment', action: 'Comentó en', content: 'Programa de Entretenimiento', time: '2024-01-03 18:20', details: '"Muy divertido!"', icon: MessageCircle, color: 'purple' },
    { id: 8, type: 'video', action: 'Vio', content: 'Película de Suspenso', time: '2024-01-03 16:00', duration: '112 min', icon: Video, color: 'blue' },
    { id: 9, type: 'settings', action: 'Actualizó', content: 'Configuración de perfil', time: '2024-01-03 15:30', icon: Settings, color: 'green' },
    { id: 10, type: 'video', action: 'Vio', content: 'Documental de Historia', time: '2024-01-03 14:00', duration: '58 min', icon: Video, color: 'blue' },
    { id: 11, type: 'comment', action: 'Comentó en', content: 'Serie de Ciencia Ficción', time: '2024-01-03 12:45', details: '"Increible efectos visuales"', icon: MessageCircle, color: 'purple' },
    { id: 12, type: 'like', action: 'Le gustó', content: 'Documental de Animales', time: '2024-01-03 11:20', icon: Heart, color: 'red' },
    { id: 13, type: 'video', action: 'Vio', content: 'Serie de Aventuras - Temporada 1', time: '2024-01-02 22:00', duration: '51 min', icon: Video, color: 'blue' },
    { id: 14, type: 'video', action: 'Vio', content: 'Película de Animación', time: '2024-01-02 19:30', duration: '95 min', icon: Video, color: 'blue' },
    { id: 15, type: 'like', action: 'Le gustó', content: 'Serie de Misterio', time: '2024-01-02 17:45', icon: Heart, color: 'red' },
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'todos' || activity.type === filterType;
    return matchesSearch && matchesType;
  });

  const activityStats = {
    videos: activities.filter(a => a.type === 'video').length,
    comments: activities.filter(a => a.type === 'comment').length,
    likes: activities.filter(a => a.type === 'like').length,
    total: activities.length,
  };

  const getActivityColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-500/20 text-blue-400',
      purple: 'bg-purple-500/20 text-purple-400',
      red: 'bg-red-500/20 text-red-400',
      green: 'bg-green-500/20 text-green-400',
      yellow: 'bg-yellow-500/20 text-yellow-400',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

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
            <Link
              href={`/admin/usuarios/${id}`}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Juan Pérez
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">Actividad</h1>
          </div>
          <p className="mt-1 text-zinc-400">Historial completo de actividad del usuario</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <Video className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{activityStats.videos}</p>
              <p className="text-sm text-zinc-400">Videos Vistos</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <MessageCircle className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{activityStats.comments}</p>
              <p className="text-sm text-zinc-400">Comentarios</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-red-500/20 p-2">
              <Heart className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{activityStats.likes}</p>
              <p className="text-sm text-zinc-400">Me Gusta</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-green-500/20 p-2">
              <Activity className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{activityStats.total}</p>
              <p className="text-sm text-zinc-400">Total Acciones</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar actividad..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          >
            <option value="todos">Todos los tipos</option>
            <option value="video">Videos</option>
            <option value="comment">Comentarios</option>
            <option value="like">Me Gusta</option>
            <option value="settings">Configuración</option>
          </select>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="divide-y divide-zinc-800">
          {filteredActivities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div
                key={activity.id}
                className="p-6 hover:bg-zinc-800/50 transition-colors"
              >
                <div className="flex gap-4">
                  <div className={`mt-1 rounded-full p-3 ${getActivityColor(activity.color)}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-white">
                          <span className="font-medium">{activity.action}</span>{' '}
                          <span className="text-zinc-400">{activity.content}</span>
                        </p>
                        {activity.duration && (
                          <p className="mt-1 text-sm text-zinc-500">
                            Duración: {activity.duration}
                          </p>
                        )}
                        {activity.details && (
                          <p className="mt-2 rounded-lg bg-zinc-800/50 p-3 text-sm italic text-zinc-400">
                            {activity.details}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-500">
                        <Calendar className="h-4 w-4" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filteredActivities.length === 0 && (
        <div className="py-12 text-center">
          <Activity className="mx-auto h-12 w-12 text-zinc-700" />
          <h3 className="mt-4 text-lg font-medium text-white">No se encontró actividad</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Intenta ajustar los filtros de búsqueda
          </p>
        </div>
      )}
    </div>
  );
}
