'use client';

import { Palette, Type, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

export default function TemasPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState('dark');

  const themes = [
    { id: 'dark', name: 'Oscuro', primary: '#a855f7', secondary: '#3b82f6', bg: '#09090b' },
    { id: 'light', name: 'Claro', primary: '#8b5cf6', secondary: '#3b82f6', bg: '#ffffff' },
    { id: 'midnight', name: 'Medianoche', primary: '#6366f1', secondary: '#8b5cf6', bg: '#0c0a09' },
    { id: 'forest', name: 'Bosque', primary: '#10b981', secondary: '#059669', bg: '#064e3b' },
  ];

  const colors = [
    { name: 'Primary', value: '#a855f7', variable: '--color-primary' },
    { name: 'Secondary', value: '#3b82f6', variable: '--color-secondary' },
    { name: 'Accent', value: '#ec4899', variable: '--color-accent' },
    { name: 'Success', value: '#10b981', variable: '--color-success' },
    { name: 'Warning', value: '#f59e0b', variable: '--color-warning' },
    { name: 'Error', value: '#ef4444', variable: '--color-error' },
  ];

  const fonts = [
    { name: 'Inter', category: 'Sans-serif', preview: 'The quick brown fox' },
    { name: 'Roboto', category: 'Sans-serif', preview: 'The quick brown fox' },
    { name: 'Poppins', category: 'Sans-serif', preview: 'The quick brown fox' },
    { name: 'Montserrat', category: 'Sans-serif', preview: 'The quick brown fox' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración de Temas</h1>
        <p className="mt-1 text-zinc-400">Personaliza la apariencia de tu plataforma</p>
      </div>

      {/* Theme Presets */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Temas Predefinidos</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              className={`group rounded-lg border p-4 text-left transition-all ${
                selectedTheme === theme.id
                  ? 'border-purple-600 bg-purple-600/20'
                  : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-700'
              }`}
            >
              <div className="mb-3 flex gap-2">
                <div className="h-8 w-8 rounded" style={{ backgroundColor: theme.primary }} />
                <div className="h-8 w-8 rounded" style={{ backgroundColor: theme.secondary }} />
                <div className="h-8 w-8 rounded border border-zinc-700" style={{ backgroundColor: theme.bg }} />
              </div>
              <p className="font-medium text-white">{theme.name}</p>
              <p className="text-sm text-zinc-400">{theme.id}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Dark Mode */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Modo de Visualización</h2>
        <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
          <div className="flex items-center gap-3">
            {darkMode ? (
              <Moon className="h-5 w-5 text-purple-400" />
            ) : (
              <Sun className="h-5 w-5 text-yellow-400" />
            )}
            <div>
              <p className="font-medium text-white">{darkMode ? 'Modo Oscuro' : 'Modo Claro'}</p>
              <p className="text-sm text-zinc-400">Tema de color predeterminado</p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full ${
              darkMode ? 'bg-purple-600' : 'bg-zinc-700'
            }`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
              darkMode ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>

      {/* Colors */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Paleta de Colores</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <div key={color.name} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-medium text-white">{color.name}</p>
                <div
                  className="h-8 w-8 rounded border border-zinc-700"
                  style={{ backgroundColor: color.value }}
                />
              </div>
              <input
                type="color"
                defaultValue={color.value}
                className="h-10 w-full rounded border border-zinc-700 bg-zinc-800"
              />
              <p className="mt-2 font-mono text-xs text-zinc-500">{color.variable}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Tipografía</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Fuente Principal</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              {fonts.map((font) => (
                <option key={font.name} value={font.name}>
                  {font.name} - {font.category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Tamaño Base (px)</label>
              <input
                type="number"
                defaultValue="16"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Line Height</label>
              <input
                type="number"
                step="0.1"
                defaultValue="1.5"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>

          {/* Font Preview */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-6">
            <p className="mb-2 text-sm text-zinc-400">Vista Previa</p>
            <h1 className="mb-2 text-4xl font-bold text-white">Heading 1</h1>
            <h2 className="mb-2 text-2xl font-bold text-white">Heading 2</h2>
            <h3 className="mb-3 text-xl font-semibold text-white">Heading 3</h3>
            <p className="text-white">Texto de párrafo normal con tamaño estándar.</p>
            <p className="mt-2 text-sm text-zinc-400">Texto secundario más pequeño.</p>
          </div>
        </div>
      </div>

      {/* Border Radius */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Bordes y Espaciado</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Border Radius (px)</label>
            <input
              type="number"
              defaultValue="8"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Espaciado Base (px)</label>
            <input
              type="number"
              defaultValue="16"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Restablecer
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Tema
        </button>
      </div>
    </div>
  );
}
