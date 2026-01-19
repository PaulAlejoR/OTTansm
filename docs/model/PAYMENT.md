# Payment Module

## Descripción General

El módulo Payment gestiona todo el procesamiento de pagos de la plataforma OTT, incluyendo integración completa con Stripe, gestión de métodos de pago, transacciones, reembolsos, sesiones de checkout y webhooks para sincronización en tiempo real.

## Características Principales

- **Procesamiento de pagos**: Pagos únicos, suscripciones, alquileres, propinas y donaciones
- **Integración Stripe**: PaymentIntents, métodos de pago, webhooks
- **Gestión de métodos de pago**: Tarjetas, PayPal, cuentas bancarias, wallets
- **Sistema de reembolsos**: Reembolsos totales y parciales con seguimiento
- **Checkout**: Sesiones de checkout con soporte de cupones
- **Estadísticas**: Métricas y reportes de ingresos

---

## Enums

### PaymentStatus

```typescript
enum PaymentStatus {
  PENDING = 'pending',           // Pendiente de procesamiento
  PROCESSING = 'processing',     // En proceso
  COMPLETED = 'completed',       // Completado exitosamente
  FAILED = 'failed',            // Fallido
  CANCELLED = 'cancelled',       // Cancelado
  REFUNDED = 'refunded',        // Reembolsado
  REQUIRES_ACTION = 'requires_action',   // Requiere acción del usuario (3DS)
  REQUIRES_CAPTURE = 'requires_capture', // Autorizado, pendiente de captura
}
```

### PaymentMethodType

```typescript
enum PaymentMethodType {
  CARD = 'card',               // Tarjeta de crédito/débito
  PAYPAL = 'paypal',           // PayPal
  BANK_ACCOUNT = 'bank_account', // Cuenta bancaria
  WALLET = 'wallet',           // Wallet digital
  CRYPTO = 'crypto',           // Criptomonedas
}
```

### PaymentType

```typescript
enum PaymentType {
  SUBSCRIPTION = 'subscription', // Pago de suscripción
  PURCHASE = 'purchase',         // Compra única
  RENTAL = 'rental',             // Alquiler de contenido
  TIP = 'tip',                   // Propina
  DONATION = 'donation',         // Donación
  REFUND = 'refund',             // Reembolso
}
```

### TransactionType

```typescript
enum TransactionType {
  CHARGE = 'charge',         // Cargo
  REFUND = 'refund',         // Reembolso
  DISPUTE = 'dispute',       // Disputa
  TRANSFER = 'transfer',     // Transferencia
  PAYOUT = 'payout',         // Pago a creador
  ADJUSTMENT = 'adjustment', // Ajuste
}
```

### TransactionStatus

```typescript
enum TransactionStatus {
  PENDING = 'pending',     // Pendiente
  COMPLETED = 'completed', // Completada
  FAILED = 'failed',       // Fallida
  REVERSED = 'reversed',   // Revertida
}
```

### RefundStatus

```typescript
enum RefundStatus {
  PENDING = 'pending',       // Pendiente
  PROCESSING = 'processing', // Procesando
  SUCCEEDED = 'succeeded',   // Exitoso
  FAILED = 'failed',        // Fallido
  CANCELED = 'canceled',     // Cancelado
}
```

### RefundReason

```typescript
enum RefundReason {
  DUPLICATE = 'duplicate',                     // Pago duplicado
  FRAUDULENT = 'fraudulent',                   // Fraude
  REQUESTED_BY_CUSTOMER = 'requested_by_customer', // Solicitud del cliente
  SERVICE_NOT_PROVIDED = 'service_not_provided',   // Servicio no prestado
  OTHER = 'other',                             // Otro motivo
}
```

### CardBrand

```typescript
enum CardBrand {
  VISA = 'visa',
  MASTERCARD = 'mastercard',
  AMEX = 'amex',
  DISCOVER = 'discover',
  DINERS = 'diners',
  JCB = 'jcb',
  UNIONPAY = 'unionpay',
  UNKNOWN = 'unknown',
}
```

### Currency

```typescript
enum Currency {
  USD = 'USD', // Dólar estadounidense
  EUR = 'EUR', // Euro
  GBP = 'GBP', // Libra esterlina
  MXN = 'MXN', // Peso mexicano
  ARS = 'ARS', // Peso argentino
  BRL = 'BRL', // Real brasileño
  COP = 'COP', // Peso colombiano
  CLP = 'CLP', // Peso chileno
}
```

---

## DTOs

### Payment DTOs

#### CreatePaymentDto

```typescript
class CreatePaymentDto {
  userId: string;              // UUID del usuario (requerido)
  subscriptionId?: string;     // UUID de la suscripción (opcional)
  amount: number;              // Monto del pago, positivo, max 2 decimales (requerido)
  currency?: Currency;         // Moneda, default: USD (opcional)
  paymentMethod: PaymentMethodType; // Método de pago (requerido)
  paymentType: PaymentType;    // Tipo de pago (requerido)
  description?: string;        // Descripción, max 500 caracteres (opcional)
  paymentMethodId?: string;    // UUID del método de pago guardado (opcional)
  metadata?: object;           // Metadata adicional (opcional)
}
```

