'use client';

import { BarChart3, TrendingUp, Activity, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function AnalyticsIntegrationPage() {
  const [googleAnalytics, setGoogleAnalytics] = useState(true);
  const [mixpanel, setMixpanel] = useState(true);
  const [segment, setSegment] = useState(false);

  const services = [
    {
      name: 'Google Analytics',
      description: 'Analítica web completa con seguimiento de usuarios',
      icon: BarChart3,
      enabled: googleAnalytics,
      setEnabled: setGoogleAnalytics,
      config: [
        { label: 'Tracking ID', value: 'G-XXXXXXXXXX' },
        { label: 'Medición ID', value: 'UA-XXXXXXXX-X' },
      ],
    },
    {
      name: 'Mixpanel',
      description: 'Análisis de comportamiento de usuarios',
      icon: TrendingUp,
      enabled: mixpanel,
      setEnabled: setMixpanel,
      config: [
        { label: 'Project Token', value: 'abc123def456...' },
        { label: 'API Secret', value: '••••••••••••' },
      ],
    },
    {
      name: 'Segment',
      description: 'Plataforma de datos de clientes',
      icon: Activity,
      enabled: segment,
      setEnabled: setSegment,
      config: [
        { label: 'Write Key', value: 'No configurado' },
        { label: 'Source ID', value: 'No configurado' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Integraciones de Analytics</h1>
        <p className="mt-1 text-zinc-400">Conecta herramientas de análisis y seguimiento</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <BarChart3 className="h-8 w-8 text-blue-400" />
          <p className="mt-3 text-2xl font-bold text-white">{services.filter(s => s.enabled).length}</p>
          <p className="text-sm text-zinc-400">Servicios Activos</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <TrendingUp className="h-8 w-8 text-green-400" />
          <p className="mt-3 text-2xl font-bold text-white">234K</p>
          <p className="text-sm text-zinc-400">Eventos Rastreados Hoy</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Activity className="h-8 w-8 text-purple-400" />
          <p className="mt-3 text-2xl font-bold text-white">99.8%</p>
          <p className="text-sm text-zinc-400">Tasa de Éxito</p>
        </div>
      </div>

      {/* Services */}
      {services.map((service) => (
        <div key={service.name} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-blue-600/20 p-3">
                <service.icon className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white">{service.name}</h3>
                  {service.enabled && (
                    <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">
                      <CheckCircle className="h-3 w-3" />
                      Activo
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-zinc-400">{service.description}</p>
              </div>
            </div>
            <button
              onClick={() => service.setEnabled(!service.enabled)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                service.enabled ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  service.enabled ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Configuration */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {service.config.map((config) => (
              <div key={config.label}>
                <label className="block text-sm font-medium text-zinc-300 mb-2">{config.label}</label>
                <input
                  type="text"
                  defaultValue={config.value}
                  disabled={!service.enabled}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Probar Conexión
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
