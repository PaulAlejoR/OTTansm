'use client';

import { CreditCard, DollarSign, Wallet, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function PaymentIntegrationPage() {
  const [stripe, setStripe] = useState(true);
  const [paypal, setPaypal] = useState(true);
  const [mercadopago, setMercadopago] = useState(true);

  const services = [
    {
      name: 'Stripe',
      description: 'Procesamiento de pagos con tarjeta',
      icon: CreditCard,
      enabled: stripe,
      setEnabled: setStripe,
      config: [
        { label: 'Publishable Key', value: 'pk_live_...' },
        { label: 'Secret Key', value: 'sk_live_...' },
        { label: 'Webhook Secret', value: 'whsec_...' },
      ],
      stats: { transactions: 1234, revenue: '€45,200' },
    },
    {
      name: 'PayPal',
      description: 'Pagos con PayPal y tarjetas',
      icon: DollarSign,
      enabled: paypal,
      setEnabled: setPaypal,
      config: [
        { label: 'Client ID', value: 'AXY...' },
        { label: 'Secret', value: '••••••••••••' },
      ],
      stats: { transactions: 892, revenue: '€28,900' },
    },
    {
      name: 'Mercado Pago',
      description: 'Pagos en Latinoamérica',
      icon: Wallet,
      enabled: mercadopago,
      setEnabled: setMercadopago,
      config: [
        { label: 'Public Key', value: 'APP_USR...' },
        { label: 'Access Token', value: 'APP_USR...' },
      ],
      stats: { transactions: 567, revenue: '€15,600' },
    },
  ];

  const totalRevenue = services.reduce((acc, service) => {
    if (!service.enabled) return acc;
    const revenue = parseFloat(service.stats.revenue.replace(/[€,]/g, ''));
    return acc + revenue;
  }, 0);

  const totalTransactions = services.reduce((acc, service) => {
    if (!service.enabled) return acc;
    return acc + service.stats.transactions;
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Integraciones de Pagos</h1>
        <p className="mt-1 text-zinc-400">Gestiona los métodos de pago de tu plataforma</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <CreditCard className="h-8 w-8 text-green-400" />
          <p className="mt-3 text-2xl font-bold text-white">{services.filter(s => s.enabled).length}</p>
          <p className="text-sm text-zinc-400">Métodos Activos</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <DollarSign className="h-8 w-8 text-blue-400" />
          <p className="mt-3 text-2xl font-bold text-white">€{totalRevenue.toLocaleString()}</p>
          <p className="text-sm text-zinc-400">Ingresos Totales</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Wallet className="h-8 w-8 text-purple-400" />
          <p className="mt-3 text-2xl font-bold text-white">{totalTransactions.toLocaleString()}</p>
          <p className="text-sm text-zinc-400">Transacciones</p>
        </div>
      </div>

      {/* Services */}
      {services.map((service) => (
        <div key={service.name} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-green-600/20 p-3">
                <service.icon className="h-6 w-6 text-green-400" />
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
                {service.enabled && (
                  <div className="mt-2 flex gap-4 text-sm">
                    <span className="text-zinc-500">
                      <span className="font-medium text-white">{service.stats.transactions}</span> transacciones
                    </span>
                    <span className="text-zinc-500">
                      <span className="font-medium text-green-400">{service.stats.revenue}</span> ingresos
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
