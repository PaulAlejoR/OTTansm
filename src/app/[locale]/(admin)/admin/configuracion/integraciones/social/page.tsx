'use client';

import { Facebook, Twitter, Instagram, Music, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function SocialIntegrationPage() {
  const [facebook, setFacebook] = useState(true);
  const [twitter, setTwitter] = useState(true);
  const [instagram, setInstagram] = useState(false);
  const [tiktok, setTiktok] = useState(false);

  const services = [
    {
      name: 'Facebook',
      description: 'Publicar y compartir contenido en Facebook',
      icon: Facebook,
      enabled: facebook,
      setEnabled: setFacebook,
      config: [
        { label: 'App ID', value: '123456789012345' },
        { label: 'App Secret', value: '••••••••••••••••••••••••••••••••' },
        { label: 'Page Access Token', value: 'EAA...' },
      ],
      stats: { followers: '45.2K', posts: 234 },
      color: 'blue',
    },
    {
      name: 'Twitter',
      description: 'Compartir actualizaciones en Twitter/X',
      icon: Twitter,
      enabled: twitter,
      setEnabled: setTwitter,
      config: [
        { label: 'API Key', value: 'xyz123abc...' },
        { label: 'API Secret', value: '••••••••••••••••••••' },
        { label: 'Access Token', value: '1234567890...' },
      ],
      stats: { followers: '23.8K', posts: 892 },
      color: 'sky',
    },
    {
      name: 'Instagram',
      description: 'Publicar contenido en Instagram',
      icon: Instagram,
      enabled: instagram,
      setEnabled: setInstagram,
      config: [
        { label: 'Access Token', value: 'No configurado' },
        { label: 'Instagram Business ID', value: 'No configurado' },
      ],
      stats: { followers: '0', posts: 0 },
      color: 'pink',
    },
    {
      name: 'TikTok',
      description: 'Compartir videos cortos en TikTok',
      icon: Music,
      enabled: tiktok,
      setEnabled: setTiktok,
      config: [
        { label: 'Client Key', value: 'No configurado' },
        { label: 'Client Secret', value: 'No configurado' },
      ],
      stats: { followers: '0', posts: 0 },
      color: 'purple',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Integraciones de Redes Sociales</h1>
        <p className="mt-1 text-zinc-400">Conecta y comparte contenido en redes sociales</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Redes Conectadas</p>
          <p className="mt-2 text-2xl font-bold text-white">{services.filter(s => s.enabled).length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Seguidores Totales</p>
          <p className="mt-2 text-2xl font-bold text-white">69K</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Posts Publicados</p>
          <p className="mt-2 text-2xl font-bold text-white">1,126</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Engagement Rate</p>
          <p className="mt-2 text-2xl font-bold text-green-400">8.4%</p>
        </div>
      </div>

      {/* Services */}
      {services.map((service) => (
        <div key={service.name} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`rounded-lg bg-${service.color}-600/20 p-3`}>
                <service.icon className={`h-6 w-6 text-${service.color}-400`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white">{service.name}</h3>
                  {service.enabled && (
                    <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">
                      <CheckCircle className="h-3 w-3" />
                      Conectado
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-zinc-400">{service.description}</p>
                {service.enabled && (
                  <div className="mt-2 flex gap-4 text-sm">
                    <span className="text-zinc-500">
                      <span className="font-medium text-white">{service.stats.followers}</span> seguidores
                    </span>
                    <span className="text-zinc-500">
                      <span className="font-medium text-blue-400">{service.stats.posts}</span> posts
                    </span>
                  </div>
                )}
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
          <div className="mt-6 grid gap-4 md:grid-cols-3">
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

          {service.enabled && (
            <div className="mt-4 flex gap-2">
              <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                Probar Conexión
              </button>
              <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">
                Ver Analíticas
              </button>
            </div>
          )}
        </div>
      ))}

      {/* Actions */}
      <div className="flex justify-end">
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
