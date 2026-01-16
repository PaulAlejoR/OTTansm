'use client';

import { useState } from 'react';
import {
  CreditCard,
  Users,
  TrendingUp,
  DollarSign,
  Clock,
  RefreshCw,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Crown,
  Zap,
  BarChart3,
  Calendar,
  Pause,
  Play,
  Eye,
} from 'lucide-react';
import {
  useSubscriptionPlans,
  useAdminSubscriptionStats,
  useAdminSubscriptions,
  useAdminTrialsEndingSoon,
  useAdminCancelSubscription,
  useAdminExtendSubscription,
  useAdminCreatePlan,
  useAdminUpdatePlan,
  useAdminDeletePlan,
} from '@/hooks/useSubscription';
import {
  SubscriptionStatus,
  PlanTier,
  BillingCycle,
  ISubscriptionPlan,
  CreateSubscriptionPlanDto,
} from '@/types/subscription.types';
import {
  mapPlanToCard,
  mapAdminStatsToDisplay,
  getStatusColor,
  getStatusBgColor,
  STATUS_LABELS,
  PLAN_TIER_LABELS,
  BILLING_CYCLE_LABELS,
  formatPrice,
  formatDate,
  statusFilterOptions,
  planTierFilterOptions,
} from '@/services/subscription/subscription.mappers';

