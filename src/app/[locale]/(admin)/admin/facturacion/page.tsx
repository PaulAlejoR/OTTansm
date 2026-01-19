'use client';

import { useState, useMemo } from 'react';
import {
  FileText,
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
  Plus,
  Edit,
  CreditCard,
  AlertTriangle,
} from 'lucide-react';
import {
  useAllInvoices,
  useAllBillingPayments,
  useAllBillingRefunds,
  useAllBillingTransactions,
  useBillingStats,
  useCreateInvoice,
  useUpdateInvoice,
  useMarkInvoicePaid,
  useCancelInvoice,
  useCompleteBillingPayment,
  useFailBillingPayment,
  useProcessBillingRefund,
  useCheckOverdueInvoices,
  useCheckExpiringPaymentMethods,
} from '@/hooks/useBilling';
import {
  InvoiceStatus,
  InvoiceType,
  BillingPaymentStatus,
  BillingPaymentType,
  BillingPaymentMethodEnum,
  BillingRefundStatus,
  BillingTransactionType,
  BillingCurrency,
  type Invoice,
  type BillingPayment,
  type BillingRefund,
  type BillingTransaction,
  type QueryInvoicesDto,
  type QueryBillingPaymentsDto,
  type QueryBillingRefundsDto,
  type QueryBillingTransactionsDto,
  type BillingReportQueryDto,
  type CreateInvoiceDto,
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
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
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
// Labels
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

const PAYMENT_TYPE_LABELS: Record<BillingPaymentType, string> = {
  [BillingPaymentType.SUBSCRIPTION]: 'Suscripción',
  [BillingPaymentType.PURCHASE]: 'Compra',
  [BillingPaymentType.RENTAL]: 'Alquiler',
  [BillingPaymentType.TIP]: 'Propina',
  [BillingPaymentType.REFUND]: 'Reembolso',
};

const REFUND_STATUS_LABELS: Record<BillingRefundStatus, string> = {
  [BillingRefundStatus.PENDING]: 'Pendiente',
  [BillingRefundStatus.SUCCEEDED]: 'Completado',
  [BillingRefundStatus.FAILED]: 'Fallido',
  [BillingRefundStatus.CANCELED]: 'Cancelado',
};

const TRANSACTION_TYPE_LABELS: Record<BillingTransactionType, string> = {
  [BillingTransactionType.CHARGE]: 'Cargo',
  [BillingTransactionType.REFUND]: 'Reembolso',
  [BillingTransactionType.DISPUTE]: 'Disputa',
};

// =============================================================================
// Color Helpers
// =============================================================================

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

const getPaymentStatusBgColor = (status: BillingPaymentStatus): string => {
  const colors: Record<BillingPaymentStatus, string> = {
    [BillingPaymentStatus.PENDING]: 'bg-yellow-400/10',
    [BillingPaymentStatus.PROCESSING]: 'bg-blue-400/10',
    [BillingPaymentStatus.COMPLETED]: 'bg-green-400/10',
    [BillingPaymentStatus.FAILED]: 'bg-red-400/10',
    [BillingPaymentStatus.CANCELLED]: 'bg-gray-400/10',
    [BillingPaymentStatus.REFUNDED]: 'bg-orange-400/10',
  };
  return colors[status] || 'bg-gray-400/10';
};

const getRefundStatusColor = (status: BillingRefundStatus): string => {
  const colors: Record<BillingRefundStatus, string> = {
    [BillingRefundStatus.PENDING]: 'text-yellow-400',
    [BillingRefundStatus.SUCCEEDED]: 'text-green-400',
    [BillingRefundStatus.FAILED]: 'text-red-400',
    [BillingRefundStatus.CANCELED]: 'text-gray-400',
  };
  return colors[status] || 'text-gray-400';
};

const getRefundStatusBgColor = (status: BillingRefundStatus): string => {
  const colors: Record<BillingRefundStatus, string> = {
    [BillingRefundStatus.PENDING]: 'bg-yellow-400/10',
    [BillingRefundStatus.SUCCEEDED]: 'bg-green-400/10',
    [BillingRefundStatus.FAILED]: 'bg-red-400/10',
    [BillingRefundStatus.CANCELED]: 'bg-gray-400/10',
  };
  return colors[status] || 'bg-gray-400/10';
};

// =============================================================================
// Componente Principal
// =============================================================================

type TabType = 'overview' | 'invoices' | 'payments' | 'refunds' | 'transactions';

export default function AdminBillingPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<BillingPayment | null>(null);
  const [selectedRefund, setSelectedRefund] = useState<BillingRefund | null>(null);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [invoiceForm, setInvoiceForm] = useState<Partial<CreateInvoiceDto>>({
    userId: '',
    type: InvoiceType.ONE_TIME,
    currency: BillingCurrency.USD,
    items: [{ description: '', quantity: 1, unitPrice: 0 }],
    taxRate: 0,
    discountPercent: 0,
    dueDate: '',
  });

  // Report query para estadísticas
  const statsQuery: BillingReportQueryDto = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      startDate: startOfMonth.toISOString(),
      endDate: now.toISOString(),
    };
  }, []);

  // Queries
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useBillingStats(statsQuery);
  const { data: invoicesData, isLoading: invoicesLoading, refetch: refetchInvoices } = useAllInvoices({
    status: statusFilter as InvoiceStatus || undefined,
    limit: 20,
  });
  const { data: paymentsData, isLoading: paymentsLoading, refetch: refetchPayments } = useAllBillingPayments({
    status: statusFilter as BillingPaymentStatus || undefined,
    limit: 20,
  });
  const { data: refundsData, isLoading: refundsLoading, refetch: refetchRefunds } = useAllBillingRefunds({
    status: statusFilter as BillingRefundStatus || undefined,
    limit: 20,
  });
  const { data: transactionsData, isLoading: transactionsLoading } = useAllBillingTransactions({
    limit: 20,
  });

  // Mutations
  const createInvoiceMutation = useCreateInvoice();
  const markPaidMutation = useMarkInvoicePaid();
  const cancelInvoiceMutation = useCancelInvoice();
  const completePaymentMutation = useCompleteBillingPayment();
  const failPaymentMutation = useFailBillingPayment();
  const processRefundMutation = useProcessBillingRefund();
  const checkOverdueMutation = useCheckOverdueInvoices();
  const checkExpiringMutation = useCheckExpiringPaymentMethods();

  // Data
  const invoices = invoicesData?.data || [];
  const payments = paymentsData?.data || [];
  const refunds = refundsData?.data || [];
  const transactions = transactionsData?.data || [];

  // Handlers
  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createInvoiceMutation.mutateAsync(invoiceForm as CreateInvoiceDto);
      setShowCreateInvoice(false);
      setInvoiceForm({
        userId: '',
        type: InvoiceType.ONE_TIME,
        currency: BillingCurrency.USD,
        items: [{ description: '', quantity: 1, unitPrice: 0 }],
        taxRate: 0,
        discountPercent: 0,
        dueDate: '',
      });
      refetchInvoices();
    } catch (error) {
      console.error('Error creating invoice:', error);
    }
  };

  const handleMarkPaid = async (invoiceId: string) => {
    try {
      await markPaidMutation.mutateAsync({
        id: invoiceId,
        data: { paymentId: `PAY-${Date.now()}`, paymentMethod: 'manual' },
      });
      refetchInvoices();
      setSelectedInvoice(null);
    } catch (error) {
      console.error('Error marking invoice as paid:', error);
    }
  };

  const handleCancelInvoice = async (invoiceId: string) => {
    if (confirm('¿Estás seguro de cancelar esta factura?')) {
      try {
        await cancelInvoiceMutation.mutateAsync({
          id: invoiceId,
          data: { reason: 'Cancelada por administrador' },
        });
        refetchInvoices();
        setSelectedInvoice(null);
      } catch (error) {
        console.error('Error canceling invoice:', error);
      }
    }
  };

  const handleCompletePayment = async (paymentId: string) => {
    try {
      await completePaymentMutation.mutateAsync({
        id: paymentId,
        data: { externalPaymentId: `EXT-${Date.now()}` },
      });
      refetchPayments();
      setSelectedPayment(null);
    } catch (error) {
      console.error('Error completing payment:', error);
    }
  };

  const handleFailPayment = async (paymentId: string) => {
    try {
      await failPaymentMutation.mutateAsync({
        id: paymentId,
        data: { failureReason: 'Marcado como fallido por administrador' },
      });
      refetchPayments();
      setSelectedPayment(null);
    } catch (error) {
      console.error('Error failing payment:', error);
    }
  };

  const handleProcessRefund = async (refundId: string) => {
    try {
      await processRefundMutation.mutateAsync({ id: refundId });
      refetchRefunds();
      setSelectedRefund(null);
    } catch (error) {
      console.error('Error processing refund:', error);
    }
  };

  const handleCheckOverdue = async () => {
    try {
      const result = await checkOverdueMutation.mutateAsync();
      alert(`Se verificaron ${result.checked || 0} facturas, ${result.updated || 0} marcadas como vencidas`);
      refetchInvoices();
    } catch (error) {
      console.error('Error checking overdue:', error);
    }
  };

  const handleCheckExpiring = async () => {
    try {
      const result = await checkExpiringMutation.mutateAsync();
      alert(`Se verificaron ${result.checked || 0} métodos, ${result.expiring || 0} por vencer`);
    } catch (error) {
      console.error('Error checking expiring:', error);
    }
  };

  const handleRefresh = () => {
    refetchStats();
    refetchInvoices();
    refetchPayments();
    refetchRefunds();
  };

  // Loading state
  if (statsLoading) {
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
              <p className="mt-1 text-gray-400">Panel de administración de facturación</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                title="Actualizar"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowCreateInvoice(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Nueva Factura
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-400" />
              </div>
              <span className="flex items-center text-green-400 text-sm">
                <ArrowUpRight className="w-4 h-4" />
                +12%
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-1">Ingresos del Mes</p>
            <p className="text-2xl font-bold">
              {formatCurrency(stats?.summary?.totalRevenue || 0)}
            </p>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Facturas Pendientes</p>
            <p className="text-2xl font-bold">{stats?.summary?.pendingInvoices || 0}</p>
            <p className="text-sm text-yellow-400 mt-1">
              de {stats?.summary?.totalInvoices || 0} totales
            </p>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Facturas Vencidas</p>
            <p className="text-2xl font-bold">{stats?.summary?.overdueInvoices || 0}</p>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Undo2 className="w-5 h-5 text-orange-400" />
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-1">Reembolsos del Mes</p>
            <p className="text-2xl font-bold">{stats?.summary?.totalRefunds || 0}</p>
            <p className="text-sm text-orange-400 mt-1">
              {formatCurrency(stats?.summary?.refundedAmount || 0)} reembolsado
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={handleCheckOverdue}
            disabled={checkOverdueMutation.isPending}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-600/20 text-yellow-400 hover:bg-yellow-600/30 rounded-lg transition-colors disabled:opacity-50"
          >
            {checkOverdueMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Clock className="w-4 h-4" />
            )}
            Verificar Vencidas
          </button>
          <button
            onClick={handleCheckExpiring}
            disabled={checkExpiringMutation.isPending}
            className="flex items-center gap-2 px-4 py-2 bg-orange-600/20 text-orange-400 hover:bg-orange-600/30 rounded-lg transition-colors disabled:opacity-50"
          >
            {checkExpiringMutation.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CreditCard className="w-4 h-4" />
            )}
            Métodos por Vencer
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-800 overflow-x-auto">
          {[
            { id: 'overview', label: 'Resumen', icon: BarChart3 },
            { id: 'invoices', label: 'Facturas', icon: FileText },
            { id: 'payments', label: 'Pagos', icon: CreditCard },
            { id: 'refunds', label: 'Reembolsos', icon: Undo2 },
            { id: 'transactions', label: 'Transacciones', icon: Receipt },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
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

        {/* Filters */}
        {activeTab !== 'overview' && (
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            >
              <option value="">Todos los estados</option>
              {activeTab === 'invoices' &&
                Object.entries(INVOICE_STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              {activeTab === 'payments' &&
                Object.entries(PAYMENT_STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              {activeTab === 'refunds' &&
                Object.entries(REFUND_STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
            </select>
          </div>
        )}

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              <div className="divide-y divide-gray-700/50 max-h-[400px] overflow-y-auto">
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
                      <div>
                        <p className="font-medium">{invoice.invoiceNumber}</p>
                        <p className="text-sm text-gray-400">
                          {formatShortDate(invoice.issueDate)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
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

            {/* Recent Payments */}
            <div className="bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold">Pagos Recientes</h3>
                <button
                  onClick={() => setActiveTab('payments')}
                  className="text-purple-400 text-sm hover:text-purple-300"
                >
                  Ver todos
                </button>
              </div>
              <div className="divide-y divide-gray-700/50 max-h-[400px] overflow-y-auto">
                {paymentsLoading ? (
                  <div className="p-8 text-center">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                  </div>
                ) : payments.length === 0 ? (
                  <div className="p-8 text-center text-gray-400">
                    No hay pagos
                  </div>
                ) : (
                  payments.slice(0, 5).map((payment) => (
                    <div
                      key={payment.id}
                      className="p-4 flex items-center justify-between hover:bg-gray-800/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedPayment(payment)}
                    >
                      <div>
                        <p className="font-medium">
                          {PAYMENT_TYPE_LABELS[payment.paymentType]}
                        </p>
                        <p className="text-sm text-gray-400">
                          {formatShortDate(payment.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">
                          {formatCurrency(payment.amount, payment.currency)}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${getPaymentStatusBgColor(
                            payment.status
                          )} ${getPaymentStatusColor(payment.status)}`}
                        >
                          {PAYMENT_STATUS_LABELS[payment.status]}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Pending Refunds */}
            <div className="bg-gray-800/30 rounded-xl border border-gray-700 lg:col-span-2">
              <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <h3 className="font-semibold">Reembolsos Pendientes</h3>
                <button
                  onClick={() => setActiveTab('refunds')}
                  className="text-purple-400 text-sm hover:text-purple-300"
                >
                  Ver todos
                </button>
              </div>
              <div className="p-4">
                {refundsLoading ? (
                  <div className="text-center py-4">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                  </div>
                ) : refunds.filter((r) => r.status === BillingRefundStatus.PENDING).length === 0 ? (
                  <div className="text-center py-4 text-gray-400">
                    No hay reembolsos pendientes
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {refunds
                      .filter((r) => r.status === BillingRefundStatus.PENDING)
                      .slice(0, 3)
                      .map((refund) => (
                        <div
                          key={refund.id}
                          className="p-4 bg-gray-800/50 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors"
                          onClick={() => setSelectedRefund(refund)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">
                              {formatCurrency(refund.amount, refund.currency)}
                            </span>
                            <span className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded">
                              Pendiente
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 truncate">
                            {refund.reason || 'Sin razón especificada'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatShortDate(refund.createdAt)}
                          </p>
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
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Número</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Usuario</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Tipo</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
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
                        <td className="p-4 font-medium">{invoice.invoiceNumber}</td>
                        <td className="p-4 text-gray-400 text-sm">
                          {invoice.billingEmail || invoice.userId}
                        </td>
                        <td className="p-4 text-gray-400">
                          {INVOICE_TYPE_LABELS[invoice.type]}
                        </td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(invoice.issueDate)}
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
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => setSelectedInvoice(invoice)}
                              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                              title="Ver detalle"
                            >
                              <Eye className="w-4 h-4 text-gray-400" />
                            </button>
                            {invoice.status === InvoiceStatus.PENDING && (
                              <button
                                onClick={() => handleMarkPaid(invoice.id)}
                                disabled={markPaidMutation.isPending}
                                className="p-2 hover:bg-green-600/20 rounded-lg transition-colors"
                                title="Marcar pagada"
                              >
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              </button>
                            )}
                            {[InvoiceStatus.DRAFT, InvoiceStatus.PENDING].includes(invoice.status) && (
                              <button
                                onClick={() => handleCancelInvoice(invoice.id)}
                                disabled={cancelInvoiceMutation.isPending}
                                className="p-2 hover:bg-red-600/20 rounded-lg transition-colors"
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
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">ID</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Usuario</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Tipo</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Método</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
                    <th className="text-right p-4 text-sm font-medium text-gray-400">Monto</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Estado</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {paymentsLoading ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                      </td>
                    </tr>
                  ) : payments.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-gray-400">
                        No hay pagos
                      </td>
                    </tr>
                  ) : (
                    payments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-800/30">
                        <td className="p-4 font-mono text-sm">{payment.id.slice(0, 8)}...</td>
                        <td className="p-4 text-gray-400 text-sm">{payment.userId}</td>
                        <td className="p-4 text-gray-400">
                          {PAYMENT_TYPE_LABELS[payment.paymentType]}
                        </td>
                        <td className="p-4 text-gray-400">{payment.paymentMethod}</td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(payment.createdAt)}
                        </td>
                        <td className="p-4 text-right font-medium">
                          {formatCurrency(payment.amount, payment.currency)}
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${getPaymentStatusBgColor(
                              payment.status
                            )} ${getPaymentStatusColor(payment.status)}`}
                          >
                            {PAYMENT_STATUS_LABELS[payment.status]}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => setSelectedPayment(payment)}
                              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                              title="Ver detalle"
                            >
                              <Eye className="w-4 h-4 text-gray-400" />
                            </button>
                            {payment.status === BillingPaymentStatus.PENDING && (
                              <>
                                <button
                                  onClick={() => handleCompletePayment(payment.id)}
                                  disabled={completePaymentMutation.isPending}
                                  className="p-2 hover:bg-green-600/20 rounded-lg transition-colors"
                                  title="Completar"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                </button>
                                <button
                                  onClick={() => handleFailPayment(payment.id)}
                                  disabled={failPaymentMutation.isPending}
                                  className="p-2 hover:bg-red-600/20 rounded-lg transition-colors"
                                  title="Marcar fallido"
                                >
                                  <XCircle className="w-4 h-4 text-red-400" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'refunds' && (
          <div className="bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">ID</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Pago Original</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Usuario</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Razón</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
                    <th className="text-right p-4 text-sm font-medium text-gray-400">Monto</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Estado</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {refundsLoading ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                      </td>
                    </tr>
                  ) : refunds.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-gray-400">
                        No hay reembolsos
                      </td>
                    </tr>
                  ) : (
                    refunds.map((refund) => (
                      <tr key={refund.id} className="hover:bg-gray-800/30">
                        <td className="p-4 font-mono text-sm">{refund.id.slice(0, 8)}...</td>
                        <td className="p-4 font-mono text-sm text-gray-400">
                          {refund.paymentId.slice(0, 8)}...
                        </td>
                        <td className="p-4 text-gray-400 text-sm">{refund.userId}</td>
                        <td className="p-4 text-gray-400 text-sm truncate max-w-[200px]">
                          {refund.reason || '-'}
                        </td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(refund.createdAt)}
                        </td>
                        <td className="p-4 text-right font-medium">
                          {formatCurrency(refund.amount, refund.currency)}
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${getRefundStatusBgColor(
                              refund.status
                            )} ${getRefundStatusColor(refund.status)}`}
                          >
                            {REFUND_STATUS_LABELS[refund.status]}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => setSelectedRefund(refund)}
                              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                              title="Ver detalle"
                            >
                              <Eye className="w-4 h-4 text-gray-400" />
                            </button>
                            {refund.status === BillingRefundStatus.PENDING && (
                              <button
                                onClick={() => handleProcessRefund(refund.id)}
                                disabled={processRefundMutation.isPending}
                                className="p-2 hover:bg-green-600/20 rounded-lg transition-colors"
                                title="Procesar"
                              >
                                <CheckCircle className="w-4 h-4 text-green-400" />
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
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">ID</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Tipo</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Usuario</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Descripción</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
                    <th className="text-right p-4 text-sm font-medium text-gray-400">Monto</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-400">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                  {transactionsLoading ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                      </td>
                    </tr>
                  ) : transactions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-400">
                        No hay transacciones
                      </td>
                    </tr>
                  ) : (
                    transactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-800/30">
                        <td className="p-4 font-mono text-sm">{transaction.id.slice(0, 8)}...</td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              transaction.type === BillingTransactionType.CHARGE
                                ? 'bg-green-400/10 text-green-400'
                                : transaction.type === BillingTransactionType.REFUND
                                ? 'bg-orange-400/10 text-orange-400'
                                : 'bg-red-400/10 text-red-400'
                            }`}
                          >
                            {TRANSACTION_TYPE_LABELS[transaction.type]}
                          </span>
                        </td>
                        <td className="p-4 text-gray-400 text-sm">{transaction.userId}</td>
                        <td className="p-4 text-gray-400 text-sm truncate max-w-[200px]">
                          {transaction.description || '-'}
                        </td>
                        <td className="p-4 text-gray-400">
                          {formatShortDate(transaction.createdAt)}
                        </td>
                        <td className="p-4 text-right font-medium">
                          <span
                            className={
                              transaction.type === BillingTransactionType.REFUND
                                ? 'text-red-400'
                                : ''
                            }
                          >
                            {transaction.type === BillingTransactionType.REFUND && '-'}
                            {formatCurrency(transaction.amount, transaction.currency)}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              transaction.status === 'completed'
                                ? 'bg-green-400/10 text-green-400'
                                : transaction.status === 'pending'
                                ? 'bg-yellow-400/10 text-yellow-400'
                                : 'bg-red-400/10 text-red-400'
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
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
                  {formatDate(selectedInvoice.issueDate)}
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

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Usuario</p>
                  <p className="font-medium">{selectedInvoice.billingEmail || selectedInvoice.userId}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Tipo</p>
                  <p className="font-medium">{INVOICE_TYPE_LABELS[selectedInvoice.type]}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Vencimiento</p>
                  <p className="font-medium">{formatShortDate(selectedInvoice.dueDate)}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Saldo Pendiente</p>
                  <p className="font-medium">
                    {formatCurrency(selectedInvoice.balanceDue, selectedInvoice.currency)}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="bg-gray-900/50 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-800">
                    <tr>
                      <th className="text-left p-3 text-gray-400">Descripción</th>
                      <th className="text-center p-3 text-gray-400">Cant.</th>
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

              {/* Totals */}
              <div className="border-t border-gray-700 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total</span>
                  <span className="font-bold text-lg">
                    {formatCurrency(selectedInvoice.total, selectedInvoice.currency)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-700 flex justify-between">
              <div className="flex gap-2">
                {selectedInvoice.status === InvoiceStatus.PENDING && (
                  <>
                    <button
                      onClick={() => handleMarkPaid(selectedInvoice.id)}
                      disabled={markPaidMutation.isPending}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {markPaidMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                      Marcar Pagada
                    </button>
                    <button
                      onClick={() => handleCancelInvoice(selectedInvoice.id)}
                      disabled={cancelInvoiceMutation.isPending}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {cancelInvoiceMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      Cancelar
                    </button>
                  </>
                )}
              </div>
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

      {/* Modal: Detalle de Pago */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-xl font-bold">Detalle del Pago</h3>
              <span
                className={`px-3 py-1 rounded-full text-sm ${getPaymentStatusBgColor(
                  selectedPayment.status
                )} ${getPaymentStatusColor(selectedPayment.status)}`}
              >
                {PAYMENT_STATUS_LABELS[selectedPayment.status]}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="text-center py-4">
                <p className="text-3xl font-bold">
                  {formatCurrency(selectedPayment.amount, selectedPayment.currency)}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">ID</span>
                  <span className="font-mono text-sm">{selectedPayment.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Usuario</span>
                  <span>{selectedPayment.userId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tipo</span>
                  <span>{PAYMENT_TYPE_LABELS[selectedPayment.paymentType]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Método</span>
                  <span>{selectedPayment.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Fecha</span>
                  <span>{formatDate(selectedPayment.createdAt)}</span>
                </div>
                {selectedPayment.description && (
                  <div>
                    <p className="text-gray-400 mb-1">Descripción</p>
                    <p className="text-sm">{selectedPayment.description}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-700 flex justify-between">
              <div className="flex gap-2">
                {selectedPayment.status === BillingPaymentStatus.PENDING && (
                  <>
                    <button
                      onClick={() => handleCompletePayment(selectedPayment.id)}
                      disabled={completePaymentMutation.isPending}
                      className="flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm transition-colors disabled:opacity-50"
                    >
                      {completePaymentMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                      Completar
                    </button>
                    <button
                      onClick={() => handleFailPayment(selectedPayment.id)}
                      disabled={failPaymentMutation.isPending}
                      className="flex items-center gap-2 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition-colors disabled:opacity-50"
                    >
                      {failPaymentMutation.isPending ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      Fallido
                    </button>
                  </>
                )}
              </div>
              <button
                onClick={() => setSelectedPayment(null)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Detalle de Reembolso */}
      {selectedRefund && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-xl font-bold">Detalle del Reembolso</h3>
              <span
                className={`px-3 py-1 rounded-full text-sm ${getRefundStatusBgColor(
                  selectedRefund.status
                )} ${getRefundStatusColor(selectedRefund.status)}`}
              >
                {REFUND_STATUS_LABELS[selectedRefund.status]}
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="text-center py-4">
                <p className="text-3xl font-bold text-orange-400">
                  -{formatCurrency(selectedRefund.amount, selectedRefund.currency)}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">ID</span>
                  <span className="font-mono text-sm">{selectedRefund.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Pago Original</span>
                  <span className="font-mono text-sm">{selectedRefund.paymentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Usuario</span>
                  <span>{selectedRefund.userId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Fecha</span>
                  <span>{formatDate(selectedRefund.createdAt)}</span>
                </div>
                {selectedRefund.reason && (
                  <div>
                    <p className="text-gray-400 mb-1">Razón</p>
                    <p className="text-sm">{selectedRefund.reason}</p>
                  </div>
                )}
                {selectedRefund.notes && (
                  <div>
                    <p className="text-gray-400 mb-1">Notas</p>
                    <p className="text-sm">{selectedRefund.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-700 flex justify-between">
              {selectedRefund.status === BillingRefundStatus.PENDING && (
                <button
                  onClick={() => handleProcessRefund(selectedRefund.id)}
                  disabled={processRefundMutation.isPending}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50"
                >
                  {processRefundMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CheckCircle className="w-4 h-4" />
                  )}
                  Procesar Reembolso
                </button>
              )}
              <button
                onClick={() => setSelectedRefund(null)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors ml-auto"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Crear Factura */}
      {showCreateInvoice && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-xl font-bold">Nueva Factura</h3>
            </div>

            <form onSubmit={handleCreateInvoice} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  ID de Usuario *
                </label>
                <input
                  type="text"
                  value={invoiceForm.userId}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, userId: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Tipo *
                  </label>
                  <select
                    value={invoiceForm.type}
                    onChange={(e) =>
                      setInvoiceForm({ ...invoiceForm, type: e.target.value as InvoiceType })
                    }
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                  >
                    {Object.entries(INVOICE_TYPE_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Moneda
                  </label>
                  <select
                    value={invoiceForm.currency}
                    onChange={(e) =>
                      setInvoiceForm({ ...invoiceForm, currency: e.target.value as BillingCurrency })
                    }
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                  >
                    {Object.values(BillingCurrency).map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Fecha de Vencimiento *
                </label>
                <input
                  type="date"
                  value={invoiceForm.dueDate}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Items
                </label>
                {invoiceForm.items?.map((item, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => {
                        const newItems = [...(invoiceForm.items || [])];
                        newItems[index] = { ...newItems[index], description: e.target.value };
                        setInvoiceForm({ ...invoiceForm, items: newItems });
                      }}
                      placeholder="Descripción"
                      className="flex-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                    />
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => {
                        const newItems = [...(invoiceForm.items || [])];
                        newItems[index] = { ...newItems[index], quantity: parseInt(e.target.value) || 1 };
                        setInvoiceForm({ ...invoiceForm, items: newItems });
                      }}
                      placeholder="Cant."
                      className="w-20 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                      min="1"
                    />
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) => {
                        const newItems = [...(invoiceForm.items || [])];
                        newItems[index] = { ...newItems[index], unitPrice: parseFloat(e.target.value) || 0 };
                        setInvoiceForm({ ...invoiceForm, items: newItems });
                      }}
                      placeholder="Precio"
                      className="w-28 px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                      step="0.01"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setInvoiceForm({
                      ...invoiceForm,
                      items: [...(invoiceForm.items || []), { description: '', quantity: 1, unitPrice: 0 }],
                    })
                  }
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  + Agregar item
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Descuento (%)
                  </label>
                  <input
                    type="number"
                    value={invoiceForm.discountPercent}
                    onChange={(e) =>
                      setInvoiceForm({ ...invoiceForm, discountPercent: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    min="0"
                    max="100"
                    step="0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Impuesto (%)
                  </label>
                  <input
                    type="number"
                    value={invoiceForm.taxRate}
                    onChange={(e) =>
                      setInvoiceForm({ ...invoiceForm, taxRate: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    min="0"
                    max="100"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateInvoice(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={createInvoiceMutation.isPending}
                  className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {createInvoiceMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Creando...
                    </>
                  ) : (
                    'Crear Factura'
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
