'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useSubscriptionPlans } from '@/hooks/useSubscription';
import type { ISubscriptionPlan } from '@/types/subscription.types';

// Plan display configuration by tier/slug
const planConfig: Record<string, { icon: string; color: string; borderColor: string; popular: boolean }> = {
  free: { icon: '🎯', color: 'from-zinc-600 to-zinc-700', borderColor: 'border-zinc-700', popular: false },
  basic: { icon: '📺', color: 'from-blue-600 to-blue-700', borderColor: 'border-blue-600', popular: false },
  premium: { icon: '⭐', color: 'from-purple-600 to-purple-700', borderColor: 'border-purple-600', popular: true },
  family: { icon: '👨‍👩‍👧‍👦', color: 'from-rose-600 to-rose-700', borderColor: 'border-rose-600', popular: false },
};

const faqs = [
  {
    question: '¿Puedo cancelar mi suscripción en cualquier momento?',
    answer: 'Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones. Tu acceso continuará hasta el final del período de facturación actual.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), PayPal, y transferencias bancarias.',
  },
  {
    question: '¿Puedo cambiar de plan más adelante?',
    answer: 'Sí, puedes actualizar o cambiar tu plan en cualquier momento desde la configuración de tu cuenta. Los cambios se aplicarán de inmediato.',
  },
  {
    question: '¿Hay período de prueba gratuito?',
    answer: 'Sí, ofrecemos 7 días de prueba gratuita para los planes Básico, Premium y Familiar. No se requiere compromiso.',
  },
  {
    question: '¿Puedo compartir mi cuenta?',
    answer: 'Depende del plan. El plan Familiar permite hasta 6 perfiles, mientras que otros planes tienen límites de dispositivos simultáneos.',
  },
  {
    question: '¿Qué incluye el contenido exclusivo?',
    answer: 'El contenido exclusivo incluye series originales, documentales, películas y eventos especiales disponibles solo para suscriptores Premium y Familiar.',
  },
];

