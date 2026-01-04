'use client';

import { Flag, Users, Shield, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function FeatureFlagsPage() {
  const [flags, setFlags] = useState([
    { id: 1, name: 'new-player-ui', description: 'Nueva interfaz del reproductor de video', enabled: true, rollout: 100, environment: 'production' },
    { id: 2, name: 'live-chat', description: 'Chat en vivo durante streams', enabled: true, rollout: 50, environment: 'production' },
    { id: 3, name: 'ai-recommendations', description: 'Recomendaciones con IA', enabled: false, rollout: 0, environment: 'development' },
    { id: 4, name: 'premium-features', description: 'Funciones exclusivas premium', enabled: true, rollout: 100, environment: 'production' },
    { id: 5, name: 'social-sharing', description: 'Compartir en redes sociales', enabled: true, rollout: 75, environment: 'production' },
    { id: 6, name: 'dark-mode', description: 'Modo oscuro en toda la plataforma', enabled: true, rollout: 100, environment: 'production' },
  ]);

  const toggleFlag = (id: number) => {
    setFlags(flags.map(flag => 
      flag.id === id ? { ...flag, enabled: !flag.enabled } : flag
    ));
  };

  const stats = [
    { label: 'Total Flags', value: flags.length, icon: Flag, color: 'blue' },
    { label: 'Activos', value: flags.filter(f => f.enabled).length, icon: Sparkles, color: 'green' },
    { label: 'En Producción', value: flags.filter(f => f.environment === 'production').length, icon: Shield, color: 'purple' },
    { label: 'En Desarrollo', value: flags.filter(f => f.environment === 'development').length, icon: Users, color: 'yellow' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Feature Flags</h1>
        <p className="mt-1 text-zinc-400">Gestiona las funcionalidades de la plataforma</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className={`mb-4 inline-flex rounded-lg bg-${stat.color}-600/20 p-3`}>
              <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Feature Flags List */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Flags Disponibles</h2>
          <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
            Nuevo Flag
          </button>
        </div>
        <div className="space-y-3">
          {flags.map((flag) => (
            <div key={flag.id} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Flag className={`h-5 w-5 ${
                      flag.enabled ? 'text-green-400' : 'text-zinc-500'
                    }`} />
                    <p className="font-mono text-sm font-medium text-white">{flag.name}</p>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      flag.environment === 'production'
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {flag.environment}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 mb-3">{flag.description}</p>
                  
                  {/* Rollout Percentage */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-xs text-zinc-500">Rollout</span>
                        <span className="text-xs font-medium text-white">{flag.rollout}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-zinc-700">
                        <div
                          className={`h-full ${
                            flag.enabled
                              ? 'bg-gradient-to-r from-green-600 to-emerald-600'
                              : 'bg-zinc-600'
                          }`}
                          style={{ width: `${flag.rollout}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="ml-4 flex flex-col items-end gap-2">
                  <button
                    onClick={() => toggleFlag(flag.id)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      flag.enabled ? 'bg-green-600' : 'bg-zinc-700'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        flag.enabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                  <button className="rounded-lg border border-zinc-700 px-3 py-1 text-xs text-white transition-colors hover:bg-zinc-700">
                    Configurar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
