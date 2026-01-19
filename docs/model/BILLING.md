# Módulo de Facturación (Billing)

Este documento describe el sistema completo de facturación de la plataforma OTT, incluyendo facturas, pagos, métodos de pago, reembolsos y transacciones.

## Índice

- [Modelos de Datos](#modelos-de-datos)
- [Endpoints de Usuario](#endpoints-de-usuario)
- [Endpoints de Administración](#endpoints-de-administración)
- [DTOs](#dtos)
- [Enums](#enums)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Modelos de Datos

### Invoice (Factura)

| Campo           | Tipo          | Descripción                              |
| --------------- | ------------- | ---------------------------------------- |
| id              | UUID          | Identificador único de la factura        |
| invoiceNumber   | String        | Número de factura único                  |
| userId          | UUID          | ID del usuario                           |
| subscriptionId  | UUID?         | ID de la suscripción relacionada         |
| type            | InvoiceType   | Tipo de factura                          |
| status          | InvoiceStatus | Estado de la factura                     |
| currency        | String        | Moneda (ISO 4217, default: USD)          |
| subtotal        | Decimal       | Subtotal antes de descuentos e impuestos |
| discountAmount  | Decimal       | Monto del descuento                      |
| taxAmount       | Decimal       | Monto de impuestos                       |
| total           | Decimal       | Total de la factura                      |
| paidAmount      | Decimal       | Monto pagado                             |
| balanceDue      | Decimal       | Saldo pendiente                          |
| items           | Json          | Items de la factura (JSONB)              |
| taxRate         | Decimal       | Tasa de impuesto (%)                     |
| discountPercent | Decimal       | Porcentaje de descuento                  |
| issueDate       | DateTime      | Fecha de emisión                         |
| dueDate         | DateTime      | Fecha de vencimiento                     |
| paidAt          | DateTime?     | Fecha de pago                            |
| paymentMethod   | String?       | Método de pago utilizado                 |
| paymentId       | String?       | ID del pago                              |
| transactionId   | String?       | ID de la transacción                     |
| billingName     | String?       | Nombre para facturación                  |
| billingEmail    | String?       | Email de facturación                     |
| notes           | Text?         | Notas adicionales                        |
| metadata        | Json          | Metadata adicional                       |
| createdAt       | DateTime      | Fecha de creación                        |
| updatedAt       | DateTime      | Fecha de actualización                   |

### Payment (Pago)

| Campo           | Tipo              | Descripción                         |
| --------------- | ----------------- | ----------------------------------- |
| id              | UUID              | Identificador único del pago        |
| userId          | UUID              | ID del usuario                      |
| subscriptionId  | UUID?             | ID de la suscripción                |
| amount          | Decimal           | Monto del pago                      |
| currency        | String            | Moneda (default: USD)               |
| status          | PaymentStatus     | Estado del pago                     |
| paymentMethod   | PaymentMethodEnum | Método de pago utilizado            |
| paymentType     | PaymentType       | Tipo de pago                        |
| description     | Text?             | Descripción del pago                |
| stripePaymentId | String?           | ID del pago en Stripe               |
| metadata        | Json              | Metadata adicional                  |
| createdAt       | DateTime          | Fecha de creación                   |
| updatedAt       | DateTime          | Fecha de actualización              |

### PaymentMethod (Método de Pago)

| Campo                 | Tipo              | Descripción                    |
| --------------------- | ----------------- | ------------------------------ |
| id                    | UUID              | Identificador único            |
| userId                | UUID              | ID del usuario                 |
| type                  | PaymentMethodType | Tipo de método de pago         |
| brand                 | String?           | Marca de la tarjeta            |
| lastFour              | String?           | Últimos 4 dígitos              |
| expMonth              | Int?              | Mes de expiración              |
| expYear               | Int?              | Año de expiración              |
| holderName            | String?           | Nombre del titular             |
| isDefault             | Boolean           | Es método por defecto          |
| isVerified            | Boolean           | Está verificado                |
| stripePaymentMethodId | String?           | ID en Stripe                   |
| createdAt             | DateTime          | Fecha de creación              |
| updatedAt             | DateTime          | Fecha de actualización         |

### Refund (Reembolso)

| Campo          | Tipo         | Descripción                    |
| -------------- | ------------ | ------------------------------ |
| id             | UUID         | Identificador único            |
| paymentId      | String       | ID del pago original           |
| userId         | UUID         | ID del usuario                 |
| amount         | Decimal      | Monto a reembolsar             |
| currency       | String       | Moneda (default: USD)          |
| status         | RefundStatus | Estado del reembolso           |
| reason         | Text?        | Razón del reembolso            |
| notes          | Text?        | Notas adicionales              |
| stripeRefundId | String?      | ID del reembolso en Stripe     |
| createdAt      | DateTime     | Fecha de creación              |
| updatedAt      | DateTime     | Fecha de actualización         |

### Transaction (Transacción)

| Campo       | Tipo            | Descripción                    |
| ----------- | --------------- | ------------------------------ |
| id          | UUID            | Identificador único            |
| paymentId   | UUID            | ID del pago relacionado        |
| userId      | UUID            | ID del usuario                 |
| amount      | Decimal         | Monto de la transacción        |
| currency    | String          | Moneda (default: USD)          |
| type        | TransactionType | Tipo de transacción            |
| status      | String          | Estado de la transacción       |
| description | Text?           | Descripción                    |
| metadata    | Json            | Metadata adicional             |
| createdAt   | DateTime        | Fecha de creación              |

---

## Endpoints de Usuario

### Facturas del Usuario

**Base URL:** `/billing/invoices`

| Método | Endpoint                  | Descripción                    |
| ------ | ------------------------- | ------------------------------ |
| GET    | `/invoices`               | Obtener mis facturas           |
| GET    | `/invoices/:id`           | Obtener factura por ID         |
| GET    | `/invoices/number/:number`| Obtener factura por número     |

### Pagos del Usuario

**Base URL:** `/billing/payments`

| Método | Endpoint              | Descripción                    |
| ------ | --------------------- | ------------------------------ |
| GET    | `/payments`           | Obtener mis pagos              |
| GET    | `/payments/:id`       | Obtener pago por ID            |
| POST   | `/payments/:id/refund`| Solicitar reembolso            |

### Métodos de Pago del Usuario

**Base URL:** `/billing/payment-methods`

| Método | Endpoint                     | Descripción                    |
| ------ | ---------------------------- | ------------------------------ |
| GET    | `/payment-methods`           | Obtener mis métodos de pago    |
| POST   | `/payment-methods`           | Agregar método de pago         |
| GET    | `/payment-methods/:id`       | Obtener método por ID          |
| PATCH  | `/payment-methods/:id`       | Actualizar método de pago      |
| POST   | `/payment-methods/:id/set-default` | Establecer como default  |
| DELETE | `/payment-methods/:id`       | Eliminar método de pago        |

### Resumen de Facturación

**Base URL:** `/billing/summary`

| Método | Endpoint   | Descripción                    |
| ------ | ---------- | ------------------------------ |
| GET    | `/summary` | Obtener resumen de facturación |

---

## Endpoints de Administración

**Base URL:** `/admin/billing`  
**Roles:** ADMIN, SUPERADMIN

### Facturas (Admin)

| Método | Endpoint                     | Descripción                    |
| ------ | ---------------------------- | ------------------------------ |
| GET    | `/invoices`                  | Listar todas las facturas      |
| POST   | `/invoices`                  | Crear factura                  |
| GET    | `/invoices/:id`              | Obtener factura por ID         |
| PATCH  | `/invoices/:id`              | Actualizar factura             |
| POST   | `/invoices/:id/mark-paid`    | Marcar como pagada             |
| POST   | `/invoices/:id/cancel`       | Cancelar factura               |

### Pagos (Admin)

| Método | Endpoint                     | Descripción                    |
| ------ | ---------------------------- | ------------------------------ |
| GET    | `/payments`                  | Listar todos los pagos         |
| POST   | `/payments`                  | Crear pago                     |
| GET    | `/payments/:id`              | Obtener pago por ID            |
| POST   | `/payments/:id/complete`     | Completar pago                 |
| POST   | `/payments/:id/fail`         | Marcar pago como fallido       |
| POST   | `/payments/:id/refund`       | Crear reembolso                |

### Reembolsos (Admin)

| Método | Endpoint                     | Descripción                    |
| ------ | ---------------------------- | ------------------------------ |
| GET    | `/refunds`                   | Listar todos los reembolsos    |
| GET    | `/refunds/:id`               | Obtener reembolso por ID       |
| POST   | `/refunds/:id/process`       | Procesar reembolso             |

### Transacciones (Admin)

| Método | Endpoint              | Descripción                    |
| ------ | --------------------- | ------------------------------ |
| GET    | `/transactions`       | Listar todas las transacciones |
| GET    | `/transactions/:id`   | Obtener transacción por ID     |

### Estadísticas y Reportes (Admin)

| Método | Endpoint               | Descripción                        |
| ------ | ---------------------- | ---------------------------------- |
| GET    | `/stats`               | Obtener estadísticas de billing    |
| GET    | `/users/:userId/summary` | Resumen de billing de un usuario |

### Mantenimiento (Admin)

| Método | Endpoint                   | Descripción                            |
| ------ | -------------------------- | -------------------------------------- |
| POST   | `/check-overdue`           | Verificar facturas vencidas            |
| POST   | `/check-expiring-methods`  | Verificar métodos de pago por vencer   |

---

## DTOs

### CreateInvoiceDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  subscriptionId?: string;    // UUID de la suscripción
  type: InvoiceType;          // Tipo de factura (requerido)
  currency?: string;          // Moneda (default: USD)
  items: InvoiceItemDto[];    // Items de la factura (requerido)
  taxRate?: number;           // Tasa de impuesto (0-100, default: 0)
  discountPercent?: number;   // Descuento (0-100, default: 0)
  dueDate?: Date;             // Fecha de vencimiento
  billingName?: string;       // Nombre de facturación
  billingEmail?: string;      // Email de facturación
  notes?: string;             // Notas adicionales
  metadata?: object;          // Metadata adicional
}
```

### InvoiceItemDto

```typescript
{
  description: string;        // Descripción del item (requerido, 1-255)
  quantity: number;           // Cantidad (mín: 1)
  unitPrice: number;          // Precio unitario (mín: 0)
  amount?: number;            // Monto total del item
  productId?: string;         // ID del producto
  productType?: string;       // Tipo de producto
}
```

### QueryInvoicesDto

```typescript
{
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
  userId?: string;            // Filtrar por usuario
  subscriptionId?: string;    // Filtrar por suscripción
  status?: InvoiceStatus;     // Filtrar por estado
  type?: InvoiceType;         // Filtrar por tipo
  startDate?: Date;           // Fecha de inicio
  endDate?: Date;             // Fecha de fin
  minAmount?: number;         // Monto mínimo
  maxAmount?: number;         // Monto máximo
  sortBy?: string;            // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Dirección (default: desc)
}
```

### MarkInvoicePaidDto

```typescript
{
  paymentId: string;          // ID del pago (requerido)
  transactionId?: string;     // ID de la transacción
  paidAmount?: number;        // Monto pagado
  paidAt?: Date;              // Fecha de pago
  paymentMethod?: string;     // Método de pago utilizado
}
```

### CancelInvoiceDto

```typescript
{
  reason?: string;            // Razón de la cancelación
}
```

### CreatePaymentDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  subscriptionId?: string;    // UUID de la suscripción
  amount: number;             // Monto del pago (mín: 0.01)
  currency?: string;          // Moneda (default: USD)
  paymentMethod: PaymentMethodEnum; // Método de pago (requerido)
  paymentType: PaymentType;   // Tipo de pago (requerido)
  description?: string;       // Descripción del pago
  paymentMethodId?: string;   // ID del método de pago guardado
  metadata?: object;          // Metadata adicional
}
```

### QueryPaymentsDto

```typescript
{
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
  userId?: string;            // Filtrar por usuario
  subscriptionId?: string;    // Filtrar por suscripción
  status?: PaymentStatus;     // Filtrar por estado
  paymentType?: PaymentType;  // Filtrar por tipo
  paymentMethod?: PaymentMethodEnum; // Filtrar por método
  startDate?: Date;           // Fecha de inicio
  endDate?: Date;             // Fecha de fin
  sortBy?: string;            // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Dirección (default: desc)
}
```

### CompletePaymentDto

```typescript
{
  externalPaymentId: string;  // ID de pago externo (requerido)
  metadata?: object;          // Metadata adicional
}
```

### FailPaymentDto

```typescript
{
  failureReason: string;      // Razón del fallo (requerido)
  errorCode?: string;         // Código de error
  metadata?: object;          // Metadata adicional
}
```

### RefundPaymentDto

```typescript
{
  amount: number;             // Monto a reembolsar (mín: 0.01)
  reason?: string;            // Razón del reembolso
  isPartial?: boolean;        // Es reembolso parcial
}
```

### CreatePaymentMethodDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  type: PaymentMethodType;    // Tipo de método (requerido)
  brand?: string;             // Marca de tarjeta (max 50)
  lastFour?: string;          // Últimos 4 dígitos (exacto 4)
  expMonth?: number;          // Mes de expiración (1-12)
  expYear?: number;           // Año de expiración (2024-2099)
  holderName?: string;        // Nombre del titular (max 255)
  isDefault?: boolean;        // Es método por defecto (default: false)
  stripePaymentMethodId?: string; // ID en Stripe
}
```

### SetDefaultPaymentMethodDto

```typescript
{
  paymentMethodId: string;    // UUID del método de pago (requerido)
}
```

### CreateRefundDto

```typescript
{
  paymentId: string;          // ID del pago (requerido)
  userId: string;             // UUID del usuario (requerido)
  amount: number;             // Monto a reembolsar (mín: 0.01)
  currency?: string;          // Moneda (default: USD)
  reason?: string;            // Razón del reembolso
  notes?: string;             // Notas adicionales
}
```

### QueryRefundsDto

```typescript
{
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
  userId?: string;            // Filtrar por usuario
  paymentId?: string;         // Filtrar por pago
  status?: RefundStatus;      // Filtrar por estado
  sortBy?: string;            // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Dirección (default: desc)
}
```

### ProcessRefundDto

```typescript
{
  externalRefundId?: string;  // ID de reembolso externo
  metadata?: object;          // Metadata adicional
}
```

### CreateTransactionDto

```typescript
{
  paymentId: string;          // UUID del pago (requerido)
  userId: string;             // UUID del usuario (requerido)
  amount: number;             // Monto de la transacción
  currency?: string;          // Moneda (default: USD)
  type: TransactionType;      // Tipo de transacción (requerido)
  status: string;             // Estado (requerido)
  description?: string;       // Descripción
  metadata?: object;          // Metadata adicional
}
```

### QueryTransactionsDto

```typescript
{
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
  userId?: string;            // Filtrar por usuario
  paymentId?: string;         // Filtrar por pago
  type?: TransactionType;     // Filtrar por tipo
  startDate?: Date;           // Fecha de inicio
  endDate?: Date;             // Fecha de fin
  sortBy?: string;            // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Dirección (default: desc)
}
```

### BillingReportQueryDto

```typescript
{
  userId?: string;            // Filtrar por usuario
  startDate: Date;            // Fecha de inicio (requerido)
  endDate: Date;              // Fecha de fin (requerido)
  groupBy?: 'day' | 'week' | 'month'; // Agrupación (default: day)
}
```

### UpdateBillingSettingsDto

```typescript
{
  billingName?: string;       // Nombre para facturación (max 255)
  billingEmail?: string;      // Email de facturación
  addressLine1?: string;      // Dirección línea 1 (max 255)
  addressLine2?: string;      // Dirección línea 2 (max 255)
  city?: string;              // Ciudad (max 100)
  state?: string;             // Estado/Provincia (max 100)
  postalCode?: string;        // Código postal (max 20)
  country?: string;           // País (max 100)
  taxId?: string;             // NIF/RFC/Tax ID (max 50)
  preferredCurrency?: string; // Moneda preferida (3 chars)
}
```

---

## Enums

### InvoiceType

```typescript
enum InvoiceType {
  subscription = 'subscription', // Factura de suscripción
  ppv = 'ppv',                   // Pay-per-view
  one_time = 'one_time',         // Pago único
  recurring = 'recurring',       // Pago recurrente
  refund = 'refund',             // Nota de crédito
}
```

### InvoiceStatus

```typescript
enum InvoiceStatus {
  draft = 'draft',           // Borrador
  pending = 'pending',       // Pendiente de pago
  paid = 'paid',             // Pagada
  partial = 'partial',       // Parcialmente pagada
  overdue = 'overdue',       // Vencida
  cancelled = 'cancelled',   // Cancelada
  refunded = 'refunded',     // Reembolsada
}
```

### PaymentStatus

```typescript
enum PaymentStatus {
  pending = 'pending',       // Pendiente
  processing = 'processing', // Procesando
  completed = 'completed',   // Completado
  failed = 'failed',         // Fallido
  cancelled = 'cancelled',   // Cancelado
  refunded = 'refunded',     // Reembolsado
}
```

### PaymentMethodType

```typescript
enum PaymentMethodType {
  card = 'card',             // Tarjeta de crédito/débito
  paypal = 'paypal',         // PayPal
  bank_account = 'bank_account', // Cuenta bancaria
}
```

### PaymentMethodEnum

```typescript
enum PaymentMethodEnum {
  card = 'card',             // Tarjeta
  bank_transfer = 'bank_transfer', // Transferencia bancaria
  paypal = 'paypal',         // PayPal
  crypto = 'crypto',         // Criptomonedas
  wallet = 'wallet',         // Billetera digital
}
```

### PaymentType

```typescript
enum PaymentType {
  subscription = 'subscription', // Pago de suscripción
  purchase = 'purchase',         // Compra
  rental = 'rental',             // Alquiler
  tip = 'tip',                   // Propina
  refund = 'refund',             // Reembolso
}
```

### RefundStatus

```typescript
enum RefundStatus {
  pending = 'pending',       // Pendiente
  succeeded = 'succeeded',   // Exitoso
  failed = 'failed',         // Fallido
  canceled = 'canceled',     // Cancelado
}
```

### TransactionType

```typescript
enum TransactionType {
  charge = 'charge',         // Cargo
  refund = 'refund',         // Reembolso
  dispute = 'dispute',       // Disputa
}
```

---

## Ejemplos de Uso

### Obtener Mis Facturas

```bash
curl "http://localhost:3000/billing/invoices?status=pending&limit=10" \
  -H "Authorization: Bearer <token>"
```

### Obtener Factura por Número

```bash
curl http://localhost:3000/billing/invoices/number/INV-2024-0001 \
  -H "Authorization: Bearer <token>"
```

### Agregar Método de Pago

```bash
curl -X POST http://localhost:3000/billing/payment-methods \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "card",
    "brand": "Visa",
    "lastFour": "4242",
    "expMonth": 12,
    "expYear": 2026,
    "holderName": "John Doe",
    "isDefault": true
  }'
```

### Establecer Método de Pago por Defecto

```bash
curl -X POST http://localhost:3000/billing/payment-methods/method-uuid/set-default \
  -H "Authorization: Bearer <token>"
```

### Solicitar Reembolso

```bash
curl -X POST http://localhost:3000/billing/payments/payment-uuid/refund \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 9.99,
    "reason": "Service not as expected",
    "isPartial": false
  }'
```

### Obtener Resumen de Facturación

```bash
curl http://localhost:3000/billing/summary \
  -H "Authorization: Bearer <token>"
```

### Crear Factura (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/invoices \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "type": "subscription",
    "currency": "USD",
    "items": [
      {
        "description": "Monthly Premium Subscription",
        "quantity": 1,
        "unitPrice": 9.99
      }
    ],
    "taxRate": 10,
    "discountPercent": 0,
    "dueDate": "2024-02-01T00:00:00Z",
    "billingName": "John Doe",
    "billingEmail": "john@example.com"
  }'
```

### Marcar Factura como Pagada (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/invoices/invoice-uuid/mark-paid \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "payment-uuid-here",
    "transactionId": "tx-12345",
    "paidAmount": 10.99,
    "paymentMethod": "card"
  }'
