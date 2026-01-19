'use client';

import { useState } from 'react';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  RefreshCw,
  Eye,
  XCircle,
  CheckCircle,
  AlertCircle,
  Loader2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Search,
  MoreVertical,
  Receipt,
  Undo2,
  BarChart3,
  Calendar,
  Download,
} from 'lucide-react';
import {
  useAllPayments,
  useAllTransactions,
  useAllRefunds,
  usePaymentStats,
  useCapturePayment,
  useCancelPayment,
  useProcessRefund,
  useBulkCancelPayments,
  useBulkProcessRefunds,
} from '@/hooks/usePayment';
import {
  PaymentStatus,
  PaymentType,
  PaymentMethodType,
  TransactionStatus,
  RefundStatus,
  Currency,
  type Payment,
  type Transaction,
  type Refund,
  type QueryPaymentsDto,
  type QueryTransactionsDto,
  type QueryRefundsDto,
} from '@/types/payment.types';

// Helpers para formatear
const formatCurrency = (amount: number, currency: Currency = Currency.USD) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Labels de estado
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

const REFUND_STATUS_LABELS: Record<RefundStatus, string> = {
  [RefundStatus.PENDING]: 'Pendiente',
  [RefundStatus.PROCESSING]: 'Procesando',
  [RefundStatus.SUCCEEDED]: 'Completado',
  [RefundStatus.FAILED]: 'Fallido',
  [RefundStatus.CANCELED]: 'Cancelado',
};

// Colores de estado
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

const getRefundStatusColor = (status: RefundStatus): string => {
  const colors: Record<RefundStatus, string> = {
    [RefundStatus.PENDING]: 'text-yellow-400',
    [RefundStatus.PROCESSING]: 'text-blue-400',
    [RefundStatus.SUCCEEDED]: 'text-green-400',
    [RefundStatus.FAILED]: 'text-red-400',
    [RefundStatus.CANCELED]: 'text-gray-400',
  };
  return colors[status] || 'text-gray-400';
};