#### ProcessPaymentDto

```typescript
class ProcessPaymentDto {
  paymentId: string;              // UUID del pago a procesar (requerido)
  stripePaymentMethodId?: string; // ID del método de pago de Stripe (opcional)
  capture?: boolean;              // Capturar inmediatamente, default: true (opcional)
  savePaymentMethod?: boolean;    // Guardar método para futuros usos, default: false (opcional)
}
```

#### ConfirmPaymentDto

```typescript
class ConfirmPaymentDto {
  paymentId: string;             // UUID del pago (requerido)
  stripePaymentIntentId?: string; // ID del PaymentIntent de Stripe (opcional)
}
```

#### CapturePaymentDto

```typescript
class CapturePaymentDto {
  paymentId: string;  // UUID del pago a capturar (requerido)
  amount?: number;    // Monto a capturar si es diferente al original (opcional)
}
```

#### QueryPaymentsDto

```typescript
class QueryPaymentsDto {
  page?: number;                // Página, default: 1 (opcional)
  limit?: number;               // Límite por página, 1-100, default: 20 (opcional)
  userId?: string;              // Filtrar por usuario (opcional)
  subscriptionId?: string;      // Filtrar por suscripción (opcional)
  status?: PaymentStatus;       // Filtrar por estado (opcional)
  paymentType?: PaymentType;    // Filtrar por tipo de pago (opcional)
  paymentMethod?: PaymentMethodType; // Filtrar por método (opcional)
  startDate?: Date;             // Fecha de inicio (opcional)
  endDate?: Date;               // Fecha de fin (opcional)
  minAmount?: number;           // Monto mínimo (opcional)
  maxAmount?: number;           // Monto máximo (opcional)
  sortBy?: string;              // Campo para ordenar, default: createdAt (opcional)
  sortOrder?: 'asc' | 'desc';   // Dirección del orden, default: desc (opcional)
}
```

#### UpdatePaymentDto

```typescript
class UpdatePaymentDto extends PartialType(CreatePaymentDto) {
  status?: PaymentStatus;    // Nuevo estado del pago (opcional)
  stripePaymentId?: string;  // ID del pago en Stripe (opcional)
}
```

#### CancelPaymentDto

```typescript
class CancelPaymentDto {
  paymentId?: string;    // UUID del pago a cancelar (opcional)
  reason: string;        // Razón de cancelación, 10-500 caracteres (requerido)
  autoRefund?: boolean;  // Reembolsar automáticamente, default: false (opcional)
}
```

#### RetryPaymentDto

```typescript
class RetryPaymentDto {
  paymentId?: string;           // UUID del pago a reintentar (opcional)
  paymentMethodId?: string;     // UUID del nuevo método de pago (opcional)
  stripePaymentMethodId?: string; // ID del método de pago de Stripe (opcional)
}
```

### Payment Method DTOs

#### CreatePaymentMethodDto

```typescript
class CreatePaymentMethodDto {
  userId: string;                // UUID del usuario (requerido)
  type: PaymentMethodType;       // Tipo de método de pago (requerido)
  brand?: CardBrand;             // Marca de la tarjeta (opcional)
  lastFour?: string;             // Últimos 4 dígitos, exactamente 4 números (opcional)
  expMonth?: number;             // Mes de expiración, 1-12 (opcional)
  expYear?: number;              // Año de expiración, 2024-2050 (opcional)
  holderName?: string;           // Nombre del titular, max 255 caracteres (opcional)
  isDefault?: boolean;           // Es predeterminado, default: false (opcional)
  stripePaymentMethodId?: string; // ID del método en Stripe (opcional)
}
```

#### AddCardDto

```typescript
class AddCardDto {
  userId: string;        // UUID del usuario (requerido)
  stripeToken: string;   // Token de Stripe, min 1 caracter (requerido)
  holderName?: string;   // Nombre del titular, max 255 caracteres (opcional)
  isDefault?: boolean;   // Es predeterminado, default: false (opcional)
}
```

#### QueryPaymentMethodsDto

```typescript
class QueryPaymentMethodsDto {
  userId?: string;            // Filtrar por usuario (opcional)
  type?: PaymentMethodType;   // Filtrar por tipo (opcional)
  isDefault?: boolean;        // Solo predeterminados (opcional)
  isVerified?: boolean;       // Solo verificados (opcional)
}
```

#### UpdatePaymentMethodDto

```typescript
class UpdatePaymentMethodDto extends PartialType(CreatePaymentMethodDto) {
  isVerified?: boolean;  // Estado de verificación (opcional)
}
```

#### SetDefaultPaymentMethodDto

```typescript
class SetDefaultPaymentMethodDto {
  paymentMethodId: string;  // UUID del método de pago (requerido)
}
```

#### VerifyPaymentMethodDto

```typescript
class VerifyPaymentMethodDto {
  paymentMethodId: string;      // UUID del método de pago (requerido)
  verificationCode?: string;    // Código de verificación para cuentas bancarias (opcional)
  microDeposits?: number[];     // Montos de micro-depósitos (opcional)
}
```

### Transaction DTOs

#### CreateTransactionDto