export default function SuscripcionesPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Fetch plans from backend
  const { data: plansData, isLoading, error } = useSubscriptionPlans({ isActive: true });

  // Transform backend plans to display format
  const plans = useMemo(() => {
    if (!plansData) return [];

    return plansData.map((plan: ISubscriptionPlan) => {
      const config = planConfig[plan.slug] || planConfig['basic'];
      const price = billingPeriod === 'monthly' ? (plan.priceMonthly || 0) : (plan.priceYearly || 0);
      const isFree = price === 0 || plan.slug === 'free';

      // Build features with included/not included based on plan properties
      const features: { text: string; included: boolean }[] = plan.features.map(f => ({
        text: f,
        included: true,
      }));

      // Add standard feature flags from plan properties
      if (!plan.adFree) {
        features.push({ text: 'Contenido con publicidad', included: true });
      } else {
        features.unshift({ text: 'Sin publicidad', included: true });
      }

      if (plan.maxVideoQuality) {
        const qualityText = `Calidad ${plan.maxVideoQuality}`;
        if (!features.some(f => f.text.toLowerCase().includes('calidad'))) {
          features.unshift({ text: qualityText, included: true });
        }
      }

      if (plan.simultaneousStreams) {
        const deviceText = plan.simultaneousStreams === 1
          ? 'Un dispositivo a la vez'
          : `${plan.simultaneousStreams} dispositivos simultáneos`;
        if (!features.some(f => f.text.toLowerCase().includes('dispositivo'))) {
          features.push({ text: deviceText, included: true });
        }
      }

      if (!plan.offlineViewing) {
        features.push({ text: 'Sin descargas offline', included: false });
      } else {
        features.push({ text: 'Descargas offline', included: true });
      }

      return {
        id: plan.id,
        name: plan.name,
        price: billingPeriod === 'monthly' ? (plan.priceMonthly || 0) : (plan.priceYearly || 0) / 12,
        period: isFree ? 'Siempre gratis' : 'mes',
        description: plan.description || '',
        icon: config.icon,
        color: config.color,
        borderColor: config.borderColor,
        features: features.slice(0, 9), // Limit features for UI
        cta: isFree ? 'Plan Actual' : 'Suscribirse',
        popular: plan.isFeatured || config.popular,
      };
    }).sort((a, b) => a.price - b.price); // Sort by price ascending
  }, [plansData, billingPeriod]);

  const getPrice = (price: number) => {
    if (price === 0) return 'Gratis';
    if (billingPeriod === 'yearly') {
      const yearlyPrice = price * 12 * 0.8; // 20% descuento anual
      return `$${yearlyPrice.toFixed(2)}`;
    }
    return `$${price.toFixed(2)}`;
  };

  if (isLoading) {
    return (
      <main className="w-full min-h-full bg-gradient-to-b from-black via-zinc-950 to-black text-white flex items-center justify-center">
        <div className="text-center pt-24">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando planes...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="w-full min-h-full bg-gradient-to-b from-black via-zinc-950 to-black text-white flex items-center justify-center">
        <div className="text-center pt-24">
          <p className="text-red-400 mb-4">Error al cargar los planes de suscripción</p>
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-full bg-gradient-to-b from-black via-zinc-950 to-black text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(168,85,247,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(59,130,246,0.15),transparent_50%)]" />
        
        <div className="relative max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-purple-600/20 border border-purple-600/30 px-4 py-2 backdrop-blur-sm">
            <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-semibold text-purple-400">PLANES PREMIUM</span>
          </div>

          <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Elige el plan <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">perfecto</span> para ti
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 md:mb-10 max-w-3xl mx-auto">
            Disfruta de contenido ilimitado sin publicidad, en cualquier dispositivo y cancela cuando quieras.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-full p-2 border border-white/10">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all relative ${
                billingPeriod === 'yearly'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Anual
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="relative max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pb-10 sm:pb-16 md:pb-20">
        <div className="grid gap-4 sm:gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-b from-zinc-900 to-black border-2 ${
                plan.popular ? 'border-purple-500 shadow-2xl shadow-purple-600/30' : plan.borderColor
              } transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl ${
                plan.popular ? 'lg:-mt-8 lg:mb-8 lg:scale-105' : ''
              }`}
            >
              {/* Popular badge with animation */}
              {plan.popular && (
                <div className="absolute -top-1 -right-1 z-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-bl-3xl rounded-tr-3xl blur-lg opacity-75 animate-pulse" />
                    <div className="relative bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-bl-3xl rounded-tr-3xl shadow-lg flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 animate-spin" style={{animationDuration: '3s'}} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      MÁS POPULAR
                    </div>
                  </div>
                </div>
              )}

              {/* Animated gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              {/* Animated border glow */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />

              <div className="relative p-6 space-y-6">
                {/* Header */}
                <div className="text-center space-y-4">
                  {/* Icon with animated glow */}
                  <div className="relative inline-block">
                    <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                    <div className={`relative text-6xl mb-2 transform group-hover:scale-110 transition-transform duration-500 ${plan.popular ? 'animate-bounce' : ''}`} style={plan.popular ? {animationDuration: '3s'} : {}}>
                      {plan.icon}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      {plan.description}
                    </p>
                  </div>
                </div>

                {/* Price with enhanced styling */}
                <div className="text-center py-6 border-y border-zinc-800 group-hover:border-zinc-700 transition-colors relative">
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <div className={`relative text-5xl font-bold mb-1 ${
                    plan.popular 
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400' 
                      : 'text-white'
                  } group-hover:scale-110 transition-transform duration-300`}>
                    {getPrice(plan.price)}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {plan.price === 0 ? plan.period : `/${billingPeriod === 'monthly' ? 'mes' : 'año'}`}
                  </div>
                  {billingPeriod === 'yearly' && plan.price > 0 && (
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30 font-semibold">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Ahorras ${(plan.price * 12 * 0.2).toFixed(2)}
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      {feature.included ? (
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      )}
                      <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50'
                      : plan.id === 'free'
                      ? 'bg-zinc-800 text-gray-400 cursor-not-allowed'
                      : 'bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700'
                  } hover:scale-105`}
                  disabled={plan.id === 'free'}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pb-10 sm:pb-16 md:pb-20">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">Comparación Detallada</h2>
          <p className="text-sm sm:text-base text-gray-400">Encuentra el plan que mejor se adapte a tus necesidades</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full bg-zinc-900/50 backdrop-blur-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="p-4 text-left text-gray-400 font-semibold">Características</th>
                {plans.map((plan) => (
                  <th key={plan.id} className="p-4 text-center">
                    <div className="text-lg font-bold text-white">{plan.name}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-800 hover:bg-zinc-800/50">
                <td className="p-4 text-gray-300">Precio mensual</td>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 text-center text-white font-semibold">
                    {plan.price === 0 ? 'Gratis' : `$${plan.price}`}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-zinc-800 hover:bg-zinc-800/50">
                <td className="p-4 text-gray-300">Calidad de video</td>
                <td className="p-4 text-center text-gray-400">SD</td>
                <td className="p-4 text-center text-gray-300">HD</td>
                <td className="p-4 text-center text-gray-300">Full HD</td>
                <td className="p-4 text-center text-white font-semibold">4K Ultra HD</td>
              </tr>
              <tr className="border-b border-zinc-800 hover:bg-zinc-800/50">
                <td className="p-4 text-gray-300">Dispositivos simultáneos</td>
                <td className="p-4 text-center text-gray-400">1</td>
                <td className="p-4 text-center text-gray-300">2</td>
                <td className="p-4 text-center text-gray-300">4</td>
                <td className="p-4 text-center text-white font-semibold">6</td>
              </tr>
              <tr className="hover:bg-zinc-800/50">
                <td className="p-4 text-gray-300">Descargas offline</td>
                <td className="p-4 text-center text-gray-600">✗</td>
                <td className="p-4 text-center text-gray-300">5 títulos</td>
                <td className="p-4 text-center text-green-500">✓ Ilimitado</td>
                <td className="p-4 text-center text-green-500">✓ Ilimitado</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pb-10 sm:pb-16 md:pb-20">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">Beneficios de Suscribirse</h2>
          <p className="text-sm sm:text-base text-gray-400">Disfruta de la mejor experiencia de streaming</p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: '🎬',
              title: 'Contenido Ilimitado',
              description: 'Acceso completo a miles de películas, series y documentales',
            },
            {
              icon: '📱',
              title: 'Multi-Dispositivo',
              description: 'Ve en tu TV, computadora, tablet o smartphone',
            },
            {
              icon: '⬇️',
              title: 'Descargas Offline',
              description: 'Descarga tu contenido favorito y ve sin conexión',
            },
            {
              icon: '👨‍👩‍👧‍👦',
              title: 'Perfiles Personalizados',
              description: 'Crea perfiles para cada miembro de la familia',
            },
            {
              icon: '🚫',
              title: 'Sin Publicidad',
              description: 'Disfruta de contenido ininterrumpido',
            },
            {
              icon: '🔄',
              title: 'Cancela Cuando Quieras',
              description: 'Sin compromisos ni permanencias',
            },
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 border border-zinc-800 hover:border-purple-600/50 transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative space-y-3">
                <div className="text-4xl">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pb-10 sm:pb-16 md:pb-20">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">Preguntas Frecuentes</h2>
          <p className="text-sm sm:text-base text-gray-400">Todo lo que necesitas saber sobre nuestros planes</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-zinc-900/50 border border-zinc-800 overflow-hidden backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-4">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-gray-400 flex-shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 text-gray-400 border-t border-zinc-800 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pb-10 sm:pb-16 md:pb-20">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-600 to-blue-600 p-6 sm:p-8 md:p-10 lg:p-12 text-center">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="relative space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">¿Listo para comenzar?</h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Únete a millones de usuarios y disfruta del mejor contenido en streaming
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#plans"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-purple-600 px-8 py-4 text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-2xl"
              >
                Ver Planes
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 px-8 py-4 text-lg font-semibold hover:bg-white/20 transition-all"
              >
                Explorar Contenido
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
