'use client';

import { Settings, Plus, X } from 'lucide-react';
import { useState } from 'react';

export default function PersonalizadoPage() {
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

  const availableMetrics = [
    { id: 'users', name: 'Usuarios', category: 'Audiencia' },
    { id: 'views', name: 'Vistas', category: 'Contenido' },
    { id: 'likes', name: 'Likes', category: 'Engagement' },
    { id: 'comments', name: 'Comentarios', category: 'Engagement' },
    { id: 'shares', name: 'Compartidos', category: 'Engagement' },
    { id: 'watchtime', name: 'Tiempo de Visión', category: 'Contenido' },
    { id: 'revenue', name: 'Ingresos', category: 'Revenue' },
    { id: 'subscribers', name: 'Suscriptores', category: 'Revenue' },
  ];

  const toggleMetric = (metricId: string) => {
    setSelectedMetrics(prev => 
      prev.includes(metricId) 
        ? prev.filter(id => id !== metricId)
        : [...prev, metricId]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Reporte Personalizado</h1>
        <p className="mt-1 text-zinc-400">Crea reportes con las métricas que necesites</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Available Metrics */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Métricas Disponibles</h2>
          <div className="space-y-2">
            {availableMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => toggleMetric(metric.id)}
                disabled={selectedMetrics.includes(metric.id)}
                className={`w-full flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                  selectedMetrics.includes(metric.id)
                    ? 'border-zinc-700 bg-zinc-800/30 opacity-50 cursor-not-allowed'
                    : 'border-zinc-800 bg-zinc-800/50 hover:bg-zinc-800 cursor-pointer'
                }`}
              >
                <div>
                  <p className="font-medium text-white">{metric.name}</p>
                  <p className="text-xs text-zinc-500">{metric.category}</p>
                </div>
                {!selectedMetrics.includes(metric.id) && (
                  <Plus className="h-5 w-5 text-purple-400" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Metrics */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Métricas Seleccionadas ({selectedMetrics.length})</h2>
          {selectedMetrics.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Settings className="h-12 w-12 text-zinc-700" />
              <p className="mt-4 text-sm text-zinc-400">Selecciona métricas para tu reporte</p>
            </div>
          ) : (
            <div className="space-y-2">
              {selectedMetrics.map((metricId) => {
                const metric = availableMetrics.find(m => m.id === metricId);
                return (
                  <div
                    key={metricId}
                    className="flex items-center justify-between rounded-lg border border-purple-700 bg-purple-600/20 p-3"
                  >
                    <div>
                      <p className="font-medium text-white">{metric?.name}</p>
                      <p className="text-xs text-zinc-400">{metric?.category}</p>
                    </div>
                    <button
                      onClick={() => toggleMetric(metricId)}
                      className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Report Options */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-lg font-bold text-white">Opciones del Reporte</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Nombre del Reporte</label>
            <input
              type="text"
              placeholder="Mi Reporte Personalizado"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Formato</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              <option>CSV</option>
              <option>JSON</option>
              <option>PDF</option>
            </select>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Guardar Plantilla
        </button>
        <button 
          disabled={selectedMetrics.length === 0}
          className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generar Reporte
        </button>
      </div>
    </div>
  );
}