```typescript
class CreateTransactionDto {
  paymentId: string;          // UUID del pago asociado (requerido)
  userId: string;             // UUID del usuario (requerido)
  amount: number;             // Monto, max 2 decimales (requerido)
  currency?: Currency;        // Moneda, default: USD (opcional)
  type: TransactionType;      // Tipo de transacción (requerido)
  status?: TransactionStatus; // Estado, default: PENDING (opcional)
  description?: string;       // Descripción, max 500 caracteres (opcional)
  metadata?: object;          // Metadata adicional (opcional)
}
```

#### QueryTransactionsDto

```typescript
class QueryTransactionsDto {
  page?: number;              // Página, default: 1 (opcional)
  limit?: number;             // Límite, 1-100, default: 20 (opcional)
  paymentId?: string;         // Filtrar por pago (opcional)
  userId?: string;            // Filtrar por usuario (opcional)
  type?: TransactionType;     // Filtrar por tipo (opcional)
  status?: TransactionStatus; // Filtrar por estado (opcional)
  startDate?: Date;           // Fecha de inicio (opcional)
  endDate?: Date;             // Fecha de fin (opcional)
  sortBy?: string;            // Campo para ordenar, default: createdAt (opcional)
  sortOrder?: 'asc' | 'desc'; // Dirección del orden, default: desc (opcional)
}
```

### Refund DTOs

#### CreateRefundDto

```typescript
class CreateRefundDto {
  paymentId: string;        // UUID del pago a reembolsar (requerido)
  userId: string;           // UUID del usuario (requerido)
  amount?: number;          // Monto a reembolsar si es parcial, positivo (opcional)
  reason?: RefundReason;    // Razón del reembolso, default: REQUESTED_BY_CUSTOMER (opcional)
  notes?: string;           // Notas adicionales, max 1000 caracteres (opcional)
  metadata?: object;        // Metadata adicional (opcional)
}
```

#### QueryRefundsDto

```typescript
class QueryRefundsDto {
  page?: number;              // Página, default: 1 (opcional)
  limit?: number;             // Límite, 1-100, default: 20 (opcional)
  paymentId?: string;         // Filtrar por pago (opcional)
  userId?: string;            // Filtrar por usuario (opcional)
  status?: RefundStatus;      // Filtrar por estado (opcional)
  reason?: RefundReason;      // Filtrar por razón (opcional)
  sortBy?: string;            // Campo para ordenar, default: createdAt (opcional)
  sortOrder?: 'asc' | 'desc'; // Dirección del orden, default: desc (opcional)
}
```

#### ProcessRefundDto

```typescript
class ProcessRefundDto {
  refundId: string;       // UUID del reembolso (requerido)
  notifyUser?: boolean;   // Notificar al usuario, default: true (opcional)
}
```

### Checkout DTOs

#### CreateCheckoutSessionDto

```typescript
class CreateCheckoutSessionDto {
  userId: string;           // UUID del usuario (requerido)
  items: CheckoutItemDto[]; // Items del carrito (requerido)
  successUrl?: string;      // URL de éxito (opcional)
  cancelUrl?: string;       // URL de cancelación (opcional)
  couponCode?: string;      // Código de cupón, max 50 caracteres (opcional)
  metadata?: object;        // Metadata adicional (opcional)
}
```

#### CheckoutItemDto

```typescript
class CheckoutItemDto {
  priceId: string;  // ID del producto/plan, min 1 caracter (requerido)
  quantity: number; // Cantidad, 1-99 (requerido)
}
```

### Webhook DTOs

#### StripeWebhookDto

```typescript
class StripeWebhookDto {
  type: string;       // Tipo de evento de Stripe (requerido)
  data: {
    object: object;                  // Datos del objeto
    previous_attributes?: object;    // Atributos anteriores
  };
  id: string;         // ID del evento (requerido)
  created: number;    // Timestamp del evento (requerido)
}
```

### Statistics DTOs

#### PaymentStatsQueryDto

```typescript
class PaymentStatsQueryDto {
  startDate: Date;               // Fecha de inicio (requerido)
  endDate: Date;                 // Fecha de fin (requerido)
  userId?: string;               // Filtrar por usuario (opcional)
  groupBy?: 'day' | 'week' | 'month'; // Agrupar por periodo, default: day (opcional)
  currency?: Currency;           // Filtrar por moneda (opcional)
}
```

### Payout DTOs

#### CreatePayoutDto

```typescript
class CreatePayoutDto {
  userId: string;                    // UUID del usuario (requerido)
  amount: number;                    // Monto del pago, positivo (requerido)
  currency?: Currency;               // Moneda, default: USD (opcional)
  destinationPaymentMethodId?: string; // UUID del método de pago destino (opcional)
  description?: string;              // Descripción, max 500 caracteres (opcional)
  metadata?: object;                 // Metadata adicional (opcional)
}
```

### Bulk Operations DTOs

#### BulkCancelPaymentsDto

```typescript
class BulkCancelPaymentsDto {
  paymentIds: string[];   // Array de UUIDs de pagos a cancelar (requerido)
  reason: string;         // Razón de cancelación, 10-500 caracteres (requerido)
  autoRefund?: boolean;   // Reembolsar automáticamente, default: false (opcional)
}
```

