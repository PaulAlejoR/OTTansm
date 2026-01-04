'use client';

import { Users, TrendingUp } from 'lucide-react';

export default function DemograficaPage() {
  const ageGroups = [
    { age: '18-24', male: 35, female: 40, total: 11300 },
    { age: '25-34', male: 45, female: 38, total: 15800 },
    { age: '35-44', male: 30, female: 28, total: 9000 },
    { age: '45-54', male: 18, female: 22, total: 5400 },
    { age: '55+', male: 12, female: 15, total: 3600 },
  ];

  const interests = [
    { name: 'Tecnología', percentage: 45, users: 20340 },
    { name: 'Entretenimiento', percentage: 35, users: 15820 },
    { name: 'Educación', percentage: 25, users: 11300 },
    { name: 'Gaming', percentage: 20, users: 9040 },
    { name: 'Música', percentage: 18, users: 8136 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis Demográfico</h1>
        <p className="mt-1 text-zinc-400">Edad, género e intereses</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Age Distribution */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Distribución por Edad y Género</h2>
          <div className="space-y-4">
            {ageGroups.map((group) => (
              <div key={group.age}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-white">{group.age} años</span>
                  <span className="text-sm text-zinc-400">{group.total.toLocaleString()} usuarios</span>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-blue-400">Hombres</span>
                      <span className="text-zinc-400">{group.male}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full bg-blue-500" style={{ width: `${group.male}%` }} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-pink-400">Mujeres</span>
                      <span className="text-zinc-400">{group.female}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                      <div className="h-full bg-pink-500" style={{ width: `${group.female}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Intereses Principales</h2>
          <div className="space-y-4">
            {interests.map((interest, index) => (
              <div key={interest.name} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 font-bold text-purple-400">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{interest.name}</span>
                      <span className="text-sm text-zinc-400">{interest.users.toLocaleString()}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-zinc-700">
                      <div
                        className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                        style={{ width: `${interest.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
