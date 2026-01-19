'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  CreditCard,
  Plus,
  Trash2,
  Star,
  CheckCircle,
  AlertCircle,
  Loader2,
  Download,
  ChevronRight,
  Clock,
  DollarSign,
  Calendar,
  Shield,
  RefreshCw,
  Eye,
  Filter,
  Search,
} from 'lucide-react';
import {
  useMyInvoices,
  useMyBillingPayments,
  useMyBillingPaymentMethods,
  useBillingSummary,
  useAddBillingPaymentMethod,
  useDeleteBillingPaymentMethod,
  useSetDefaultBillingPaymentMethod,
  useRequestBillingRefund,
} from '@/hooks/useBilling';
import {
  InvoiceStatus,
  InvoiceType,
  BillingPaymentStatus,
  BillingPaymentMethodType,
  BillingPaymentMethodEnum,
  BillingCurrency,
  BillingRefundStatus,
  type Invoice,
  type BillingPaymentMethod,
} from '@/types/billing.types';

// =============================================================================
// Helpers
// =============================================================================

const formatCurrency = (amount: number, currency: string = BillingCurrency.USD) => {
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
    year: 'numeric',
  });
};

// =============================================================================
// Labels y Colores
// =============================================================================

const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  [InvoiceStatus.DRAFT]: 'Borrador',
  [InvoiceStatus.PENDING]: 'Pendiente',
  [InvoiceStatus.PAID]: 'Pagada',
  [InvoiceStatus.PARTIAL]: 'Pago Parcial',
  [InvoiceStatus.OVERDUE]: 'Vencida',
  [InvoiceStatus.CANCELLED]: 'Cancelada',
  [InvoiceStatus.REFUNDED]: 'Reembolsada',
};

const INVOICE_TYPE_LABELS: Record<InvoiceType, string> = {
  [InvoiceType.SUBSCRIPTION]: 'Suscripción',
  [InvoiceType.PPV]: 'Pago por Visión',
  [InvoiceType.ONE_TIME]: 'Pago Único',
  [InvoiceType.RECURRING]: 'Recurrente',
  [InvoiceType.REFUND]: 'Reembolso',
};

const PAYMENT_STATUS_LABELS: Record<BillingPaymentStatus, string> = {
  [BillingPaymentStatus.PENDING]: 'Pendiente',
  [BillingPaymentStatus.PROCESSING]: 'Procesando',
  [BillingPaymentStatus.COMPLETED]: 'Completado',
  [BillingPaymentStatus.FAILED]: 'Fallido',
  [BillingPaymentStatus.CANCELLED]: 'Cancelado',
  [BillingPaymentStatus.REFUNDED]: 'Reembolsado',
};

const PAYMENT_METHOD_TYPE_LABELS: Record<BillingPaymentMethodType, string> = {
  [BillingPaymentMethodType.CARD]: 'Tarjeta',
  [BillingPaymentMethodType.PAYPAL]: 'PayPal',
  [BillingPaymentMethodType.BANK_ACCOUNT]: 'Cuenta Bancaria',
};

const getInvoiceStatusColor = (status: InvoiceStatus): string => {
  const colors: Record<InvoiceStatus, string> = {
    [InvoiceStatus.DRAFT]: 'text-gray-400',
    [InvoiceStatus.PENDING]: 'text-yellow-400',
    [InvoiceStatus.PAID]: 'text-green-400',
    [InvoiceStatus.PARTIAL]: 'text-blue-400',
    [InvoiceStatus.OVERDUE]: 'text-red-400',
    [InvoiceStatus.CANCELLED]: 'text-gray-400',
    [InvoiceStatus.REFUNDED]: 'text-orange-400',
  };
  return colors[status] || 'text-gray-400';
};