#### BulkProcessRefundsDto

```typescript
class BulkProcessRefundsDto {
  refundIds: string[];    // Array de UUIDs de reembolsos a procesar (requerido)
  notifyUsers?: boolean;  // Notificar a usuarios, default: true (opcional)
}
```

### Dispute DTOs

#### CreateDisputeDto

```typescript
class CreateDisputeDto {
  paymentId: string;   // UUID del pago en disputa (requerido)
  reason: string;      // Razón de la disputa, 10-1000 caracteres (requerido)
  evidence?: string;   // Evidencia, max 5000 caracteres (opcional)
  metadata?: object;   // Metadata adicional (opcional)
}
```

#### RespondToDisputeDto

```typescript
class RespondToDisputeDto {
  disputeId: string;            // ID de la disputa (requerido)
  response: string;             // Respuesta a la disputa, 10-5000 caracteres (requerido)
  evidenceDocuments?: string[]; // URLs de documentos de evidencia (opcional)
  acceptDispute?: boolean;      // Aceptar disputa y reembolsar, default: false (opcional)
}
```

### Billing Address DTOs

#### BillingAddressDto

```typescript
class BillingAddressDto {
  name: string;           // Nombre completo, 2-255 caracteres (requerido)
  company?: string;       // Empresa, max 255 caracteres (opcional)
  addressLine1: string;   // Línea de dirección 1, 5-255 caracteres (requerido)
  addressLine2?: string;  // Línea de dirección 2, max 255 caracteres (opcional)
  city: string;           // Ciudad, 2-100 caracteres (requerido)
  state?: string;         // Estado/Provincia, max 100 caracteres (opcional)
  postalCode: string;     // Código postal, 3-20 caracteres (requerido)
  country: string;        // País (código ISO 2 letras) (requerido)
  phone?: string;         // Teléfono, max 20 caracteres (opcional)
  email?: string;         // Email, max 255 caracteres (opcional)
}
```

### Subscription Payment DTOs

#### UpdateSubscriptionPaymentMethodDto

```typescript
class UpdateSubscriptionPaymentMethodDto {
  subscriptionId: string;   // UUID de la suscripción (requerido)
  paymentMethodId: string;  // UUID del nuevo método de pago (requerido)
}
```

#### RetrySubscriptionPaymentDto

```typescript
class RetrySubscriptionPaymentDto {
  subscriptionId: string;    // UUID de la suscripción (requerido)
  paymentMethodId?: string;  // UUID del método de pago alternativo (opcional)
}
```

### Invoice DTOs

#### PayInvoiceDto

```typescript
class PayInvoiceDto {
  invoiceId: string;         // UUID de la factura (requerido)
  paymentMethodId?: string;  // UUID del método de pago (opcional)
  amount?: number;           // Monto a pagar para pagos parciales (opcional)
}
```

### Coupon DTOs

#### ApplyCouponDto

```typescript
class ApplyCouponDto {
  couponCode: string;       // Código del cupón, 3-50 caracteres (requerido)
  paymentId?: string;       // UUID del pago (opcional)
  subscriptionId?: string;  // UUID de la suscripción (opcional)
}
```

#### RemoveCouponDto

```typescript
class RemoveCouponDto {
  paymentId?: string;       // UUID del pago (opcional)
  subscriptionId?: string;  // UUID de la suscripción (opcional)
}
```

---

## API Endpoints

### Payment Endpoints

#### Crear Pago

```http
POST /payments
Authorization: Bearer {token}
```

**Body:**
```json
{
  "userId": "uuid",
  "amount": 9.99,
  "currency": "USD",
  "paymentMethod": "card",
  "paymentType": "subscription",
  "description": "Suscripción Premium mensual",
  "paymentMethodId": "uuid"
}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "amount": 9.99,
  "currency": "USD",
  "status": "pending",
  "paymentMethod": "card",
  "paymentType": "subscription",
  "description": "Suscripción Premium mensual",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### Procesar Pago

```http
POST /payments/process
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentId": "uuid",
  "stripePaymentMethodId": "pm_xxx",
  "capture": true,
  "savePaymentMethod": true
}
```

#### Confirmar Pago (3D Secure)

```http
POST /payments/confirm
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentId": "uuid",
  "stripePaymentIntentId": "pi_xxx"
}
```

#### Capturar Pago Autorizado (Admin)

```http
POST /payments/capture
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "paymentId": "uuid",
  "amount": 9.99
}
```

#### Obtener Mis Pagos

```http
GET /payments/me?page=1&limit=20&status=completed
Authorization: Bearer {token}
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página (default: 1) |
| limit | number | Límite por página (default: 20) |
| status | enum | Filtrar por estado |
| paymentType | enum | Filtrar por tipo |
| startDate | date | Fecha de inicio |
| endDate | date | Fecha de fin |

#### Obtener Todos los Pagos (Admin)

