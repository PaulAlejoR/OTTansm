'use client';

import { DollarSign, TrendingUp, Users, CreditCard, ArrowUp, ArrowDown } from 'lucide-react';

export default function RevenuePage() {
  const stats = [
    { name: 'Ingresos Totales', value: '€45.2K', change: '+15.3%', trend: 'up', icon: DollarSign, color: 'from-green-600 to-emerald-600' },
    { name: 'Suscriptores Premium', value: '3.2K', change: '+12.5%', trend: 'up', icon: Users, color: 'from-purple-600 to-pink-600' },
    { name: 'Ingresos Mensuales', value: '€12.8K', change: '+8.7%', trend: 'up', icon: TrendingUp, color: 'from-blue-600 to-cyan-600' },
    { name: 'Transacciones', value: '892', change: '-2.3%', trend: 'down', icon: CreditCard, color: 'from-orange-600 to-red-600' },
  ];

  const revenueByPlan = [
    { plan: 'Premium', suscriptores: 2100, ingreso: '€31,500', percentage: 70 },
    { plan: 'Plus', suscriptores: 850, ingreso: '€10,200', percentage: 22 },
    { plan: 'Basic', suscriptores: 250, ingreso: '€3,500', percentage: 8 },
  ];

  const monthlyRevenue = [
    { month: 'Ene', revenue: 12800 },
    { month: 'Feb', revenue: 13200 },
    { month: 'Mar', revenue: 14100 },
    { month: 'Abr', revenue: 13800 },
    { month: 'May', revenue: 15200 },
    { month: 'Jun', revenue: 16500 },
  ];

  const topTransactions = [
    { id: 1, user: 'Juan Pérez', plan: 'Premium', amount: '€15.00', date: '2024-01-03', status: 'Completado' },
    { id: 2, user: 'María García', plan: 'Plus', amount: '€12.00', date: '2024-01-03', status: 'Completado' },
    { id: 3, user: 'Carlos López', plan: 'Premium', amount: '€15.00', date: '2024-01-02', status: 'Completado' },
    { id: 4, user: 'Ana Martínez', plan: 'Basic', amount: '€8.00', date: '2024-01-02', status: 'Pendiente' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Ingresos</h1>
        <p className="mt-1 text-zinc-400">Suscripciones y transacciones</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.trend === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue by Plan */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Ingresos por Plan</h2>
          <div className="space-y-4">
            {revenueByPlan.map((item) => (
              <div key={item.plan}>
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">{item.plan}</p>
                    <p className="text-sm text-zinc-400">{item.suscriptores} suscriptores</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">{item.ingreso}</p>
                    <p className="text-sm text-zinc-400">{item.percentage}%</p>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green-600 to-emerald-600"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Revenue Chart */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Ingresos Mensuales</h2>
          <div className="flex items-end justify-between gap-2" style={{ height: '200px' }}>
            {monthlyRevenue.map((month) => {
              const maxRevenue = Math.max(...monthlyRevenue.map(m => m.revenue));
              const height = (month.revenue / maxRevenue) * 100;
              
              return (
                <div key={month.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="relative w-full">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-green-600 to-emerald-600"
                      style={{ height: `${height * 1.6}px` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-white">€{(month.revenue / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-zinc-500">{month.month}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Transacciones Recientes</h2>
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Plan</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Monto</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Fecha</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {topTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{transaction.user}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium text-purple-400">
                      {transaction.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-400">{transaction.amount}</td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{transaction.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      transaction.status === 'Completado'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
