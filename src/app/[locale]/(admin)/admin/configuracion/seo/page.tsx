'use client';

import { Globe, FileText, Search, BarChart3 } from 'lucide-react';
import { useState } from 'react';

export default function SEOPage() {
  const [indexing, setIndexing] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración SEO</h1>
        <p className="mt-1 text-zinc-400">Optimiza tu sitio para motores de búsqueda</p>
      </div>

      {/* SEO Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Search className="h-8 w-8 text-green-400" />
          <p className="mt-3 text-2xl font-bold text-white">89</p>
          <p className="text-sm text-zinc-400">SEO Score</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Globe className="h-8 w-8 text-blue-400" />
          <p className="mt-3 text-2xl font-bold text-white">1,234</p>
          <p className="text-sm text-zinc-400">Páginas Indexadas</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <FileText className="h-8 w-8 text-purple-400" />
          <p className="mt-3 text-2xl font-bold text-white">45</p>
          <p className="text-sm text-zinc-400">Backlinks</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <BarChart3 className="h-8 w-8 text-yellow-400" />
          <p className="mt-3 text-2xl font-bold text-white">12.5K</p>
          <p className="text-sm text-zinc-400">Tráfico Orgánico</p>
        </div>
      </div>

      {/* Meta Tags */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Meta Tags Globales</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título del Sitio</label>
            <input
              type="text"
              defaultValue="OTT Platform - Tu contenido favorito en streaming"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
            <p className="mt-1 text-xs text-zinc-500">60 caracteres (óptimo: 50-60)</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Meta Descripción</label>
            <textarea
              rows={3}
              defaultValue="Disfruta del mejor contenido en streaming. Miles de videos, transmisiones en vivo y más."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
            <p className="mt-1 text-xs text-zinc-500">95 caracteres (óptimo: 150-160)</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Palabras Clave</label>
            <input
              type="text"
              defaultValue="streaming, videos, live, entretenimiento, tecnología"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
      </div>

      {/* Open Graph */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Open Graph (Redes Sociales)</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">OG Title</label>
            <input
              type="text"
              defaultValue="OTT Platform"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">OG Type</label>
            <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
              <option>website</option>
              <option>video.other</option>
              <option>article</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-zinc-300 mb-2">OG Description</label>
            <textarea
              rows={2}
              defaultValue="Plataforma de streaming con contenido de calidad"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-zinc-300 mb-2">OG Image URL</label>
            <input
              type="url"
              defaultValue="https://platform.com/og-image.jpg"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </div>
      </div>

      {/* Sitemap & Robots */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Sitemap</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Generar Sitemap Automático</p>
                <p className="text-sm text-zinc-400">Actualizar diariamente</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-green-600">
                <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition" />
              </button>
            </div>
            <div>
              <p className="text-sm text-zinc-400">URL del Sitemap</p>
              <p className="mt-1 font-mono text-sm text-white">/sitemap.xml</p>
            </div>
            <button className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
              Regenerar Sitemap
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Robots.txt</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">Permitir Indexación</p>
                <p className="text-sm text-zinc-400">Permitir rastreo de bots</p>
              </div>
              <button
                onClick={() => setIndexing(!indexing)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                  indexing ? 'bg-green-600' : 'bg-zinc-700'
                }`}
              >
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  indexing ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Contenido Robots.txt</label>
              <textarea
                rows={4}
                defaultValue="User-agent: *\nAllow: /\nSitemap: https://platform.com/sitemap.xml"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-mono text-sm text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Analizar SEO
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