export default function AdminSubscriptionPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'plans' | 'subscriptions' | 'trials'>('overview');
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState<ISubscriptionPlan | null>(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    status: '' as SubscriptionStatus | '',
    planTier: '' as PlanTier | '',
  });

  // Queries
  const { data: stats, isLoading: statsLoading } = useAdminSubscriptionStats();
  const { data: plans, isLoading: plansLoading, refetch: refetchPlans } = useSubscriptionPlans();
  const { data: subscriptionsData, isLoading: subscriptionsLoading, refetch: refetchSubscriptions } = 
    useAdminSubscriptions({
      page: filters.page,
      limit: filters.limit,
      status: filters.status || undefined,
    });
  const { data: trialsData, isLoading: trialsLoading } = useAdminTrialsEndingSoon(7);

  // Mutations
  const createPlanMutation = useAdminCreatePlan();
  const updatePlanMutation = useAdminUpdatePlan();
  const deletePlanMutation = useAdminDeletePlan();
  const cancelSubscriptionMutation = useAdminCancelSubscription();
  const extendSubscriptionMutation = useAdminExtendSubscription();

  // Mapped data
  const mappedStats = stats ? mapAdminStatsToDisplay(stats) : null;
  const mappedPlans = plans?.map(mapPlanToCard) || [];
  const subscriptions = subscriptionsData?.data || [];
  const trials = trialsData?.data || [];

  // Handlers
  const handleDeletePlan = async (planId: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar este plan?')) {
      await deletePlanMutation.mutateAsync(planId);
      refetchPlans();
    }
  };

  const handleCancelSubscription = async (subscriptionId: string) => {
    if (confirm('¿Estás seguro de que deseas cancelar esta suscripción?')) {
      await cancelSubscriptionMutation.mutateAsync({
        subscriptionId,
        data: { cancelAtPeriodEnd: true },
      });
      refetchSubscriptions();
    }
  };

  const handleExtendSubscription = async (subscriptionId: string) => {
    const days = prompt('¿Cuántos días deseas extender la suscripción?', '30');
    if (days && !isNaN(Number(days))) {
      await extendSubscriptionMutation.mutateAsync({
        subscriptionId,
        data: { days: Number(days), isFree: true },
      });
      refetchSubscriptions();
    }
  };

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando suscripciones...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Suscripciones</h1>
          <p className="text-zinc-400">Gestión de planes, suscripciones y facturación</p>
        </div>
        <button
          onClick={() => {
            setEditingPlan(null);
            setShowPlanModal(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
        >
          <Plus className="h-4 w-4" />
          Nuevo Plan
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-zinc-800">
        {[
          { id: 'overview', label: 'Resumen', icon: BarChart3 },
          { id: 'plans', label: 'Planes', icon: Crown },
          { id: 'subscriptions', label: 'Suscripciones', icon: Users },
          { id: 'trials', label: 'Trials', icon: Clock },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-purple-500 text-purple-500'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && mappedStats && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Suscripciones Activas"
              value={mappedStats.activeSubscriptions}
              icon={Users}
              color="from-green-600 to-emerald-600"
            />
            <StatsCard
              title="MRR"
              value={mappedStats.mrr}
              icon={DollarSign}
              color="from-blue-600 to-cyan-600"
            />
            <StatsCard
              title="Tasa de Conversión"
              value={mappedStats.trialConversionRate}
              icon={TrendingUp}
              color="from-purple-600 to-pink-600"
            />
            <StatsCard
              title="Tasa de Churn"
              value={mappedStats.churnRate}
              icon={AlertCircle}
              color="from-orange-600 to-red-600"
            />
          </div>

          {/* Revenue Stats */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">Por Plan</h3>
              <div className="space-y-3">
                {mappedStats.byPlan.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-zinc-400">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-700">
                        <div
                          className="h-full bg-purple-500"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span className="w-16 text-right text-white">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">Por Ciclo de Facturación</h3>
              <div className="space-y-3">
                {mappedStats.byBillingCycle.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-zinc-400">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-700">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span className="w-16 text-right text-white">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-sm text-zinc-400">Total Suscripciones</p>
              <p className="mt-1 text-xl font-semibold text-white">{mappedStats.totalSubscriptions}</p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-sm text-zinc-400">En Prueba</p>
              <p className="mt-1 text-xl font-semibold text-blue-400">{mappedStats.trialingSubscriptions}</p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-sm text-zinc-400">ARR</p>
              <p className="mt-1 text-xl font-semibold text-green-400">{mappedStats.arr}</p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <p className="text-sm text-zinc-400">ARPU</p>
              <p className="mt-1 text-xl font-semibold text-purple-400">{mappedStats.arpu}</p>
            </div>
          </div>
        </div>
      )}

      {/* Plans Tab */}
      {activeTab === 'plans' && (
        <div className="space-y-6">
          {plansLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : mappedPlans.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mappedPlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  onEdit={() => {
                    const originalPlan = plans?.find(p => p.id === plan.id);
                    if (originalPlan) {
                      setEditingPlan(originalPlan);
                      setShowPlanModal(true);
                    }
                  }}
                  onDelete={() => handleDeletePlan(plan.id)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
              <Crown className="mx-auto h-12 w-12 text-zinc-600" />
              <p className="mt-4 text-zinc-400">No hay planes configurados</p>
              <button
                onClick={() => setShowPlanModal(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
              >
                <Plus className="h-4 w-4" />
                Crear Primer Plan
              </button>
            </div>
          )}
        </div>
      )}

      {/* Subscriptions Tab */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as SubscriptionStatus, page: 1 }))}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white"
            >
              {statusFilterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              value={filters.planTier}
              onChange={(e) => setFilters(prev => ({ ...prev, planTier: e.target.value as PlanTier, page: 1 }))}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white"
            >
              {planTierFilterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <button
              onClick={() => refetchSubscriptions()}
              className="rounded-lg border border-zinc-700 p-2 text-zinc-400 hover:bg-zinc-800"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          {/* Table */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
            {subscriptionsLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
              </div>
            ) : subscriptions.length > 0 ? (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-800 text-left text-sm text-zinc-400">
                    <th className="px-4 py-3">Usuario</th>
                    <th className="px-4 py-3">Plan</th>
                    <th className="px-4 py-3">Estado</th>
                    <th className="px-4 py-3">Ciclo</th>
                    <th className="px-4 py-3">Vence</th>
                    <th className="px-4 py-3">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-white">{sub.user?.username || 'Usuario'}</p>
                          <p className="text-xs text-zinc-500">{sub.user?.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-purple-500/20 px-2 py-1 text-xs text-purple-400">
                          {sub.plan?.name || 'Plan'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`flex items-center gap-1 text-sm ${getStatusColor(sub.status)}`}>
                          <StatusIcon status={sub.status} />
                          {STATUS_LABELS[sub.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-zinc-400">
                        {BILLING_CYCLE_LABELS[sub.billingCycle]}
                      </td>
                      <td className="px-4 py-3 text-sm text-zinc-400">
                        {formatDate(sub.currentPeriodEnd)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleExtendSubscription(sub.id)}
                            className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-green-400"
                            title="Extender"
                          >
                            <Calendar className="h-4 w-4" />
                          </button>
                          {sub.status === SubscriptionStatus.ACTIVE && (
                            <button
                              onClick={() => handleCancelSubscription(sub.id)}
                              className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-red-400"
                              title="Cancelar"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="py-12 text-center text-zinc-500">No hay suscripciones</p>
            )}

            {/* Pagination */}
            {subscriptionsData && subscriptionsData.pagination.pages > 1 && (
              <div className="flex items-center justify-between border-t border-zinc-800 p-4">
                <p className="text-sm text-zinc-400">
                  Página {subscriptionsData.pagination.page} de {subscriptionsData.pagination.pages}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                    disabled={subscriptionsData.pagination.page <= 1}
                    className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-800 disabled:opacity-50"
                  >
                    Anterior
                  </button>
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                    disabled={subscriptionsData.pagination.page >= subscriptionsData.pagination.pages}
                    className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-800 disabled:opacity-50"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Trials Tab */}
      {activeTab === 'trials' && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center justify-between border-b border-zinc-800 p-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Clock className="h-5 w-5" />
              Trials por Vencer (7 días)
            </h3>
          </div>
          {trialsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : trials.length > 0 ? (
            <div className="divide-y divide-zinc-800">
              {trials.map((trial) => (
                <div key={trial.id} className="flex items-center justify-between p-4 hover:bg-zinc-800/30">
                  <div>
                    <p className="font-medium text-white">{trial.user?.username || 'Usuario'}</p>
                    <p className="text-sm text-zinc-400">{trial.user?.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-400">Plan: {trial.plan?.name}</p>
                    <p className={`text-sm ${trial.daysRemaining <= 2 ? 'text-red-400' : 'text-yellow-400'}`}>
                      {trial.daysRemaining} días restantes
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-zinc-500">No hay trials por vencer</p>
          )}
        </div>
      )}

      {/* Plan Modal - Simplified */}
      {showPlanModal && (
        <PlanModal
          plan={editingPlan}
          onClose={() => {
            setShowPlanModal(false);
            setEditingPlan(null);
          }}
          onSave={async (data) => {
            if (editingPlan) {
              await updatePlanMutation.mutateAsync({ planId: editingPlan.id, data });
            } else {
              await createPlanMutation.mutateAsync(data as CreateSubscriptionPlanDto);
            }
            refetchPlans();
            setShowPlanModal(false);
            setEditingPlan(null);
          }}
        />
      )}
    </div>
  );
}

// Stats Card Component
function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">{title}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className={`rounded-lg bg-gradient-to-br ${color} p-3`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

// Plan Card Component
function PlanCard({
  plan,
  onEdit,
  onDelete,
}: {
  plan: ReturnType<typeof mapPlanToCard>;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className={`rounded-xl border ${plan.isFeatured ? 'border-purple-500' : 'border-zinc-800'} bg-zinc-900/50 p-6`}>
      {plan.isFeatured && (
        <div className="mb-4 -mt-6 -mx-6 rounded-t-xl bg-purple-600 py-2 text-center text-sm font-medium text-white">
          ⭐ Destacado
        </div>
      )}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
          <span className="text-sm text-zinc-400">{plan.tierLabel}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={onEdit} className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-white">
            <Edit2 className="h-4 w-4" />
          </button>
          <button onClick={onDelete} className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-red-400">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-3xl font-bold text-white">{plan.priceMonthly}</p>
        <p className="text-sm text-zinc-400">/mes</p>
        {plan.annualSavingsPercent > 0 && (
          <p className="mt-1 text-sm text-green-400">Ahorra {plan.annualSavingsPercent}% anual</p>
        )}
      </div>
      <ul className="space-y-2">
        {plan.features.slice(0, 5).map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-zinc-400">
            <CheckCircle className="h-4 w-4 text-green-500" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-4 border-t border-zinc-800">
        <div className="flex justify-between text-xs text-zinc-500">
          <span>{plan.adFree ? 'Sin ads' : 'Con ads'}</span>
          <span>{plan.maxVideoQuality}</span>
          <span>{plan.simultaneousStreams} streams</span>
        </div>
      </div>
    </div>
  );
}

// Status Icon Component
function StatusIcon({ status }: { status: SubscriptionStatus }) {
  switch (status) {
    case SubscriptionStatus.ACTIVE:
      return <CheckCircle className="h-4 w-4" />;
    case SubscriptionStatus.TRIALING:
      return <Clock className="h-4 w-4" />;
    case SubscriptionStatus.PAUSED:
      return <Pause className="h-4 w-4" />;
    case SubscriptionStatus.CANCELED:
    case SubscriptionStatus.EXPIRED:
      return <XCircle className="h-4 w-4" />;
    default:
      return <AlertCircle className="h-4 w-4" />;
  }
}

// Plan Modal Component (Simplified)
function PlanModal({
  plan,
  onClose,
  onSave,
}: {
  plan: ISubscriptionPlan | null;
  onClose: () => void;
  onSave: (data: Partial<ISubscriptionPlan>) => Promise<void>;
}) {
  const [formData, setFormData] = useState({
    name: plan?.name || '',
    slug: plan?.slug || '',
    description: plan?.description || '',
    tier: plan?.tier || PlanTier.BASIC,
    priceMonthly: plan?.priceMonthly || 0,
    priceYearly: plan?.priceYearly || 0,
    currency: plan?.currency || 'USD',
    features: plan?.features?.join('\n') || '',
    maxVideoQuality: plan?.maxVideoQuality || '1080p',
    simultaneousStreams: plan?.simultaneousStreams || 1,
    adFree: plan?.adFree || false,
    offlineViewing: plan?.offlineViewing || false,
    isActive: plan?.isActive ?? true,
    isFeatured: plan?.isFeatured || false,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...formData,
        features: formData.features.split('\n').filter(f => f.trim()),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="mb-4 text-xl font-semibold text-white">
          {plan ? 'Editar Plan' : 'Nuevo Plan'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Nombre</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Slug</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
                required
                disabled={!!plan}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Tier</label>
            <select
              value={formData.tier}
              onChange={(e) => setFormData(prev => ({ ...prev, tier: e.target.value as PlanTier }))}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
            >
              {Object.entries(PLAN_TIER_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Precio Mensual</label>
              <input
                type="number"
                value={formData.priceMonthly}
                onChange={(e) => setFormData(prev => ({ ...prev, priceMonthly: Number(e.target.value) }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
                step="0.01"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Precio Anual</label>
              <input
                type="number"
                value={formData.priceYearly}
                onChange={(e) => setFormData(prev => ({ ...prev, priceYearly: Number(e.target.value) }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
                step="0.01"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-zinc-400 mb-1">Características (una por línea)</label>
            <textarea
              value={formData.features}
              onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white h-24"
              placeholder="Sin publicidad&#10;Calidad 4K&#10;Descargas offline"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Calidad Máxima</label>
              <select
                value={formData.maxVideoQuality}
                onChange={(e) => setFormData(prev => ({ ...prev, maxVideoQuality: e.target.value }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
              >
                <option value="480p">480p</option>
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="4K">4K</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-zinc-400 mb-1">Streams Simultáneos</label>
              <input
                type="number"
                value={formData.simultaneousStreams}
                onChange={(e) => setFormData(prev => ({ ...prev, simultaneousStreams: Number(e.target.value) }))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
                min="1"
                max="10"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input
                type="checkbox"
                checked={formData.adFree}
                onChange={(e) => setFormData(prev => ({ ...prev, adFree: e.target.checked }))}
                className="rounded border-zinc-700 bg-zinc-800"
              />
              Sin publicidad
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input
                type="checkbox"
                checked={formData.offlineViewing}
                onChange={(e) => setFormData(prev => ({ ...prev, offlineViewing: e.target.checked }))}
                className="rounded border-zinc-700 bg-zinc-800"
              />
              Descargas offline
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                className="rounded border-zinc-700 bg-zinc-800"
              />
              Activo
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-400">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => setFormData(prev => ({ ...prev, isFeatured: e.target.checked }))}
                className="rounded border-zinc-700 bg-zinc-800"
              />
              Destacado
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-700 px-4 py-2 text-zinc-400 hover:bg-zinc-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {plan ? 'Guardar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
