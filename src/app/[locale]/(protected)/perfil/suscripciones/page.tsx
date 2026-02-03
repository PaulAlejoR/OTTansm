'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { Loader2, CreditCard } from 'lucide-react';
import { useMySubscription, useBillingHistory, useSubscriptionPlans } from '@/hooks/useSubscription';

export default function SuscripcionesPage() {
  // Fetch data from backend
  const { data: subscription, isLoading: subscriptionLoading } = useMySubscription();
  const { data: billingData, isLoading: billingLoading } = useBillingHistory();
  const { data: plans, isLoading: plansLoading } = useSubscriptionPlans({ isActive: true });

  const isLoading = subscriptionLoading || billingLoading || plansLoading;

  // Transform current plan data
  const currentPlan = useMemo(() => {
    if (!subscription?.plan) {
      return {
        name: 'Sin Plan',
        price: 0,
        billing: 'mensual',
        nextBilling: '-',
        features: [],
      };
    }

    const plan = subscription.plan;
    const nextBillingDate = subscription.currentPeriodEnd
      ? new Date(subscription.currentPeriodEnd).toLocaleDateString('es-ES', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : '-';

    return {
      name: plan.name,
      price: plan.price,
      billing: plan.billingPeriod === 'yearly' ? 'anual' : 'mensual',
      nextBilling: nextBillingDate,
      features: plan.features || [],
    };
  }, [subscription]);

  // Transform billing history
  const billingHistory = useMemo(() => {
    if (!billingData?.payments) return [];

    return billingData.payments.slice(0, 5).map((payment) => ({
      id: payment.id,
      date: new Date(payment.paidAt || payment.createdAt).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      amount: payment.amount,
      status: payment.status === 'succeeded' ? 'Pagado' : payment.status,
      method: payment.paymentMethod || 'Método de pago',
    }));
  }, [billingData]);

  // Transform other plans (excluding current)
  const otherPlans = useMemo(() => {
    if (!plans) return [];

    const planColors = [
      'from-zinc-600 to-zinc-700',
      'from-blue-600 to-cyan-600',
      'from-amber-600 to-orange-600',
      'from-green-600 to-emerald-600',
    ];

    return plans
      .filter((p) => p.id !== subscription?.planId)
      .slice(0, 3)
      .map((plan, index) => ({
        name: plan.name,
        price: plan.price,
        features: plan.features?.slice(0, 4) || [],
        color: planColors[index % planColors.length],
      }));
  }, [plans, subscription]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando suscripción...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Mi Suscripción
                </span>
              </h1>
              <p className="text-gray-400">Administra tu plan y métodos de pago</p>
            </div>
            <Link
              href="/perfil"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Volver
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content - Current Plan & Billing */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Plan */}
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/50 rounded-2xl p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-white">{currentPlan.name}</h2>
                    <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      PLAN ACTUAL
                    </span>
                  </div>
                  <p className="text-4xl font-bold text-white">
                    ${currentPlan.price}
                    <span className="text-lg text-gray-300 font-normal">/mes</span>
                  </p>
                </div>
                <div className="text-6xl">👑</div>
              </div>

              <div className="space-y-3 mb-6">
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-white">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-white hover:bg-gray-100 text-black py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105">
                  Cambiar Plan
                </button>
                <button className="flex-1 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 text-white py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105">
                  Cancelar Suscripción
                </button>
              </div>
            </div>

            {/* Billing History */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Historial de Facturación</h2>
              <div className="space-y-4">
                {billingHistory.map((bill) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-white">{bill.date}</p>
                      <p className="text-sm text-gray-400">{bill.method}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">${bill.amount}</p>
                      <span className="text-xs text-green-400 font-semibold">{bill.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-semibold transition-all duration-300">
                Ver Historial Completo
              </button>
            </div>
          </div>

          {/* Sidebar - Other Plans & Info */}
          <div className="space-y-6">
            {/* Next Billing */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Próximo Cobro</h3>
              <p className="text-3xl font-bold text-purple-400 mb-2">
                ${currentPlan.price}
              </p>
              <p className="text-sm text-gray-400 mb-4">{currentPlan.nextBilling}</p>
              <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-semibold transition-all duration-300">
                Métodos de Pago
              </button>
            </div>

            {/* Explore Other Plans */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Explorar Otros Planes</h3>
              <div className="space-y-3">
                {otherPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`bg-gradient-to-br ${plan.color} rounded-xl p-4 hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-white">{plan.name}</h4>
                      <p className="text-lg font-bold text-white">${plan.price}</p>
                    </div>
                    <ul className="text-xs text-white/80 space-y-1">
                      {plan.features.map((feature, i) => (
                        <li key={i}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link
                href="/suscripciones"
                className="block w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white py-3 rounded-xl font-bold text-center transition-all duration-300 hover:scale-105"
              >
                Ver Todos los Planes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
