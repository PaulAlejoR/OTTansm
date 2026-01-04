'use client';

import { BarChart3, CreditCard, Share2, Youtube, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function IntegracionesPage() {
  const integrations = [
    {
      name: 'Analytics',
      description: 'Google Analytics, Mixpanel, Segment',
      icon: BarChart3,
      status: 'connected',
      href: '/admin/configuracion/integraciones/analytics',
      color: 'blue',
      services: 2,
    },
    {
      name: 'Pagos',
      description: 'Stripe, PayPal, Mercado Pago',
      icon: CreditCard,
      status: 'connected',
      href: '/admin/configuracion/integraciones/payment',
      color: 'green',
      services: 3,
    },
    {
      name: 'Redes Sociales',
      description: 'Facebook, Twitter, Instagram, TikTok',
      icon: Share2,
      status: 'partial',
      href: '/admin/configuracion/integraciones/social',
      color: 'purple',
      services: 4,
    },
    {
      name: 'YouTube',
      description: 'Sincronización de contenido',
      icon: Youtube,
      status: 'disconnected',
      href: '/admin/configuracion/integraciones/youtube',
      color: 'red',
      services: 1,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'connected':
        return (
          <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
            <CheckCircle className="h-3 w-3" />
            Conectado
          </span>
        );
      case 'partial':
        return (
          <span className="flex items-center gap-1 rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-medium text-yellow-400">
            <CheckCircle className="h-3 w-3" />
            Parcial
          </span>
        );
      case 'disconnected':
        return (
          <span className="flex items-center gap-1 rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400">
            <XCircle className="h-3 w-3" />
            Desconectado
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Integraciones</h1>
        <p className="mt-1 text-zinc-400">Conecta servicios externos a tu plataforma</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Integraciones</p>
          <p className="mt-2 text-2xl font-bold text-white">{integrations.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Conectadas</p>
          <p className="mt-2 text-2xl font-bold text-green-400">
            {integrations.filter(i => i.status === 'connected').length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Parciales</p>
          <p className="mt-2 text-2xl font-bold text-yellow-400">
            {integrations.filter(i => i.status === 'partial').length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Desconectadas</p>
          <p className="mt-2 text-2xl font-bold text-zinc-400">
            {integrations.filter(i => i.status === 'disconnected').length}
          </p>
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {integrations.map((integration) => (
          <Link
            key={integration.name}
            href={integration.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:bg-zinc-800/50"
          >
            <div className="flex items-start justify-between">
              <div className={`rounded-lg bg-${integration.color}-600/20 p-3`}>
                <integration.icon className={`h-6 w-6 text-${integration.color}-400`} />
              </div>
              {getStatusBadge(integration.status)}
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{integration.name}</h3>
            <p className="mt-1 text-sm text-zinc-400">{integration.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-zinc-500">{integration.services} servicios</span>
              <span className="text-sm font-medium text-purple-400 opacity-0 transition-opacity group-hover:opacity-100">
                Configurar →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