const getInvoiceStatusBgColor = (status: InvoiceStatus): string => {
  const colors: Record<InvoiceStatus, string> = {
    [InvoiceStatus.DRAFT]: 'bg-gray-400/10',
    [InvoiceStatus.PENDING]: 'bg-yellow-400/10',
    [InvoiceStatus.PAID]: 'bg-green-400/10',
    [InvoiceStatus.PARTIAL]: 'bg-blue-400/10',
    [InvoiceStatus.OVERDUE]: 'bg-red-400/10',
    [InvoiceStatus.CANCELLED]: 'bg-gray-400/10',
    [InvoiceStatus.REFUNDED]: 'bg-orange-400/10',
  };
  return colors[status] || 'bg-gray-400/10';
};

const getPaymentStatusColor = (status: BillingPaymentStatus): string => {
  const colors: Record<BillingPaymentStatus, string> = {
    [BillingPaymentStatus.PENDING]: 'text-yellow-400',
    [BillingPaymentStatus.PROCESSING]: 'text-blue-400',
    [BillingPaymentStatus.COMPLETED]: 'text-green-400',
    [BillingPaymentStatus.FAILED]: 'text-red-400',
    [BillingPaymentStatus.CANCELLED]: 'text-gray-400',
    [BillingPaymentStatus.REFUNDED]: 'text-orange-400',
  };
  return colors[status] || 'text-gray-400';
};

// =============================================================================
// Componente Principal
// =============================================================================