```http
GET /payments?page=1&limit=50&userId=uuid
Authorization: Bearer {admin_token}
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Límite por página |
| userId | string | Filtrar por usuario |
| status | enum | Filtrar por estado |
| paymentType | enum | Filtrar por tipo |
| paymentMethod | enum | Filtrar por método |
| startDate | date | Fecha de inicio |
| endDate | date | Fecha de fin |
| minAmount | number | Monto mínimo |
| maxAmount | number | Monto máximo |
| sortBy | string | Campo para ordenar |
| sortOrder | string | asc o desc |

#### Obtener Pago por ID

```http
GET /payments/:id
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "subscriptionId": "uuid",
  "amount": 9.99,
  "currency": "USD",
  "status": "completed",
  "paymentMethod": "card",
  "paymentType": "subscription",
  "stripePaymentId": "pi_xxx",
  "description": "Suscripción Premium mensual",
  "metadata": {},
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:31:00Z"
}
```

#### Cancelar Pago

```http
POST /payments/:id/cancel
Authorization: Bearer {token}
```

**Body:**
```json
{
  "reason": "El cliente solicitó la cancelación antes del procesamiento",
  "autoRefund": true
}
```

#### Reintentar Pago Fallido

```http
POST /payments/:id/retry
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentMethodId": "uuid",
  "stripePaymentMethodId": "pm_xxx"
}
```

#### Cancelar Pagos en Lote (Admin)

```http
POST /payments/bulk/cancel
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "paymentIds": ["uuid1", "uuid2", "uuid3"],
  "reason": "Cancelación masiva por error de sistema",
  "autoRefund": true
}
```

**Response:**
```json
{
  "processed": 3,
  "successful": 2,
  "failed": 1,
  "results": [
    { "id": "uuid1", "status": "cancelled" },
    { "id": "uuid2", "status": "cancelled" },
    { "id": "uuid3", "error": "Already cancelled" }
  ]
}
```

---

### Payment Method Endpoints

#### Agregar Método de Pago

```http
POST /payments/methods
Authorization: Bearer {token}
```

**Body:**
```json
{
  "userId": "uuid",
  "type": "card",
  "brand": "visa",
  "lastFour": "4242",
  "expMonth": 12,
  "expYear": 2026,
  "holderName": "John Doe",
  "isDefault": true,
  "stripePaymentMethodId": "pm_xxx"
}
```

#### Agregar Tarjeta

```http
POST /payments/methods/card
Authorization: Bearer {token}
```

**Body:**
```json
{
  "userId": "uuid",
  "stripeToken": "tok_xxx",
  "holderName": "John Doe",
  "isDefault": true
}
```

#### Obtener Mis Métodos de Pago

```http
GET /payments/methods/me?type=card&isDefault=true
Authorization: Bearer {token}
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "userId": "uuid",
      "type": "card",
      "brand": "visa",
      "lastFour": "4242",
      "expMonth": 12,
      "expYear": 2026,
      "holderName": "John Doe",
      "isDefault": true,
      "isVerified": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

#### Obtener Método de Pago por ID

```http
GET /payments/methods/:id
Authorization: Bearer {token}
```

#### Actualizar Método de Pago

```http
PUT /payments/methods/:id
Authorization: Bearer {token}
```

**Body:**
```json
{
  "holderName": "Jane Doe",
  "isDefault": false
}
```

#### Establecer Método como Predeterminado

```http
POST /payments/methods/:id/default
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentMethodId": "uuid"
}
```

#### Verificar Método de Pago

```http
POST /payments/methods/:id/verify
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentMethodId": "uuid",
  "microDeposits": [0.32, 0.45]
}
```

#### Eliminar Método de Pago

```http
DELETE /payments/methods/:id
Authorization: Bearer {token}
```

---

### Transaction Endpoints

#### Obtener Mis Transacciones

```http
GET /payments/transactions/me?page=1&limit=20
Authorization: Bearer {token}
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Límite por página |
| type | enum | Tipo de transacción |
| status | enum | Estado |
| startDate | date | Fecha de inicio |
| endDate | date | Fecha de fin |

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "paymentId": "uuid",
      "userId": "uuid",
      "amount": 9.99,
      "currency": "USD",
      "type": "charge",
      "status": "completed",
      "description": "Pago de suscripción",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "pages": 3
  }
}
```

#### Obtener Todas las Transacciones (Admin)

```http
GET /payments/transactions?userId=uuid&type=charge
Authorization: Bearer {admin_token}
```

---

### Refund Endpoints

#### Crear Solicitud de Reembolso

```http
POST /payments/refunds
Authorization: Bearer {token}
```

**Body:**
```json
{
  "paymentId": "uuid",
  "userId": "uuid",
  "amount": 9.99,
  "reason": "requested_by_customer",
  "notes": "El cliente no pudo acceder al contenido"
}
```

