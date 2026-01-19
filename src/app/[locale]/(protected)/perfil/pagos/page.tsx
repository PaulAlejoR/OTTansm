'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  Plus,
  Trash2,
  Star,
  CheckCircle,
  AlertCircle,
  Loader2,
  Receipt,
  Undo2,
  ChevronRight,
  Shield,
  Clock,
  DollarSign,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  useMyPayments,
  useMyPaymentMethods,
  useMyTransactions,
  useMyRefunds,
  useMyPaymentSummary,
  useAddCard,
  useDeletePaymentMethod,
  useSetDefaultPaymentMethod,
  useCreateRefund,
} from '@/hooks/usePayment';
import {
  PaymentStatus,
  PaymentType,
  PaymentMethodType,
  RefundStatus,
  RefundReason,
  CardBrand,
  Currency,
  type PaymentMethod,
} from '@/types/payment.types';

// Helpers
const formatCurrency = (amount: number, currency: Currency = Currency.USD) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const formatShortDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric',
  });
};

// Labels
const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDING]: 'Pendiente',
  [PaymentStatus.PROCESSING]: 'Procesando',
  [PaymentStatus.COMPLETED]: 'Completado',
  [PaymentStatus.FAILED]: 'Fallido',
  [PaymentStatus.CANCELLED]: 'Cancelado',
  [PaymentStatus.REFUNDED]: 'Reembolsado',
  [PaymentStatus.REQUIRES_ACTION]: 'Requiere Acción',
  [PaymentStatus.REQUIRES_CAPTURE]: 'Requiere Captura',
};

const PAYMENT_TYPE_LABELS: Record<PaymentType, string> = {
  [PaymentType.SUBSCRIPTION]: 'Suscripción',
  [PaymentType.PURCHASE]: 'Compra',
  [PaymentType.RENTAL]: 'Alquiler',
  [PaymentType.TIP]: 'Propina',
  [PaymentType.DONATION]: 'Donación',
  [PaymentType.REFUND]: 'Reembolso',
};

const CARD_BRAND_ICONS: Record<CardBrand, string> = {
  [CardBrand.VISA]: '💳',
  [CardBrand.MASTERCARD]: '💳',
  [CardBrand.AMEX]: '💳',
  [CardBrand.DISCOVER]: '💳',
  [CardBrand.DINERS]: '💳',
  [CardBrand.JCB]: '💳',
  [CardBrand.UNIONPAY]: '💳',
  [CardBrand.UNKNOWN]: '💳',
};

const getStatusColor = (status: PaymentStatus): string => {
  const colors: Record<PaymentStatus, string> = {
    [PaymentStatus.PENDING]: 'text-yellow-400',
    [PaymentStatus.PROCESSING]: 'text-blue-400',
    [PaymentStatus.COMPLETED]: 'text-green-400',
    [PaymentStatus.FAILED]: 'text-red-400',
    [PaymentStatus.CANCELLED]: 'text-gray-400',
    [PaymentStatus.REFUNDED]: 'text-orange-400',
    [PaymentStatus.REQUIRES_ACTION]: 'text-amber-400',
    [PaymentStatus.REQUIRES_CAPTURE]: 'text-purple-400',
  };
  return colors[status] || 'text-gray-400';
};

const getStatusBgColor = (status: PaymentStatus): string => {
  const colors: Record<PaymentStatus, string> = {
    [PaymentStatus.PENDING]: 'bg-yellow-400/10',
    [PaymentStatus.PROCESSING]: 'bg-blue-400/10',
    [PaymentStatus.COMPLETED]: 'bg-green-400/10',
    [PaymentStatus.FAILED]: 'bg-red-400/10',
    [PaymentStatus.CANCELLED]: 'bg-gray-400/10',
    [PaymentStatus.REFUNDED]: 'bg-orange-400/10',
    [PaymentStatus.REQUIRES_ACTION]: 'bg-amber-400/10',
    [PaymentStatus.REQUIRES_CAPTURE]: 'bg-purple-400/10',
  };
  return colors[status] || 'bg-gray-400/10';
};