```

### Cancelar Factura (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/invoices/invoice-uuid/cancel \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "reason": "Customer requested cancellation"
  }'
```

### Crear Pago (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/payments \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "amount": 9.99,
    "currency": "USD",
    "paymentMethod": "card",
    "paymentType": "subscription",
    "description": "Monthly subscription payment"
  }'
```

### Completar Pago (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/payments/payment-uuid/complete \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "externalPaymentId": "pi_3ABC123XYZ",
    "metadata": {
      "processor": "stripe",
      "receipt": "rcpt_123"
    }
  }'
```

### Marcar Pago como Fallido (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/payments/payment-uuid/fail \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "failureReason": "Card declined",
    "errorCode": "card_declined"
  }'
```

### Procesar Reembolso (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/refunds/refund-uuid/process \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "externalRefundId": "re_3ABC123XYZ"
  }'
```

### Obtener Estadísticas de Billing (Admin)

```bash
curl "http://localhost:3000/admin/billing/stats?startDate=2024-01-01&endDate=2024-01-31&groupBy=day" \
  -H "Authorization: Bearer <admin-token>"
```

### Obtener Resumen de Usuario (Admin)

```bash
curl http://localhost:3000/admin/billing/users/user-uuid/summary \
  -H "Authorization: Bearer <admin-token>"
```

