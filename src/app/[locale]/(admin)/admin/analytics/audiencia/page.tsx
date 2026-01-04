'use client';

import Link from 'next/link';
import { Users, Globe, TrendingUp, Clock, ArrowUp, MapPin } from 'lucide-react';

export default function AudienciaPage() {
  const stats = [
    { name: 'Usuarios Únicos', value: '45.2K', change: '+12.5%', trend: 'up', icon: Users },
    { name: 'Usuarios Activos', value: '23.8K', change: '+8.3%', trend: 'up', icon: TrendingUp },
    { name: 'Tiempo Promedio', value: '32min', change: '+5.2%', trend: 'up', icon: Clock },
    { name: 'Países', value: '45', change: '+3', trend: 'up', icon: Globe },
  ];

  const demographics = [
    { age: '18-24', percentage: 25, users: '11.3K' },
    { age: '25-34', percentage: 35, users: '15.8K' },
    { age: '35-44', percentage: 20, users: '9.0K' },
    { age: '45-54', percentage: 12, users: '5.4K' },
    { age: '55+', percentage: 8, users: '3.6K' },
  ];

  const topCountries = [
    { country: 'España', users: '12.5K', percentage: 45 },
    { country: 'México', users: '8.3K', percentage: 30 },
    { country: 'Argentina', users: '4.2K', percentage: 15 },
    { country: 'Colombia', users: '2.8K', percentage: 10 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Audiencia</h1>
        <p className="mt-1 text-zinc-400">Conoce a tu audiencia en profundidad</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-blue-600/20 p-3">
                <stat.icon className="h-6 w-6 text-blue-400" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-400">
                <ArrowUp className="h-4 w-4" />
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Demographics */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Demografía por Edad</h2>
            <Link
              href="/admin/analytics/audiencia/demografica"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver detalles
            </Link>
          </div>
          <div className="space-y-4">
            {demographics.map((demo) => (
              <div key={demo.age}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">{demo.age} años</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-zinc-400">{demo.users}</span>
                    <span className="text-sm font-medium text-purple-400">{demo.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                    style={{ width: `${demo.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Top Países</h2>
            <Link
              href="/admin/analytics/audiencia/geografica"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver mapa
            </Link>
          </div>
          <div className="space-y-4">
            {topCountries.map((country, index) => (
              <div
                key={country.country}
                className="flex items-center gap-4 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600/20 font-bold text-green-400">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-zinc-500" />
                    <p className="font-medium text-white">{country.country}</p>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-700">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{country.users}</p>
                  <p className="text-xs text-zinc-500">{country.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/admin/analytics/audiencia/demografica"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Users className="h-8 w-8 text-blue-400" />
          <h3 className="mt-3 font-semibold text-white">Datos Demográficos</h3>
          <p className="mt-1 text-sm text-zinc-400">Edad, género, intereses</p>
        </Link>
        <Link
          href="/admin/analytics/audiencia/geografica"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Globe className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Distribución Geográfica</h3>
          <p className="mt-1 text-sm text-zinc-400">Países y ciudades</p>
        </Link>
        <Link
          href="/admin/analytics/audiencia/comportamiento"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Comportamiento</h3>
          <p className="mt-1 text-sm text-zinc-400">Hábitos de visualización</p>
        </Link>
      </div>
    </div>
  );
}
