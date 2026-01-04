'use client';

import { Mail, Send, CheckCircle, Settings } from 'lucide-react';
import { useState } from 'react';

export default function EmailPage() {
  const [smtpEnabled, setSmtpEnabled] = useState(true);

  const emailTemplates = [
    { name: 'Bienvenida', subject: 'Bienvenido a la plataforma', status: 'Activo', sent: 1234 },
    { name: 'Recuperación de contraseña', subject: 'Restablecer tu contraseña', status: 'Activo', sent: 456 },
    { name: 'Verificación de email', subject: 'Verifica tu cuenta', status: 'Activo', sent: 892 },
    { name: 'Newsletter semanal', subject: 'Lo mejor de la semana', status: 'Inactivo', sent: 0 },
  ];

  const emailStats = [
    { label: 'Enviados Hoy', value: '234', icon: Send, color: 'blue' },
    { label: 'Entregados', value: '98.5%', icon: CheckCircle, color: 'green' },
    { label: 'Abiertos', value: '45.2%', icon: Mail, color: 'purple' },
    { label: 'Cola', value: '12', icon: Settings, color: 'yellow' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración de Email</h1>
        <p className="mt-1 text-zinc-400">Gestiona el envío de correos electrónicos</p>
      </div>

      {/* Email Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {emailStats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className={`mb-4 inline-flex rounded-lg bg-${stat.color}-600/20 p-3`}>
              <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-zinc-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* SMTP Configuration */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración SMTP</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Servidor SMTP</label>
            <input
              type="text"
              placeholder="smtp.example.com"
              defaultValue="smtp.gmail.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Puerto</label>
            <input
              type="number"
              placeholder="587"
              defaultValue="587"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Usuario</label>
            <input
              type="email"
              placeholder="your-email@example.com"
              defaultValue="noreply@platform.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
          <div>
            <p className="font-medium text-white">Habilitar SMTP</p>
            <p className="text-sm text-zinc-400">Activar envío de emails</p>
          </div>
          <button
            onClick={() => setSmtpEnabled(!smtpEnabled)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              smtpEnabled ? 'bg-green-600' : 'bg-zinc-700'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                smtpEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Email Templates */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Plantillas de Email</h2>
          <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
            Nueva Plantilla
          </button>
        </div>
        <div className="space-y-3">
          {emailTemplates.map((template) => (
            <div key={template.name} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">{template.name}</p>
                <p className="text-sm text-zinc-400">{template.subject}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{template.sent}</p>
                  <p className="text-xs text-zinc-500">enviados</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                  template.status === 'Activo'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-zinc-700 text-zinc-400'
                }`}>
                  {template.status}
                </span>
                <button className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-white transition-colors hover:bg-zinc-700">
                  Editar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Probar Configuración
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