export default function AdminPaymentsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'transactions' | 'refunds'>('overview');
  const [selectedPayments, setSelectedPayments] = useState<string[]>([]);
  const [selectedRefunds, setSelectedRefunds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filtros
  const [paymentFilters, setPaymentFilters] = useState<QueryPaymentsDto>({
    page: 1,
    limit: 20,
  });
  const [transactionFilters, setTransactionFilters] = useState<QueryTransactionsDto>({
    page: 1,
    limit: 20,
  });
  const [refundFilters, setRefundFilters] = useState<QueryRefundsDto>({
    page: 1,
    limit: 20,
  });

  // Fechas para estadísticas
  const today = new Date();
  const startDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
  const endDate = today.toISOString().split('T')[0];

  // Queries
  const { data: paymentsData, isLoading: paymentsLoading, refetch: refetchPayments } = useAllPayments(paymentFilters);
  const { data: transactionsData, isLoading: transactionsLoading } = useAllTransactions(transactionFilters);
  const { data: refundsData, isLoading: refundsLoading, refetch: refetchRefunds } = useAllRefunds(refundFilters);
  const { data: stats, isLoading: statsLoading } = usePaymentStats({ startDate, endDate });

  // Mutations
  const capturePaymentMutation = useCapturePayment();
  const cancelPaymentMutation = useCancelPayment();
  const processRefundMutation = useProcessRefund();
  const bulkCancelMutation = useBulkCancelPayments();
  const bulkRefundMutation = useBulkProcessRefunds();

  // Datos
  const payments = paymentsData?.data || [];
  const transactions = transactionsData?.data || [];
  const refunds = refundsData?.data || [];

  // Handlers
  const handleCapturePayment = async (paymentId: string) => {
    if (confirm('¿Capturar este pago autorizado?')) {
      await capturePaymentMutation.mutateAsync({ paymentId });
      refetchPayments();
    }
  };

  const handleCancelPayment = async (paymentId: string) => {
    const reason = prompt('Motivo de cancelación:');
    if (reason) {
      await cancelPaymentMutation.mutateAsync({ id: paymentId, data: { reason } });
      refetchPayments();
    }
  };

  const handleProcessRefund = async (refundId: string, _approve: boolean) => {
    await processRefundMutation.mutateAsync({ 
      id: refundId, 
      data: { refundId, notifyUser: true } 
    });
    refetchRefunds();
  };

  const handleBulkCancel = async () => {
    if (selectedPayments.length === 0) return;
    const reason = prompt('Motivo de cancelación masiva:');
    if (reason) {
      await bulkCancelMutation.mutateAsync({ paymentIds: selectedPayments, reason });
      setSelectedPayments([]);
      refetchPayments();
    }
  };

  const handleBulkApproveRefunds = async () => {
    if (selectedRefunds.length === 0) return;
    if (confirm(`¿Aprobar ${selectedRefunds.length} reembolsos?`)) {
      await bulkRefundMutation.mutateAsync({ refundIds: selectedRefunds });
      setSelectedRefunds([]);
      refetchRefunds();
    }
  };

  // Tabs
  const tabs = [
    { id: 'overview', label: 'Resumen', icon: BarChart3 },
    { id: 'payments', label: 'Pagos', icon: CreditCard },
    { id: 'transactions', label: 'Transacciones', icon: Receipt },
    { id: 'refunds', label: 'Reembolsos', icon: Undo2 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Gestión de Pagos</h1>
            <p className="text-gray-400 mt-1">Administra pagos, transacciones y reembolsos</p>
          </div>
          <button
            onClick={() => { refetchPayments(); refetchRefunds(); }}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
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
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 rounded-xl p-6 border border-green-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-400 text-sm font-medium">Ingresos del Mes</p>
                    <p className="text-2xl font-bold mt-1">
                      {statsLoading ? '...' : formatCurrency(stats?.summary?.totalRevenue || 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">+12.5%</span>
                  <span className="text-gray-500">vs mes anterior</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/10 rounded-xl p-6 border border-blue-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-400 text-sm font-medium">Total Transacciones</p>
                    <p className="text-2xl font-bold mt-1">
                      {statsLoading ? '...' : stats?.summary?.totalPayments || 0}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Receipt className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <span className="text-blue-400">+8.2%</span>
                  <span className="text-gray-500">vs mes anterior</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/10 rounded-xl p-6 border border-purple-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-400 text-sm font-medium">Tasa de Éxito</p>
                    <p className="text-2xl font-bold mt-1">
                      {statsLoading ? '...' : `${stats?.summary?.totalPayments ? ((stats.summary.successfulPayments / stats.summary.totalPayments) * 100).toFixed(1) : 0}%`}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-500/20 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-purple-400" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  <span className="text-purple-400">+2.1%</span>
                  <span className="text-gray-500">vs mes anterior</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-900/30 to-orange-800/10 rounded-xl p-6 border border-orange-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-400 text-sm font-medium">Reembolsos</p>
                    <p className="text-2xl font-bold mt-1">
                      {statsLoading ? '...' : formatCurrency(stats?.summary?.refundedAmount || 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-orange-500/20 rounded-lg">
                    <Undo2 className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3 text-sm">
                  <TrendingDown className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">-5.3%</span>
                  <span className="text-gray-500">vs mes anterior</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Payments */}
              <div className="bg-white/5 rounded-xl border border-white/10">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-semibold">Pagos Recientes</h3>
                  <button 
                    onClick={() => setActiveTab('payments')}
                    className="text-purple-400 text-sm hover:text-purple-300"
                  >
                    Ver todos →
                  </button>
                </div>
                <div className="p-4 space-y-3">
                  {paymentsLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                    </div>
                  ) : payments.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No hay pagos recientes</p>
                  ) : (
                    payments.slice(0, 5).map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getStatusBgColor(payment.status)}`}>
                            <CreditCard className={`w-4 h-4 ${getStatusColor(payment.status)}`} />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{formatCurrency(payment.amount, payment.currency)}</p>
                            <p className="text-xs text-gray-500">{PAYMENT_TYPE_LABELS[payment.paymentType]}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusBgColor(payment.status)} ${getStatusColor(payment.status)}`}>
                            {PAYMENT_STATUS_LABELS[payment.status]}
                          </span>
                          <p className="text-xs text-gray-500 mt-1">{formatDate(payment.createdAt)}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Pending Refunds */}
              <div className="bg-white/5 rounded-xl border border-white/10">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-semibold">Reembolsos Pendientes</h3>
                  <button 
                    onClick={() => setActiveTab('refunds')}
                    className="text-purple-400 text-sm hover:text-purple-300"
                  >
                    Ver todos →
                  </button>
                </div>
                <div className="p-4 space-y-3">
                  {refundsLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
                    </div>
                  ) : refunds.filter(r => r.status === RefundStatus.PENDING || r.status === RefundStatus.PROCESSING).length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No hay reembolsos pendientes</p>
                  ) : (
                    refunds
                      .filter(r => r.status === RefundStatus.PENDING || r.status === RefundStatus.PROCESSING)
                      .slice(0, 5)
                      .map((refund) => (
                        <div key={refund.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-orange-500/10">
                              <Undo2 className="w-4 h-4 text-orange-400" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{formatCurrency(refund.amount)}</p>
                              <p className="text-xs text-gray-500">{refund.reason}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleProcessRefund(refund.id, true)}
                              className="p-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg transition-colors"
                              title="Aprobar"
                            >
                              <CheckCircle className="w-4 h-4 text-green-400" />
                            </button>
                            <button
                              onClick={() => handleProcessRefund(refund.id, false)}
                              className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                              title="Rechazar"
                            >
                              <XCircle className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-4 bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar por ID o usuario..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>
              <select
                value={paymentFilters.status || ''}
                onChange={(e) => setPaymentFilters({ ...paymentFilters, status: e.target.value as PaymentStatus || undefined })}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">Todos los estados</option>
                {Object.entries(PAYMENT_STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <select
                value={paymentFilters.paymentType || ''}
                onChange={(e) => setPaymentFilters({ ...paymentFilters, paymentType: e.target.value as PaymentType || undefined })}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="">Todos los tipos</option>
                {Object.entries(PAYMENT_TYPE_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            {/* Bulk Actions */}
            {selectedPayments.length > 0 && (
              <div className="flex items-center gap-4 bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
                <span className="text-sm">{selectedPayments.length} pago(s) seleccionado(s)</span>
                <button
                  onClick={handleBulkCancel}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition-colors"
                >
                  Cancelar seleccionados
                </button>
                <button
                  onClick={() => setSelectedPayments([])}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
                >
                  Deseleccionar
                </button>
              </div>
            )}

            {/* Payments Table */}
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="p-4 text-left">
                        <input
                          type="checkbox"
                          checked={selectedPayments.length === payments.length && payments.length > 0}
                          onChange={(e) => setSelectedPayments(e.target.checked ? payments.map(p => p.id) : [])}
                          className="rounded border-gray-600"
                        />
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">ID</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Usuario</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Monto</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Tipo</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Estado</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Fecha</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {paymentsLoading ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center">
                          <Loader2 className="w-6 h-6 animate-spin text-purple-400 mx-auto" />
                        </td>
                      </tr>
                    ) : payments.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-gray-500">
                          No hay pagos para mostrar
                        </td>
                      </tr>
                    ) : (
                      payments.map((payment) => (
                        <tr key={payment.id} className="hover:bg-white/5">
                          <td className="p-4">
                            <input
                              type="checkbox"
                              checked={selectedPayments.includes(payment.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPayments([...selectedPayments, payment.id]);
                                } else {
                                  setSelectedPayments(selectedPayments.filter(id => id !== payment.id));
                                }
                              }}
                              className="rounded border-gray-600"
                            />
                          </td>
                          <td className="p-4">
                            <span className="font-mono text-sm">{payment.id.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm">{payment.userId.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="font-medium">{formatCurrency(payment.amount, payment.currency)}</span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm">{PAYMENT_TYPE_LABELS[payment.paymentType]}</span>
                          </td>
                          <td className="p-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusBgColor(payment.status)} ${getStatusColor(payment.status)}`}>
                              {PAYMENT_STATUS_LABELS[payment.status]}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm text-gray-400">{formatDate(payment.createdAt)}</span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                title="Ver detalles"
                              >
                                <Eye className="w-4 h-4 text-gray-400" />
                              </button>
                              {payment.status === PaymentStatus.REQUIRES_CAPTURE && (
                                <button
                                  onClick={() => handleCapturePayment(payment.id)}
                                  className="p-2 hover:bg-green-500/20 rounded-lg transition-colors"
                                  title="Capturar"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                </button>
                              )}
                              {(payment.status === PaymentStatus.PENDING || payment.status === PaymentStatus.REQUIRES_CAPTURE) && (
                                <button
                                  onClick={() => handleCancelPayment(payment.id)}
                                  className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                  title="Cancelar"
                                >
                                  <XCircle className="w-4 h-4 text-red-400" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {paymentsData && paymentsData.pagination && (
                <div className="p-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    Mostrando {payments.length} de {paymentsData.pagination.total} pagos
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPaymentFilters({ ...paymentFilters, page: (paymentFilters.page || 1) - 1 })}
                      disabled={paymentFilters.page === 1}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-50 rounded-lg transition-colors"
                    >
                      Anterior
                    </button>
                    <button
                      onClick={() => setPaymentFilters({ ...paymentFilters, page: (paymentFilters.page || 1) + 1 })}
                      disabled={paymentFilters.page === paymentsData.pagination.pages}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-50 rounded-lg transition-colors"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">ID</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Pago</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Tipo</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Monto</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Estado</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {transactionsLoading ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center">
                          <Loader2 className="w-6 h-6 animate-spin text-purple-400 mx-auto" />
                        </td>
                      </tr>
                    ) : transactions.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-gray-500">
                          No hay transacciones para mostrar
                        </td>
                      </tr>
                    ) : (
                      transactions.map((transaction) => (
                        <tr key={transaction.id} className="hover:bg-white/5">
                          <td className="p-4">
                            <span className="font-mono text-sm">{transaction.id.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="font-mono text-sm">{transaction.paymentId.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm capitalize">{transaction.type}</span>
                          </td>
                          <td className="p-4">
                            <span className="font-medium">{formatCurrency(transaction.amount)}</span>
                          </td>
                          <td className="p-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              transaction.status === TransactionStatus.COMPLETED ? 'bg-green-400/10 text-green-400' :
                              transaction.status === TransactionStatus.FAILED ? 'bg-red-400/10 text-red-400' :
                              'bg-yellow-400/10 text-yellow-400'
                            }`}>
                              {transaction.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm text-gray-400">{formatDate(transaction.createdAt)}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Refunds Tab */}
        {activeTab === 'refunds' && (
          <div className="space-y-4">
            {/* Bulk Actions */}
            {selectedRefunds.length > 0 && (
              <div className="flex items-center gap-4 bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
                <span className="text-sm">{selectedRefunds.length} reembolso(s) seleccionado(s)</span>
                <button
                  onClick={handleBulkApproveRefunds}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm transition-colors"
                >
                  Aprobar seleccionados
                </button>
                <button
                  onClick={() => setSelectedRefunds([])}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
                >
                  Deseleccionar
                </button>
              </div>
            )}

            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="p-4 text-left">
                        <input
                          type="checkbox"
                          checked={selectedRefunds.length === refunds.length && refunds.length > 0}
                          onChange={(e) => setSelectedRefunds(e.target.checked ? refunds.map(r => r.id) : [])}
                          className="rounded border-gray-600"
                        />
                      </th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">ID</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Pago</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Monto</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Motivo</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Estado</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Fecha</th>
                      <th className="p-4 text-left text-sm font-medium text-gray-400">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {refundsLoading ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center">
                          <Loader2 className="w-6 h-6 animate-spin text-purple-400 mx-auto" />
                        </td>
                      </tr>
                    ) : refunds.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-gray-500">
                          No hay reembolsos para mostrar
                        </td>
                      </tr>
                    ) : (
                      refunds.map((refund) => (
                        <tr key={refund.id} className="hover:bg-white/5">
                          <td className="p-4">
                            <input
                              type="checkbox"
                              checked={selectedRefunds.includes(refund.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedRefunds([...selectedRefunds, refund.id]);
                                } else {
                                  setSelectedRefunds(selectedRefunds.filter(id => id !== refund.id));
                                }
                              }}
                              className="rounded border-gray-600"
                            />
                          </td>
                          <td className="p-4">
                            <span className="font-mono text-sm">{refund.id.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="font-mono text-sm">{refund.paymentId.slice(0, 8)}...</span>
                          </td>
                          <td className="p-4">
                            <span className="font-medium">{formatCurrency(refund.amount)}</span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm">{refund.reason}</span>
                          </td>
                          <td className="p-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              refund.status === RefundStatus.SUCCEEDED ? 'bg-green-400/10 text-green-400' :
                              refund.status === RefundStatus.FAILED || refund.status === RefundStatus.CANCELED ? 'bg-red-400/10 text-red-400' :
                              'bg-yellow-400/10 text-yellow-400'
                            }`}>
                              {REFUND_STATUS_LABELS[refund.status]}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className="text-sm text-gray-400">{formatDate(refund.createdAt)}</span>
                          </td>
                          <td className="p-4">
                            {(refund.status === RefundStatus.PENDING || refund.status === RefundStatus.PROCESSING) && (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleProcessRefund(refund.id, true)}
                                  className="p-2 hover:bg-green-500/20 rounded-lg transition-colors"
                                  title="Aprobar"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                </button>
                                <button
                                  onClick={() => handleProcessRefund(refund.id, false)}
                                  className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                  title="Rechazar"
                                >
                                  <XCircle className="w-4 h-4 text-red-400" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