export default function UserBillingPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'methods'>('overview');
  const [showAddMethod, setShowAddMethod] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [methodForm, setMethodForm] = useState({
    type: BillingPaymentMethodType.CARD,
    brand: '',
    lastFour: '',
    expMonth: '',
    expYear: '',
    holderName: '',
    isDefault: false,
  });

  // Queries
  const { data: summary, isLoading: summaryLoading } = useBillingSummary();
  const { data: invoicesData, isLoading: invoicesLoading } = useMyInvoices({ limit: 10 });
  const { data: methodsData, isLoading: methodsLoading, refetch: refetchMethods } = useMyBillingPaymentMethods();
  const { data: paymentsData, isLoading: paymentsLoading } = useMyBillingPayments({ limit: 5 });

  // Mutations
  const addMethodMutation = useAddBillingPaymentMethod();
  const deleteMethodMutation = useDeleteBillingPaymentMethod();
  const setDefaultMutation = useSetDefaultBillingPaymentMethod();

  // Data
  const invoices = invoicesData?.data || [];
  const methods = methodsData?.data || [];
  const payments = paymentsData?.data || [];

  // Handlers
  const handleAddMethod = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMethodMutation.mutateAsync({
        type: methodForm.type,
        brand: methodForm.brand,
        lastFour: methodForm.lastFour,
        expMonth: parseInt(methodForm.expMonth),
        expYear: parseInt(methodForm.expYear),
        holderName: methodForm.holderName,
        isDefault: methods.length === 0 || methodForm.isDefault,
      });
      setShowAddMethod(false);
      setMethodForm({
        type: BillingPaymentMethodType.CARD,
        brand: '',
        lastFour: '',
        expMonth: '',
        expYear: '',
        holderName: '',
        isDefault: false,
      });
      refetchMethods();
    } catch (error) {
      console.error('Error adding payment method:', error);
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

  // Loading state
  if (summaryLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Facturación</h1>
              <p className="mt-1 text-gray-400">Gestiona tus facturas y métodos de pago</p>
            </div>
            <Link
              href="/perfil"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              Volver al Perfil
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-400" />
              </div>
              <span className="text-gray-400 text-sm">Total Gastado</span>
            </div>
            <p className="text-2xl font-bold">
              {formatCurrency(summary?.totalSpent || 0)}
            </p>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="text-gray-400 text-sm">Próximo Pago</span>
            </div>
            <p className="text-2xl font-bold">
              {formatCurrency(summary?.nextDueAmount || 0)}
            </p>
            {summary?.nextDueDate && (
              <p className="text-xs text-gray-400 mt-1">
                Vence: {formatShortDate(summary.nextDueDate)}
              </p>
            )}
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-gray-400 text-sm">Facturas</span>
            </div>
            <p className="text-2xl font-bold">{summary?.totalInvoices || 0}</p>
            {(summary?.pendingInvoices || 0) > 0 && (
              <p className="text-xs text-yellow-400 mt-1">
                {summary?.pendingInvoices} pendientes
              </p>
            )}
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-gray-400 text-sm">Facturas Vencidas</span>
            </div>
            <p className="text-2xl font-bold">{summary?.overdueInvoices || 0}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-800">
          {[
            { id: 'overview', label: 'Resumen', icon: Eye },
            { id: 'invoices', label: 'Facturas', icon: FileText },
            { id: 'methods', label: 'Métodos de Pago', icon: CreditCard },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Recent Invoices */}
            <div className="bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold">Facturas Recientes</h3>
                <button
                  onClick={() => setActiveTab('invoices')}
                  className="text-purple-400 text-sm hover:text-purple-300"
                >
                  Ver todas
                </button>
              </div>
              <div className="divide-y divide-gray-700/50">
                {invoicesLoading ? (
                  <div className="p-8 text-center">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                  </div>
                ) : invoices.length === 0 ? (
                  <div className="p-8 text-center text-gray-400">
                    No hay facturas
                  </div>
                ) : (
                  invoices.slice(0, 5).map((invoice) => (
                    <div
                      key={invoice.id}
                      className="p-4 flex items-center justify-between hover:bg-gray-800/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedInvoice(invoice)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-gray-700 rounded-lg">
                          <FileText className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium">{invoice.invoiceNumber}</p>
                          <p className="text-sm text-gray-400">
                            {INVOICE_TYPE_LABELS[invoice.type]} • {formatShortDate(invoice.issueDate)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold">
                          {formatCurrency(invoice.total, invoice.currency)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${getInvoiceStatusBgColor(
                            invoice.status
                          )} ${getInvoiceStatusColor(invoice.status)}`}
                        >
                          {INVOICE_STATUS_LABELS[invoice.status]}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Payment Methods Summary */}
            <div className="bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold">Métodos de Pago</h3>
                <button
                  onClick={() => setActiveTab('methods')}
                  className="text-purple-400 text-sm hover:text-purple-300"
                >
                  Gestionar
                </button>
              </div>
              <div className="p-4">
                {methodsLoading ? (
                  <div className="text-center py-4">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                  </div>
                ) : methods.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-gray-400 mb-3">No tienes métodos de pago guardados</p>
                    <button
                      onClick={() => {
                        setActiveTab('methods');
                        setShowAddMethod(true);
                      }}
                      className="text-purple-400 hover:text-purple-300"
                    >
                      Agregar método de pago
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {methods.slice(0, 2).map((method) => (
                      <div
                        key={method.id}
                        className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg"
                      >
                        <CreditCard className="w-8 h-8 text-gray-400" />
                        <div className="flex-1">
                          <p className="font-medium">
                            {method.brand || 'Tarjeta'} •••• {method.lastFour}
                          </p>
                          <p className="text-sm text-gray-400">
                            Expira {method.expMonth}/{method.expYear}
                          </p>
                        </div>
                        {method.isDefault && (
                          <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                            Predeterminado
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold">Todas las Facturas</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar factura..."
                    className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Número</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Tipo</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Vencimiento</th>
                    <th className="text-right p-4 text-sm font-medium text-gray-400">Total</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Estado</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {invoicesLoading ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                      </td>
                    </tr>
                  ) : invoices.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-400">
                        No hay facturas
                      </td>
                    </tr>
                  ) : (
                    invoices.map((invoice) => (
                      <tr key={invoice.id} className="hover:bg-gray-800/30">
                        <td className="p-4">
                          <span className="font-medium">{invoice.invoiceNumber}</span>
                        </td>
                        <td className="p-4 text-gray-400">
                          {INVOICE_TYPE_LABELS[invoice.type]}
                        </td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(invoice.issueDate)}
                        </td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(invoice.dueDate)}
                        </td>
                        <td className="p-4 text-right font-medium">
                          {formatCurrency(invoice.total, invoice.currency)}
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${getInvoiceStatusBgColor(
                              invoice.status
                            )} ${getInvoiceStatusColor(invoice.status)}`}
                          >
                            {INVOICE_STATUS_LABELS[invoice.status]}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setSelectedInvoice(invoice)}
                            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                            title="Ver detalle"
                          >
                            <Eye className="w-4 h-4 text-gray-400" />
                          </button>
                          <button
                            className="p-2 hover:bg-gray-700 rounded-lg transition-colors ml-1"
                            title="Descargar"
                          >
                            <Download className="w-4 h-4 text-gray-400" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'methods' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Métodos de Pago Guardados</h3>
              <button
                onClick={() => setShowAddMethod(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Agregar Método
              </button>
            </div>

            {methodsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
              </div>
            ) : methods.length === 0 ? (
              <div className="bg-gray-800/30 rounded-xl border border-gray-700 p-12 text-center">
                <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h4 className="text-lg font-medium mb-2">Sin Métodos de Pago</h4>
                <p className="text-gray-400 mb-4">
                  Agrega un método de pago para realizar compras fácilmente
                </p>
                <button
                  onClick={() => setShowAddMethod(true)}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                >
                  Agregar Método de Pago
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {methods.map((method) => (
                  <div
                    key={method.id}
                    className="bg-gray-800/30 rounded-xl border border-gray-700 p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-gray-700 rounded-lg">
                          <CreditCard className="w-6 h-6 text-gray-300" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {method.brand || 'Tarjeta'} •••• {method.lastFour}
                          </p>
                          <p className="text-sm text-gray-400">
                            {PAYMENT_METHOD_TYPE_LABELS[method.type]}
                          </p>
                        </div>
                      </div>
                      {method.isDefault && (
                        <span className="flex items-center gap-1 text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                          <Star className="w-3 h-3" />
                          Predeterminado
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                      <span>Expira: {method.expMonth}/{method.expYear}</span>
                      {method.holderName && <span>• {method.holderName}</span>}
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-gray-700">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefault(method.id)}
                          disabled={setDefaultMutation.isPending}
                          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors disabled:opacity-50"
                        >
                          {setDefaultMutation.isPending ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Star className="w-4 h-4" />
                          )}
                          Predeterminar
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMethod(method.id)}
                        disabled={deleteMethodMutation.isPending || method.isDefault}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {deleteMethodMutation.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal: Detalle de Factura */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Factura {selectedInvoice.invoiceNumber}</h3>
                <p className="text-gray-400 text-sm">
                  Emitida el {formatDate(selectedInvoice.issueDate)}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm ${getInvoiceStatusBgColor(
                  selectedInvoice.status
                )} ${getInvoiceStatusColor(selectedInvoice.status)}`}
              >
                {INVOICE_STATUS_LABELS[selectedInvoice.status]}
              </span>
            </div>

            <div className="p-6 space-y-6">
              {/* Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Tipo</p>
                  <p className="font-medium">{INVOICE_TYPE_LABELS[selectedInvoice.type]}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Vencimiento</p>
                  <p className="font-medium">{formatDate(selectedInvoice.dueDate)}</p>
                </div>
                {selectedInvoice.billingName && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Nombre</p>
                    <p className="font-medium">{selectedInvoice.billingName}</p>
                  </div>
                )}
                {selectedInvoice.billingEmail && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <p className="font-medium">{selectedInvoice.billingEmail}</p>
                  </div>
                )}
              </div>

              {/* Items */}
              <div>
                <h4 className="font-medium mb-3">Detalle</h4>
                <div className="bg-gray-900/50 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-800">
                      <tr>
                        <th className="text-left p-3 text-gray-400">Descripción</th>
                        <th className="text-center p-3 text-gray-400">Cantidad</th>
                        <th className="text-right p-3 text-gray-400">Precio</th>
                        <th className="text-right p-3 text-gray-400">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {selectedInvoice.items?.map((item, index) => (
                        <tr key={index}>
                          <td className="p-3">{item.description}</td>
                          <td className="p-3 text-center">{item.quantity}</td>
                          <td className="p-3 text-right">
                            {formatCurrency(item.unitPrice, selectedInvoice.currency)}
                          </td>
                          <td className="p-3 text-right">
                            {formatCurrency(
                              item.amount || item.quantity * item.unitPrice,
                              selectedInvoice.currency
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-gray-700 pt-4 space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(selectedInvoice.subtotal, selectedInvoice.currency)}</span>
                </div>
                {selectedInvoice.discountAmount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Descuento ({selectedInvoice.discountPercent}%)</span>
                    <span>-{formatCurrency(selectedInvoice.discountAmount, selectedInvoice.currency)}</span>
                  </div>
                )}
                {selectedInvoice.taxAmount > 0 && (
                  <div className="flex justify-between text-gray-400">
                    <span>Impuestos ({selectedInvoice.taxRate}%)</span>
                    <span>{formatCurrency(selectedInvoice.taxAmount, selectedInvoice.currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-700">
                  <span>Total</span>
                  <span>{formatCurrency(selectedInvoice.total, selectedInvoice.currency)}</span>
                </div>
                {selectedInvoice.balanceDue > 0 && (
                  <div className="flex justify-between text-yellow-400">
                    <span>Saldo Pendiente</span>
                    <span>{formatCurrency(selectedInvoice.balanceDue, selectedInvoice.currency)}</span>
                  </div>
                )}
              </div>

              {/* Notes */}
              {selectedInvoice.notes && (
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Notas</p>
                  <p className="text-sm">{selectedInvoice.notes}</p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-700 flex justify-between">
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                Descargar PDF
              </button>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Agregar Método de Pago */}
      {showAddMethod && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-xl font-bold">Agregar Método de Pago</h3>
            </div>

            <form onSubmit={handleAddMethod} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Tipo de Método
                </label>
                <select
                  value={methodForm.type}
                  onChange={(e) =>
                    setMethodForm({ ...methodForm, type: e.target.value as BillingPaymentMethodType })
                  }
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                >
                  {Object.entries(PAYMENT_METHOD_TYPE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Nombre del Titular
                </label>
                <input
                  type="text"
                  value={methodForm.holderName}
                  onChange={(e) => setMethodForm({ ...methodForm, holderName: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                  placeholder="Nombre como aparece en la tarjeta"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Marca
                  </label>
                  <input
                    type="text"
                    value={methodForm.brand}
                    onChange={(e) => setMethodForm({ ...methodForm, brand: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="Visa, Mastercard..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Últimos 4 dígitos
                  </label>
                  <input
                    type="text"
                    value={methodForm.lastFour}
                    onChange={(e) => setMethodForm({ ...methodForm, lastFour: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="1234"
                    maxLength={4}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Mes de Expiración
                  </label>
                  <input
                    type="number"
                    value={methodForm.expMonth}
                    onChange={(e) => setMethodForm({ ...methodForm, expMonth: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="MM"
                    min="1"
                    max="12"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Año de Expiración
                  </label>
                  <input
                    type="number"
                    value={methodForm.expYear}
                    onChange={(e) => setMethodForm({ ...methodForm, expYear: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    placeholder="YYYY"
                    min={new Date().getFullYear()}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={methodForm.isDefault}
                  onChange={(e) => setMethodForm({ ...methodForm, isDefault: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-700 bg-gray-900 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="isDefault" className="text-sm text-gray-400">
                  Establecer como método predeterminado
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddMethod(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={addMethodMutation.isPending}
                  className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {addMethodMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Guardando...
                    </>
                  ) : (
                    'Guardar'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