### Verificar Facturas Vencidas (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/check-overdue \
  -H "Authorization: Bearer <admin-token>"
```

### Verificar Métodos de Pago por Vencer (Admin)

```bash
curl -X POST http://localhost:3000/admin/billing/check-expiring-methods \
  -H "Authorization: Bearer <admin-token>"
```

---

## Flujo de Facturación

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE FACTURACIÓN                              │
└─────────────────────────────────────────────────────────────────────────┘

1. CREACIÓN DE FACTURA
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Sistema/   │ -> │   Crear      │ -> │   Enviar     │
   │   Admin      │    │   Invoice    │    │   Email      │
   └──────────────┘    └──────────────┘    └──────────────┘

2. PROCESO DE PAGO
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Usuario    │ -> │   Procesar   │ -> │   Gateway    │
   │   Paga       │    │   Payment    │    │   (Stripe)   │
   └──────────────┘    └──────────────┘    └──────────────┘

3. CONFIRMACIÓN
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Webhook    │ -> │   Actualizar │ -> │   Marcar     │
   │   Gateway    │    │   Payment    │    │   Invoice    │
   └──────────────┘    └──────────────┘    └──────────────┘

4. REEMBOLSOS (si aplica)
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Solicitud  │ -> │   Revisar    │ -> │   Procesar   │
   │   Refund     │    │   (Admin)    │    │   Gateway    │
   └──────────────┘    └──────────────┘    └──────────────┘
```

---

## Integración con Stripe

El módulo de billing está diseñado para integrarse con Stripe:

| Concepto        | Campo en Modelo          | Stripe Equivalente       |
| --------------- | ------------------------ | ------------------------ |
| Método de Pago  | stripePaymentMethodId    | PaymentMethod            |
| Pago            | stripePaymentId          | PaymentIntent            |
| Reembolso       | stripeRefundId           | Refund                   |

---

## Notas Importantes

1. **Moneda**: Todas las cantidades están en la moneda especificada (default: USD)
2. **Decimales**: Los montos usan Decimal(10, 2) para precisión financiera
3. **Stripe**: El sistema está preparado para integración con Stripe
4. **Facturas Vencidas**: Usar `/check-overdue` para actualizar estados automáticamente
5. **Métodos Expirados**: Usar `/check-expiring-methods` para notificar usuarios
6. **Reembolsos**: Los reembolsos pasan por un proceso de aprobación
7. **Transacciones**: Cada pago genera transacciones para auditoría
8. **Webhooks**: Configurar webhooks de Stripe para actualizaciones en tiempo real
