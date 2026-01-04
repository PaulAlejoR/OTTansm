'use client';

import { Download, FileText, Database } from 'lucide-react';
import { useState } from 'react';

export default function ExportarPage() {
  const [format, setFormat] = useState('csv');
  const [dateRange, setDateRange] = useState('30');

  const exportOptions = [
    { name: 'CSV', description: 'Compatible con Excel y hojas de cálculo', icon: FileText, format: 'csv' },
    { name: 'JSON', description: 'Formato estructurado para APIs', icon: Database, format: 'json' },
    { name: 'PDF', description: 'Documento imprimible', icon: FileText, format: 'pdf' },
  ];

  const dataTypes = [
    { name: 'Audiencia', selected: true },
    { name: 'Contenido', selected: true },
    { name: 'Engagement', selected: false },
    { name: 'Revenue', selected: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Exportar Datos</h1>
        <p className="mt-1 text-zinc-400">Descarga datos en diferentes formatos</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Export Format */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Formato de Exportación</h2>
          <div className="space-y-3">
            {exportOptions.map((option) => (
              <button
                key={option.format}
                onClick={() => setFormat(option.format)}
                className={`w-full rounded-lg border p-4 text-left transition-colors ${
                  format === option.format
                    ? 'border-purple-600 bg-purple-600/20'
                    : 'border-zinc-800 bg-zinc-800/50 hover:bg-zinc-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <option.icon className={`h-5 w-5 ${
                    format === option.format ? 'text-purple-400' : 'text-zinc-400'
                  }`} />
                  <div>
                    <p className="font-medium text-white">{option.name}</p>
                    <p className="text-sm text-zinc-400">{option.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="space-y-6">
          {/* Date Range */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Rango de Fechas</h2>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="7">Últimos 7 días</option>
              <option value="30">Últimos 30 días</option>
              <option value="90">Últimos 90 días</option>
              <option value="365">Último año</option>
              <option value="all">Todo el tiempo</option>
            </select>
          </div>

          {/* Data Types */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Tipos de Datos</h2>
            <div className="space-y-2">
              {dataTypes.map((type) => (
                <label key={type.name} className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-800/50 p-3 cursor-pointer hover:bg-zinc-800">
                  <input
                    type="checkbox"
                    defaultChecked={type.selected}
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-purple-600 focus:ring-2 focus:ring-purple-500/20"
                  />
                  <span className="text-white">{type.name}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-500">
          <Download className="h-5 w-5" />
          Exportar Datos
        </button>
      </div>
    </div>
  );
}