export default function UserPaymentsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'methods' | 'history' | 'refunds'>('overview');
  const [showAddCard, setShowAddCard] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedPaymentForRefund, setSelectedPaymentForRefund] = useState<string | null>(null);
  const [cardForm, setCardForm] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardholderName: '',
    billingAddress: {
      line1: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'ES',
    },
  });
  const [refundForm, setRefundForm] = useState({
    reason: RefundReason.REQUESTED_BY_CUSTOMER,
    notes: '',
  });

  // Queries
  const { data: summary, isLoading: summaryLoading } = useMyPaymentSummary();
  const { data: paymentsData, isLoading: paymentsLoading } = useMyPayments({ limit: 10 });
  const { data: methodsData, isLoading: methodsLoading, refetch: refetchMethods } = useMyPaymentMethods();
  const { data: refundsData, isLoading: refundsLoading, refetch: refetchRefunds } = useMyRefunds({ limit: 10 });

  // Mutations
  const addCardMutation = useAddCard();
  const deleteMethodMutation = useDeletePaymentMethod();
  const setDefaultMutation = useSetDefaultPaymentMethod();
  const createRefundMutation = useCreateRefund();

  // Data
  const payments = paymentsData?.data || [];
  const methods = methodsData?.data || [];
  const refunds = refundsData?.data || [];

  // Handlers
  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Nota: En producción, usarías Stripe Elements para obtener el token
      // Este es un ejemplo simplificado
      await addCardMutation.mutateAsync({
        userId: 'current-user', // Se obtiene del contexto de autenticación
        stripeToken: 'tok_placeholder', // Token de Stripe Elements
        holderName: cardForm.cardholderName,
        isDefault: methods.length === 0,
      });
      setShowAddCard(false);
      setCardForm({
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: '',
        cardholderName: '',
        billingAddress: { line1: '', city: '', state: '', postalCode: '', country: 'ES' },
      });
      refetchMethods();
    } catch (error) {
      console.error('Error adding card:', error);
    }
  };

  const handleDeleteMethod = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar este método de pago?')) {
      await deleteMethodMutation.mutateAsync(id);
      refetchMethods();
    }
  };

  const handleSetDefault = async (id: string) => {
    await setDefaultMutation.mutateAsync(id);
    refetchMethods();
  };

  const handleRequestRefund = async () => {
    if (!selectedPaymentForRefund) return;
    try {
      await createRefundMutation.mutateAsync({
        paymentId: selectedPaymentForRefund,
        userId: 'current-user', // Se obtiene del contexto de autenticación
        reason: refundForm.reason,
        notes: refundForm.notes,
      });
      setShowRefundModal(false);
      setSelectedPaymentForRefund(null);
      setRefundForm({ reason: RefundReason.REQUESTED_BY_CUSTOMER, notes: '' });
      refetchRefunds();
    } catch (error) {
      console.error('Error requesting refund:', error);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Resumen', icon: DollarSign },
    { id: 'methods', label: 'Métodos de Pago', icon: CreditCard },
    { id: 'history', label: 'Historial', icon: Receipt },
    { id: 'refunds', label: 'Reembolsos', icon: Undo2 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">Pagos y Facturación</h1>
          <p className="text-gray-400 mt-1">Gestiona tus métodos de pago e historial de transacciones</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/10 rounded-xl p-6 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <DollarSign className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-sm text-gray-400">Total Gastado</span>
                </div>
                <p className="text-2xl font-bold">
                  {summaryLoading ? '...' : formatCurrency(summary?.totalSpent || 0)}
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/10 rounded-xl p-6 border border-blue-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Receipt className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-sm text-gray-400">Transacciones</span>
                </div>
                <p className="text-2xl font-bold">
                  {summaryLoading ? '...' : summary?.totalPayments || 0}
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 rounded-xl p-6 border border-green-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-500/20 rounded-lg">
                    <CreditCard className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-sm text-gray-400">Métodos de Pago</span>
                </div>
                <p className="text-2xl font-bold">
                  {methodsLoading ? '...' : methods.length}
                </p>
              </div>
            </div>

            {/* Default Payment Method */}
            {methods.find(m => m.isDefault) && (
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold mb-4">Método de Pago Predeterminado</h3>
                {(() => {
                  const defaultMethod = methods.find(m => m.isDefault);
                  if (!defaultMethod) return null;
                  return (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-500/20 rounded-xl">
                          <CreditCard className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {defaultMethod.brand || 'Tarjeta'} •••• {defaultMethod.lastFour}
                          </p>
                          <p className="text-sm text-gray-400">
                            Expira {defaultMethod.expMonth}/{defaultMethod.expYear}
                          </p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-green-400 text-sm">
                        <CheckCircle className="w-4 h-4" />
                        Predeterminado
                      </span>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Recent Payments */}
            <div className="bg-white/5 rounded-xl border border-white/10">
              <div className="p-4 border-b border-white/10 flex justify-between items-center">
                <h3 className="font-semibold">Pagos Recientes</h3>
                <button 
                  onClick={() => setActiveTab('history')}
                  className="text-purple-400 text-sm hover:text-purple-300 flex items-center gap-1"
                >
                  Ver todos <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="divide-y divide-white/5">
                {paymentsLoading ? (
                  <div className="p-8 flex justify-center">
                    <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                  </div>
                ) : payments.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    No tienes pagos recientes
                  </div>
                ) : (
                  payments.slice(0, 5).map((payment) => (
                    <div key={payment.id} className="p-4 flex items-center justify-between hover:bg-white/5">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getStatusBgColor(payment.status)}`}>
                          <Receipt className={`w-4 h-4 ${getStatusColor(payment.status)}`} />
                        </div>
                        <div>
                          <p className="font-medium">{PAYMENT_TYPE_LABELS[payment.paymentType]}</p>
                          <p className="text-sm text-gray-500">{formatShortDate(payment.createdAt)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(payment.amount, payment.currency)}</p>
                        <span className={`text-xs ${getStatusColor(payment.status)}`}>
                          {PAYMENT_STATUS_LABELS[payment.status]}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods Tab */}
        {activeTab === 'methods' && (
          <div className="space-y-6">
            {/* Add Card Button */}
            <button
              onClick={() => setShowAddCard(true)}
              className="w-full flex items-center justify-center gap-2 p-4 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
            >
              <Plus className="w-5 h-5" />
              Agregar Tarjeta
            </button>

            {/* Payment Methods List */}
            <div className="space-y-4">
              {methodsLoading ? (
                <div className="p-8 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                </div>
              ) : methods.length === 0 ? (
                <div className="bg-white/5 rounded-xl p-8 text-center border border-white/10">
                  <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No tienes métodos de pago</h3>
                  <p className="text-gray-500">Agrega una tarjeta para realizar pagos</p>
                </div>
              ) : (
                methods.map((method) => (
                  <div key={method.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl">
                          <CreditCard className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">
                              {method.brand || 'Tarjeta'} •••• {method.lastFour}
                            </p>
                            {method.isDefault && (
                              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                                Predeterminado
                              </span>
                            )}
                            {method.isVerified && (
                              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Shield className="w-3 h-3" /> Verificado
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">
                            Expira {method.expMonth}/{method.expYear}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!method.isDefault && (
                          <button
                            onClick={() => handleSetDefault(method.id)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title="Establecer como predeterminado"
                          >
                            <Star className="w-4 h-4 text-gray-400" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMethod(method.id)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Security Note */}
            <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-400">Seguridad de Pago</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Tus datos de pago están protegidos con encriptación de nivel bancario. 
                    Nunca almacenamos tu número de tarjeta completo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              {paymentsLoading ? (
                <div className="p-8 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                </div>
              ) : payments.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No tienes historial de pagos
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {payments.map((payment) => (
                    <div key={payment.id} className="p-4 hover:bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getStatusBgColor(payment.status)}`}>
                            <Receipt className={`w-4 h-4 ${getStatusColor(payment.status)}`} />
                          </div>
                          <div>
                            <p className="font-medium">{PAYMENT_TYPE_LABELS[payment.paymentType]}</p>
                            <p className="text-xs text-gray-500">ID: {payment.id.slice(0, 12)}...</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{formatCurrency(payment.amount, payment.currency)}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusBgColor(payment.status)} ${getStatusColor(payment.status)}`}>
                            {PAYMENT_STATUS_LABELS[payment.status]}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{formatDate(payment.createdAt)}</span>
                        {payment.status === PaymentStatus.COMPLETED && (
                          <button
                            onClick={() => {
                              setSelectedPaymentForRefund(payment.id);
                              setShowRefundModal(true);
                            }}
                            className="text-orange-400 hover:text-orange-300 flex items-center gap-1"
                          >
                            <Undo2 className="w-3 h-3" />
                            Solicitar reembolso
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Refunds Tab */}
        {activeTab === 'refunds' && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              {refundsLoading ? (
                <div className="p-8 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                </div>
              ) : refunds.length === 0 ? (
                <div className="p-8 text-center">
                  <Undo2 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Sin reembolsos</h3>
                  <p className="text-gray-500">No has solicitado ningún reembolso</p>
                </div>
              ) : (
                <div className="divide-y divide-white/5">
                  {refunds.map((refund) => (
                    <div key={refund.id} className="p-4 hover:bg-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            refund.status === RefundStatus.SUCCEEDED ? 'bg-green-400/10' :
                            refund.status === RefundStatus.CANCELED || refund.status === RefundStatus.FAILED ? 'bg-red-400/10' :
                            'bg-yellow-400/10'
                          }`}>
                            <Undo2 className={`w-4 h-4 ${
                              refund.status === RefundStatus.SUCCEEDED ? 'text-green-400' :
                              refund.status === RefundStatus.CANCELED || refund.status === RefundStatus.FAILED ? 'text-red-400' :
                              'text-yellow-400'
                            }`} />
                          </div>
                          <div>
                            <p className="font-medium">{formatCurrency(refund.amount)}</p>
                            <p className="text-xs text-gray-500">{refund.reason}</p>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          refund.status === RefundStatus.SUCCEEDED ? 'bg-green-400/10 text-green-400' :
                          refund.status === RefundStatus.CANCELED || refund.status === RefundStatus.FAILED ? 'bg-red-400/10 text-red-400' :
                          'bg-yellow-400/10 text-yellow-400'
                        }`}>
                          {refund.status === RefundStatus.SUCCEEDED ? 'Completado' :
                           refund.status === RefundStatus.CANCELED ? 'Cancelado' :
                           refund.status === RefundStatus.FAILED ? 'Fallido' :
                           refund.status === RefundStatus.PROCESSING ? 'Procesando' :
                           'Pendiente'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">{formatDate(refund.createdAt)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add Card Modal */}
        {showAddCard && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a1a] rounded-2xl p-6 w-full max-w-md border border-white/10">
              <h2 className="text-xl font-bold mb-6">Agregar Tarjeta</h2>
              <form onSubmit={handleAddCard} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Nombre del Titular
                  </label>
                  <input
                    type="text"
                    value={cardForm.cardholderName}
                    onChange={(e) => setCardForm({ ...cardForm, cardholderName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="Juan Pérez"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Número de Tarjeta
                  </label>
                  <input
                    type="text"
                    value={cardForm.cardNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                      const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
                      setCardForm({ ...cardForm, cardNumber: formatted });
                    }}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Mes</label>
                    <input
                      type="text"
                      value={cardForm.expiryMonth}
                      onChange={(e) => setCardForm({ ...cardForm, expiryMonth: e.target.value.replace(/\D/g, '').slice(0, 2) })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                      placeholder="MM"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Año</label>
                    <input
                      type="text"
                      value={cardForm.expiryYear}
                      onChange={(e) => setCardForm({ ...cardForm, expiryYear: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                      placeholder="AAAA"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">CVV</label>
                    <input
                      type="password"
                      value={cardForm.cvv}
                      onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                      placeholder="***"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddCard(false)}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={addCardMutation.isPending}
                    className="flex-1 px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {addCardMutation.isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                    ) : (
                      'Agregar'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Refund Request Modal */}
        {showRefundModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a1a] rounded-2xl p-6 w-full max-w-md border border-white/10">
              <h2 className="text-xl font-bold mb-6">Solicitar Reembolso</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Motivo del reembolso
                  </label>
                  <select
                    value={refundForm.reason}
                    onChange={(e) => setRefundForm({ ...refundForm, reason: e.target.value as RefundReason })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                  >
                    <option value={RefundReason.REQUESTED_BY_CUSTOMER}>Solicitud del cliente</option>
                    <option value={RefundReason.DUPLICATE}>Cargo duplicado</option>
                    <option value={RefundReason.FRAUDULENT}>Cargo no autorizado</option>
                    <option value={RefundReason.SERVICE_NOT_PROVIDED}>Servicio no recibido</option>
                    <option value={RefundReason.OTHER}>Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Descripción (opcional)
                  </label>
                  <textarea
                    value={refundForm.notes}
                    onChange={(e) => setRefundForm({ ...refundForm, notes: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe el motivo de tu solicitud..."
                  />
                </div>
                <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <div className="text-sm text-gray-400">
                      <p>El reembolso será revisado por nuestro equipo. Te notificaremos cuando sea procesado.</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setShowRefundModal(false);
                      setSelectedPaymentForRefund(null);
                    }}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleRequestRefund}
                    disabled={createRefundMutation.isPending}
                    className="flex-1 px-4 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {createRefundMutation.isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                    ) : (
                      'Solicitar Reembolso'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