**Response:**
```json
{
  "id": "uuid",
  "paymentId": "uuid",
  "userId": "uuid",
  "amount": 9.99,
  "reason": "requested_by_customer",
  "status": "pending",
  "notes": "El cliente no pudo acceder al contenido",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### Procesar Reembolso (Admin)

```http
POST /payments/refunds/:id/process
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "refundId": "uuid",
  "notifyUser": true
}
```

#### Obtener Mis Reembolsos

```http
GET /payments/refunds/me?status=succeeded
Authorization: Bearer {token}
```

#### Obtener Todos los Reembolsos (Admin)

```http
GET /payments/refunds?status=pending&page=1
Authorization: Bearer {admin_token}
```

#### Obtener Reembolso por ID

```http
GET /payments/refunds/:id
Authorization: Bearer {token}
```

#### Procesar Reembolsos en Lote (Admin)

```http
POST /payments/refunds/bulk/process
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "refundIds": ["uuid1", "uuid2", "uuid3"],
  "notifyUsers": true
}
```

---

### Checkout Endpoints

#### Crear Sesión de Checkout

```http
POST /payments/checkout/sessions
Authorization: Bearer {token}
```

**Body:**
```json
{
  "userId": "uuid",
  "items": [
    {
      "priceId": "price_xxx",
      "quantity": 1
    }
  ],
  "successUrl": "https://example.com/success",
  "cancelUrl": "https://example.com/cancel",
  "couponCode": "SAVE20"
}
```

**Response:**
```json
{
  "sessionId": "cs_xxx",
  "url": "https://checkout.stripe.com/pay/cs_xxx",
  "expiresAt": "2024-01-15T11:30:00Z"
}
```

---

### Webhook Endpoints

#### Stripe Webhook Handler

```http
POST /payments/webhooks/stripe
Stripe-Signature: {signature}
```

**Eventos soportados:**
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `charge.refunded`
- `charge.dispute.created`
- `customer.subscription.updated`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

**Response:**
```json
{
  "received": true
}
```

---

### Statistics Endpoints

#### Obtener Estadísticas de Pagos (Admin)

```http
GET /payments/stats?startDate=2024-01-01&endDate=2024-01-31&groupBy=day
Authorization: Bearer {admin_token}
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| startDate | date | Fecha de inicio (requerido) |
| endDate | date | Fecha de fin (requerido) |
| userId | string | Filtrar por usuario |
| groupBy | enum | day, week, month (default: day) |
| currency | enum | Filtrar por moneda |

**Response:**
```json
{
  "summary": {
    "totalRevenue": 15000.00,
    "totalPayments": 1500,
    "successfulPayments": 1450,
    "failedPayments": 50,
    "refundedAmount": 500.00,
    "averagePayment": 10.34
  },
  "breakdown": [
    {
      "date": "2024-01-01",
      "revenue": 500.00,
      "payments": 50,
      "refunds": 20.00
    },
    {
      "date": "2024-01-02",
      "revenue": 550.00,
      "payments": 55,
      "refunds": 15.00
    }
  ],
  "byPaymentType": {
    "subscription": 12000.00,
    "purchase": 2500.00,
    "rental": 500.00
  },
  "byPaymentMethod": {
    "card": 14000.00,
    "paypal": 1000.00
  }
}
```

#### Obtener Mi Resumen de Pagos

```http
GET /payments/summary/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "totalSpent": 99.90,
  "totalPayments": 10,
  "activeSubscriptions": 1,
  "lastPaymentDate": "2024-01-15T10:30:00Z",
  "preferredPaymentMethod": {
    "id": "uuid",
    "type": "card",
    "brand": "visa",
    "lastFour": "4242"
  }
}
```

#### Obtener Resumen de Usuario (Admin)

```http
GET /payments/summary/:userId
Authorization: Bearer {admin_token}
```

---

## Ejemplos de Uso

### Flujo Completo de Pago con Tarjeta

```bash
# 1. Agregar tarjeta del usuario
curl -X POST http://localhost:3000/payments/methods/card \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid",
    "stripeToken": "tok_visa",
    "holderName": "John Doe",
    "isDefault": true
  }'

# 2. Crear el pago
curl -X POST http://localhost:3000/payments \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid",
    "amount": 9.99,
    "currency": "USD",
    "paymentMethod": "card",
    "paymentType": "subscription",
    "paymentMethodId": "method-uuid",
    "description": "Suscripción Premium mensual"
  }'

# 3. Procesar el pago
curl -X POST http://localhost:3000/payments/process \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "payment-uuid",
    "capture": true
  }'
```

### Flujo de Reembolso

```bash
# 1. Usuario solicita reembolso
curl -X POST http://localhost:3000/payments/refunds \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "payment-uuid",
    "userId": "user-uuid",
    "reason": "requested_by_customer",
    "notes": "No pude acceder al contenido"
  }'

# 2. Admin procesa el reembolso
curl -X POST http://localhost:3000/payments/refunds/refund-uuid/process \
  -H "Authorization: Bearer {admin_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "refundId": "refund-uuid",
    "notifyUser": true
  }'
```

### Checkout Session

```bash
curl -X POST http://localhost:3000/payments/checkout/sessions \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid",
    "items": [
      {
        "priceId": "price_premium_monthly",
        "quantity": 1
      }
    ],
    "successUrl": "https://myapp.com/payment/success",
    "cancelUrl": "https://myapp.com/payment/cancel",
    "couponCode": "WELCOME20"
  }'
```

---

## Diagramas de Flujo

