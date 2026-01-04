'use client';

import Link from 'next/link';
import { FileText, Download, Calendar, Settings } from 'lucide-react';

export default function ReportesPage() {
  const predefinedReports = [
    { name: 'Reporte de Audiencia', description: 'Datos demográficos y geográficos', icon: FileText, color: 'blue' },
    { name: 'Reporte de Contenido', description: 'Rendimiento de videos y streams', icon: FileText, color: 'purple' },
    { name: 'Reporte de Engagement', description: 'Interacciones y retención', icon: FileText, color: 'green' },
    { name: 'Reporte de Ingresos', description: 'Suscripciones y transacciones', icon: FileText, color: 'yellow' },
  ];

  const recentReports = [
    { id: 1, name: 'Reporte Mensual - Diciembre 2023', type: 'Completo', date: '2024-01-01', size: '2.3 MB' },
    { id: 2, name: 'Análisis de Audiencia Q4', type: 'Audiencia', date: '2023-12-28', size: '1.8 MB' },
    { id: 3, name: 'Rendimiento de Contenido', type: 'Contenido', date: '2023-12-25', size: '3.1 MB' },
    { id: 4, name: 'Reporte de Ingresos Anual', type: 'Revenue', date: '2023-12-20', size: '4.5 MB' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Reportes</h1>
          <p className="mt-1 text-zinc-400">Genera y descarga reportes personalizados</p>
        </div>
        <Link
          href="/admin/analytics/reportes/personalizado"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
        >
          <Settings className="h-5 w-5" />
          Reporte Personalizado
        </Link>
      </div>

      {/* Predefined Reports */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Reportes Predefinidos</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {predefinedReports.map((report) => (
            <div
              key={report.name}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`rounded-lg bg-${report.color}-600/20 p-3`}>
                    <report.icon className={`h-6 w-6 text-${report.color}-400`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                      {report.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{report.description}</p>
                  </div>
                </div>
                <button className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white">
                  <Download className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Reportes Generados</h2>
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Nombre</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Tipo</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Fecha</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Tamaño</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-zinc-400">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-zinc-500" />
                      <span className="font-medium text-white">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium text-purple-400">
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{report.date}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{report.size}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300">
                      <Download className="h-4 w-4" />
                      Descargar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/analytics/reportes/exportar"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Download className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Exportar Datos</h3>
          <p className="mt-1 text-sm text-zinc-400">Descarga datos en CSV o JSON</p>
        </Link>
        <Link
          href="/admin/analytics/reportes/personalizado"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Settings className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Reporte Personalizado</h3>
          <p className="mt-1 text-sm text-zinc-400">Crea reportes a medida</p>
        </Link>
      </div>
    </div>
  );
}
