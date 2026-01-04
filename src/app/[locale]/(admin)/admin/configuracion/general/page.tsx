'use client';

import { Globe, Save, Upload } from 'lucide-react';
import { useState } from 'react';

export default function GeneralPage() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración General</h1>
        <p className="mt-1 text-zinc-400">Ajustes básicos de la plataforma</p>
      </div>

      {/* Site Information */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Sitio</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Nombre del Sitio</label>
            <input
              type="text"
              defaultValue="OTT Platform"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Eslogan</label>
            <input
              type="text"
              defaultValue="Tu contenido favorito en streaming"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={3}
              defaultValue="Plataforma de streaming con el mejor contenido de video y transmisiones en vivo"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">URL del Sitio</label>
            <input
              type="url"
              defaultValue="https://platform.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Email de Contacto</label>
            <input
              type="email"
              defaultValue="contact@platform.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
      </div>

      {/* Logos and Images */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Logos e Imágenes</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Logo Principal</label>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800">
                <Globe className="h-8 w-8 text-zinc-500" />
              </div>
              <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                <Upload className="h-4 w-4" />
                Subir Logo
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Favicon</label>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800">
                <Globe className="h-8 w-8 text-zinc-500" />
              </div>
              <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                <Upload className="h-4 w-4" />
                Subir Favicon
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración Regional</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma Predeterminado</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              <option>Español</option>
              <option>English</option>
              <option>Português</option>
              <option>Français</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Zona Horaria</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              <option>UTC</option>
              <option>America/New_York</option>
              <option>Europe/Madrid</option>
              <option>America/Mexico_City</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Formato de Fecha</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </div>

      {/* Platform Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración de Plataforma</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Modo Mantenimiento</p>
              <p className="text-sm text-zinc-400">Desactivar el sitio temporalmente</p>
            </div>
            <button
              onClick={() => setMaintenanceMode(!maintenanceMode)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                maintenanceMode ? 'bg-yellow-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  maintenanceMode ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Usuarios por Página</label>
              <input
                type="number"
                defaultValue="20"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Videos por Página</label>
              <input
                type="number"
                defaultValue="12"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Restablecer
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          <Save className="h-5 w-5" />
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