### Flujo de Procesamiento de Pago

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│   Create    │────▶│   Process   │
│   Request   │     │   Payment   │     │   Payment   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┴───────────────────────────┐
                    │                                                       │
                    ▼                                                       ▼
           ┌────────────────┐                                    ┌─────────────────┐
           │  Direct Charge │                                    │  Requires 3DS   │
           │  (No 3DS)      │                                    │  Authentication │
           └───────┬────────┘                                    └────────┬────────┘
                   │                                                      │
                   ▼                                                      ▼
           ┌────────────────┐                                    ┌────────────────┐
           │   Completed    │                                    │  Client-side   │
           │   Payment      │                                    │  3DS Auth      │
           └───────┬────────┘                                    └────────┬───────┘
                   │                                                      │
                   │                                                      ▼
                   │                                             ┌────────────────┐
                   │                                             │    Confirm     │
                   │                                             │    Payment     │
                   │                                             └────────┬───────┘
                   │                                                      │
                   ▼                                                      ▼
           ┌──────────────────────────────────────────────────────────────────┐
           │                        Transaction Created                        │
           │                        Webhook Triggered                          │
           │                        User Notified                              │
           └──────────────────────────────────────────────────────────────────┘
```

### Flujo de Reembolso

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    User      │────▶│   Create     │────▶│   Pending    │
│   Request    │     │   Refund     │     │   Refund     │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                  │
                                                  ▼
                                          ┌──────────────┐
                                          │    Admin     │
                                          │   Reviews    │
                                          └──────┬───────┘
                                                 │
                    ┌────────────────────────────┼────────────────────────────┐
                    │                            │                            │
                    ▼                            ▼                            ▼
           ┌──────────────┐            ┌──────────────┐            ┌──────────────┐
           │   Approved   │            │   Rejected   │            │   Partial    │
           │   (Full)     │            │              │            │   Refund     │
           └──────┬───────┘            └──────┬───────┘            └──────┬───────┘
                  │                           │                           │
                  ▼                           ▼                           ▼
           ┌──────────────┐            ┌──────────────┐            ┌──────────────┐
           │   Process    │            │   Notify     │            │   Process    │
           │   via Stripe │            │   User       │            │   via Stripe │
           └──────┬───────┘            └──────────────┘            └──────┬───────┘
                  │                                                       │
                  ▼                                                       ▼
           ┌──────────────────────────────────────────────────────────────────┐
           │                        Refund Completed                           │
           │                     Payment Status Updated                        │
           │                        User Notified                              │
           └──────────────────────────────────────────────────────────────────┘
```

### Flujo de Webhooks de Stripe

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Stripe    │────▶│   Webhook    │────▶│   Validate   │
│    Event     │     │   Endpoint   │     │   Signature  │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                  │
                                                  ▼
                                          ┌──────────────┐
                                          │    Route     │
                                          │   by Type    │
                                          └──────┬───────┘
                                                 │
       ┌─────────────────┬───────────────────────┼───────────────────────┬─────────────────┐
       │                 │                       │                       │                 │
       ▼                 ▼                       ▼                       ▼                 ▼
┌─────────────┐  ┌─────────────┐       ┌─────────────┐       ┌─────────────┐  ┌─────────────┐
│  payment_   │  │  charge.    │       │  charge.    │       │  invoice.   │  │  customer.  │
│  intent.*   │  │  refunded   │       │  dispute    │       │  payment_*  │  │  sub.*      │
└──────┬──────┘  └──────┬──────┘       └──────┬──────┘       └──────┬──────┘  └──────┬──────┘
       │                │                     │                     │                │
       ▼                ▼                     ▼                     ▼                ▼
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                             Update Local Database                                         │
│                             Trigger Notifications                                         │
│                             Update Subscription Status                                    │
│                             Log Transaction                                               │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### Arquitectura del Módulo

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                              Payment Module                                     │
├────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                          PaymentController                               │   │
│  │                                                                          │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐            │   │
│  │  │  Payments  │ │  Methods   │ │  Refunds   │ │ Checkout   │            │   │
│  │  │  Endpoints │ │  Endpoints │ │  Endpoints │ │ Endpoints  │            │   │
│  │  └────────────┘ └────────────┘ └────────────┘ └────────────┘            │   │
│  │                                                                          │   │
│  │  ┌────────────┐ ┌────────────┐ ┌────────────┐                           │   │
│  │  │ Webhooks   │ │   Stats    │ │ Transactions│                          │   │
│  │  │ Endpoints  │ │  Endpoints │ │  Endpoints  │                          │   │
│  │  └────────────┘ └────────────┘ └────────────┘                           │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│                                     ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           PaymentService                                 │   │
│  │                                                                          │   │
│  │  • createPayment()         • processPayment()       • confirmPayment()  │   │
│  │  • capturePayment()        • cancelPayment()        • retryPayment()    │   │
│  │  • createRefund()          • processRefund()        • createCheckout()  │   │
│  │  • handleWebhook()         • getPaymentStats()      • getSummary()      │   │
│  │  • addPaymentMethod()      • verifyPaymentMethod()  • setDefault()      │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│               ┌─────────────────────┼─────────────────────┐                    │
│               │                     │                     │                    │
│               ▼                     ▼                     ▼                    │
│  ┌─────────────────────┐  ┌─────────────────┐  ┌─────────────────────┐        │
│  │  Stripe Service     │  │   Database      │  │  Notification       │        │
│  │                     │  │   (Prisma)      │  │  Service            │        │
│  │  • PaymentIntents   │  │                 │  │                     │        │
│  │  • Customers        │  │  • Payments     │  │  • Email receipts   │        │
│  │  • PaymentMethods   │  │  • Methods      │  │  • Status updates   │        │
│  │  • Refunds          │  │  • Transactions │  │  • Failure alerts   │        │
│  │  • Checkout         │  │  • Refunds      │  │                     │        │
│  └─────────────────────┘  └─────────────────┘  └─────────────────────┘        │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## Estados de Pago

```
             ┌──────────────────────────────────────────────────────────────┐
             │                                                              │
             ▼                                                              │
      ┌─────────────┐                                                       │
      │   PENDING   │◀──────────────────────────────────────────────────────┘
      └──────┬──────┘
             │
             │ Process
             ▼
      ┌─────────────┐
      │ PROCESSING  │
      └──────┬──────┘
             │
             ├───────────────────────────────────────┐
             │                                       │
             ▼                                       ▼
      ┌─────────────────┐                   ┌──────────────┐
      │ REQUIRES_ACTION │                   │ REQUIRES_    │
      │ (3DS Required)  │                   │ CAPTURE      │
      └────────┬────────┘                   └──────┬───────┘
               │                                   │
               │ Confirm                           │ Capture
               ▼                                   ▼
       ┌────────────────────────────────────────────────────┐
       │                                                    │
       │              ┌─────────────┐                       │
       └─────────────▶│  COMPLETED  │◀──────────────────────┘
                      └──────┬──────┘
                             │
                             │ Refund
                             ▼
                      ┌─────────────┐
                      │  REFUNDED   │
                      └─────────────┘

             ┌─────────────┐        ┌─────────────┐
             │   FAILED    │        │  CANCELLED  │
             └─────────────┘        └─────────────┘
                   ▲                       ▲
                   │                       │
                   └───────────────────────┘
                         (From any state)
```

---

## Integración con Stripe

### Configuración de Webhooks

Los siguientes eventos deben configurarse en el Dashboard de Stripe:

| Evento | Descripción |
|--------|-------------|
| `payment_intent.succeeded` | Pago completado exitosamente |
| `payment_intent.payment_failed` | Pago fallido |
| `payment_intent.requires_action` | Requiere autenticación 3DS |
| `charge.refunded` | Cargo reembolsado |
| `charge.dispute.created` | Disputa abierta |
| `charge.dispute.closed` | Disputa cerrada |
| `customer.subscription.created` | Suscripción creada |
| `customer.subscription.updated` | Suscripción actualizada |
| `customer.subscription.deleted` | Suscripción cancelada |
| `invoice.payment_succeeded` | Factura pagada |
| `invoice.payment_failed` | Pago de factura fallido |

### Manejo de 3D Secure

```typescript
// El frontend debe manejar el estado requires_action
if (payment.status === 'requires_action') {
  const { error } = await stripe.confirmCardPayment(
    payment.stripeClientSecret,
    {
      payment_method: payment.stripePaymentMethodId
    }
  );
  
  if (!error) {
    // Confirmar en el backend
    await api.post('/payments/confirm', {
      paymentId: payment.id,
      stripePaymentIntentId: payment.stripePaymentIntentId
    });
  }
}
```

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| `PAYMENT_NOT_FOUND` | Pago no encontrado |
| `PAYMENT_ALREADY_PROCESSED` | El pago ya fue procesado |
| `PAYMENT_ALREADY_CANCELLED` | El pago ya fue cancelado |
| `PAYMENT_METHOD_NOT_FOUND` | Método de pago no encontrado |
| `PAYMENT_METHOD_INVALID` | Método de pago inválido |
| `PAYMENT_METHOD_EXPIRED` | Tarjeta expirada |
| `INSUFFICIENT_FUNDS` | Fondos insuficientes |
| `CARD_DECLINED` | Tarjeta rechazada |
| `REFUND_AMOUNT_EXCEEDS_PAYMENT` | Monto de reembolso excede el pago |
| `REFUND_ALREADY_PROCESSED` | Reembolso ya procesado |
| `INVALID_CURRENCY` | Moneda no soportada |
| `STRIPE_ERROR` | Error de comunicación con Stripe |
| `WEBHOOK_SIGNATURE_INVALID` | Firma de webhook inválida |
| `CHECKOUT_SESSION_EXPIRED` | Sesión de checkout expirada |

---

## Consideraciones de Seguridad

1. **Nunca almacenar números de tarjeta completos** - Solo los últimos 4 dígitos
2. **Validar firmas de webhooks** - Siempre verificar `Stripe-Signature`
3. **Usar HTTPS** - Todas las comunicaciones deben ser encriptadas
4. **Tokenización** - Usar Stripe.js para tokenizar tarjetas en el frontend
5. **PCI Compliance** - Delegar el manejo de datos sensibles a Stripe
6. **Idempotencia** - Usar claves de idempotencia para prevenir duplicados
7. **Logs seguros** - No registrar datos sensibles de pago
