# Email Module

Módulo de gestión de emails transaccionales, notificaciones y newsletters para la plataforma OTT. Proporciona funcionalidades completas para el envío de emails, seguimiento de entregas, gestión de plantillas, webhooks de proveedores y análisis de métricas.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### EmailEntity

```typescript
interface EmailEntity {
  id: string;
  userId?: string;
  toAddress: string;
  fromAddress: string;
  subject: string;
  bodyText?: string;
  bodyHtml?: string;
  emailType: EmailType;
  status: EmailStatus;
  priority: EmailPriority;
  
  // Delivery tracking
  sentAt?: Date;
  deliveredAt?: Date;
  openedAt?: Date;
  clickedAt?: Date;
  failedAt?: Date;
  
  // Error/bounce info
  errorMessage?: string;
  bounceType?: BounceType;
  
  // Provider info
  provider?: EmailProvider;
  externalId?: string;
  
  // Metadata
  metadata: Record<string, any>;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

### EmailTemplateEntity

```typescript
interface EmailTemplateEntity {
  id: string;
  name: string;                        // Clave única de la plantilla
  subject: string;                     // Asunto del email
  htmlContent: string;                 // Contenido HTML con variables {{name}}
  textContent?: string;                // Contenido texto plano
  description?: string;                // Descripción de la plantilla
  category?: string;                   // Categoría (transactional, marketing, etc)
  version: number;                     // Versión de la plantilla
  isActive: boolean;                   // ¿Está activa?
  variables: string[];                 // Variables extraídas del contenido
  createdAt: Date;
  updatedAt: Date;
}
```

### EmailAttachment

```typescript
interface EmailAttachment {
  filename: string;                    // Nombre del archivo
  content?: string;                    // Contenido en base64
  path?: string;                       // Ruta del archivo en servidor
  contentType?: string;                // MIME type
  cid?: string;                        // Content ID para inline attachments
}
```

### EmailStats

```typescript
interface EmailStats {
  period: {
    start: Date;
    end: Date;
  };
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  totalFailed: number;
  totalBounced: number;
  deliveryRate: number;                // Porcentaje de entregados
  openRate: number;                    // Porcentaje de abiertos
  clickRate: number;                   // Porcentaje de clicks
  bounceRate: number;                  // Porcentaje de rebotes
  typeBreakdown: Record<EmailType, number>;
  providerBreakdown: Record<EmailProvider, number>;
}
```

### NewsletterContentBlock

```typescript
interface NewsletterContentBlock {
  type: string;                        // article, image, video, cta, etc
  title: string;
  content?: string;
  imageUrl?: string;
  linkUrl?: string;
  linkText?: string;
}
```

### NotificationDigestItem

```typescript
interface NotificationDigestItem {
  title: string;
  message: string;
  url?: string;
  icon?: string;
  timestamp?: Date;
}
```

---

## Enums

### EmailType

| Valor | Descripción |
|-------|-------------|
| `WELCOME` | Email de bienvenida |
| `PASSWORD_RESET` | Reseteo de contraseña |
| `EMAIL_VERIFICATION` | Verificación de email |
| `NOTIFICATION` | Notificación individual |
| `NOTIFICATION_DIGEST` | Resumen de notificaciones |
| `NEWSLETTER` | Newsletter/boletín |
| `SUBSCRIPTION_CONFIRMATION` | Confirmación de suscripción |
| `SUBSCRIPTION_CANCELLED` | Cancelación de suscripción |
| `PAYMENT_CONFIRMATION` | Confirmación de pago |
| `PAYMENT_FAILED` | Pago fallido |
| `ACCOUNT_SUSPENDED` | Cuenta suspendida |
| `ACCOUNT_REACTIVATED` | Cuenta reactivada |
| `TWO_FACTOR_CODE` | Código 2FA |
| `SECURITY_ALERT` | Alerta de seguridad |
| `NEW_DEVICE_LOGIN` | Login desde nuevo dispositivo |
| `CHANNEL_UPDATE` | Actualización de canal |
| `VIDEO_PUBLISHED` | Video publicado |
| `COMMENT_REPLY` | Respuesta a comentario |
| `NEW_FOLLOWER` | Nuevo seguidor |
| `CUSTOM` | Email personalizado |

### EmailStatus

| Valor | Descripción |
|-------|-------------|
| `QUEUED` | En cola para enviar |
| `SENDING` | Enviándose |
| `SENT` | Enviado exitosamente |
| `FAILED` | Fallo en el envío |
| `BOUNCED` | Rebotado |

### EmailPriority

| Valor | Descripción |
|-------|-------------|
| `LOW` | Baja prioridad |
| `NORMAL` | Prioridad normal |
| `HIGH` | Alta prioridad |
| `CRITICAL` | Prioridad crítica |

### EmailProvider

| Valor | Descripción |
|-------|-------------|
| `SMTP` | SMTP genérico |
| `SENDGRID` | SendGrid |
| `AWS_SES` | Amazon SES |
| `MAILGUN` | Mailgun |
| `POSTMARK` | Postmark |

### BounceType

| Valor | Descripción |
|-------|-------------|
| `HARD` | Rebote permanente (email inválido) |
| `SOFT` | Rebote temporal (buzón lleno, servidor caído) |
| `COMPLAINT` | Queja de spam |
| `UNDETERMINED` | Tipo indeterminado |

---

## DTOs

### Send DTOs

#### SendEmailDto

```typescript
class SendEmailDto {
  @IsEmail({}, { each: true })
  to: string | string[];               // Destinatario(s)

  @IsOptional()
  @IsEmail({}, { each: true })
  cc?: string | string[];              // Con copia

  @IsOptional()
  @IsEmail({}, { each: true })
  bcc?: string | string[];             // Con copia oculta

  @IsString()
  @MaxLength(255)
  subject: string;                     // Asunto

  @IsOptional()
  @IsString()
  template?: string;                   // Plantilla a usar

  @IsOptional()
  @IsObject()
  context?: Record<string, any>;       // Variables de la plantilla

  @IsOptional()
  @IsString()
  html?: string;                       // HTML directo (sin plantilla)

  @IsOptional()
  @IsString()
  text?: string;                       // Texto plano

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMaxSize(10)
  attachments?: EmailAttachmentDto[];  // Adjuntos (máx 10)

  @IsOptional()
  @IsEnum(EmailPriority)
  priority?: EmailPriority;            // Prioridad

  @IsOptional()
  @IsEmail()
  replyTo?: string;                    // Reply-to personalizado

  @IsOptional()
  @IsObject()
  headers?: Record<string, string>;    // Headers personalizados

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;      // Metadata para tracking
}
```

#### SendWelcomeEmailDto

```typescript
class SendWelcomeEmailDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  @MaxLength(100)
  name: string;                        // Nombre del usuario

  @IsOptional()
  @IsUrl()
  verificationUrl?: string;            // URL de verificación

  @IsOptional()
  @IsString()
  verificationToken?: string;          // Token de verificación

  @IsOptional()
  @IsString()
  @MaxLength(5)
  language?: string;                   // Idioma preferido (es, en, etc)
}
```

#### SendPasswordResetEmailDto

```typescript
class SendPasswordResetEmailDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsUrl()
  resetUrl: string;                    // URL de reseteo

  @IsOptional()
  @IsString()
  expiresIn?: string;                  // Tiempo de expiración (ej: "1 hour")

  @IsOptional()
  @IsString()
  ipAddress?: string;                  // IP del solicitante

  @IsOptional()
  @IsString()
  userAgent?: string;                  // User agent del solicitante
}
```

#### SendEmailVerificationDto

```typescript
class SendEmailVerificationDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email a verificar

  @IsString()
  name: string;                        // Nombre del usuario

  @IsUrl()
  verificationUrl: string;             // URL de verificación

  @IsOptional()
  @IsString()
  expiresIn?: string;                  // Tiempo de expiración
}
```

#### SendNotificationEmailDto

```typescript
class SendNotificationEmailDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsString()
  @MaxLength(255)
  title: string;                       // Título de la notificación

  @IsString()
  message: string;                     // Mensaje de la notificación

  @IsOptional()
  @IsUrl()
  actionUrl?: string;                  // URL de acción

  @IsOptional()
  @IsString()
  @MaxLength(50)
  actionText?: string;                 // Texto del botón de acción

  @IsOptional()
  @IsUrl()
  iconUrl?: string;                    // URL del ícono

  @IsOptional()
  @IsString()
  notificationType?: string;           // Tipo para styling
}
```

#### SendNotificationDigestDto

```typescript
class SendNotificationDigestDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsString()
  period: string;                      // Período del digest (daily, weekly)

  @IsArray()
  @ValidateNested({ each: true })
  notifications: NotificationDigestItem[]; // Notificaciones del digest

  @IsOptional()
  @IsUrl()
  settingsUrl?: string;                // URL de configuración
}
```

#### SendNewsletterDto

```typescript
class SendNewsletterDto {
  @IsString()
  @MaxLength(255)
  subject: string;                     // Asunto del newsletter

  @IsString()
  headline: string;                    // Título principal

  @IsOptional()
  @IsString()
  @MaxLength(150)
  preheader?: string;                  // Texto de preheader

  @IsArray()
  @ValidateNested({ each: true })
  contentBlocks: NewsletterContentBlock[]; // Bloques de contenido

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  targetUserIds?: string[];            // IDs de usuarios objetivo

  @IsOptional()
  @IsString()
  segment?: string;                    // Segmento de usuarios

  @IsOptional()
  scheduledAt?: Date;                  // Programar envío

  @IsOptional()
  @IsString()
  campaignId?: string;                 // ID de campaña para tracking
}
```

#### SendSubscriptionConfirmationDto

```typescript
class SendSubscriptionConfirmationDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsString()
  planName: string;                    // Nombre del plan

  @IsNumber()
  @Min(0)
  price: number;                       // Precio

  @IsString()
  @MaxLength(3)
  currency: string;                    // Código de moneda (USD, EUR, etc)

  @IsString()
  billingCycle: string;                // Ciclo de facturación (monthly, yearly)

  @IsOptional()
  nextBillingDate?: Date;              // Próxima fecha de facturación

  @IsOptional()
  @IsUrl()
  invoiceUrl?: string;                 // URL de la factura
}
```

#### SendPaymentConfirmationDto

```typescript
class SendPaymentConfirmationDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsNumber()
  @Min(0)
  amount: number;                      // Monto del pago

  @IsString()
  @MaxLength(3)
  currency: string;                    // Código de moneda

  @IsString()
  transactionId: string;               // ID de la transacción

  @IsOptional()
  @IsString()
  paymentMethodLast4?: string;         // Últimos 4 dígitos del método de pago

  @IsOptional()
  @IsUrl()
  invoiceUrl?: string;                 // URL de la factura

  @IsOptional()
  @IsUrl()
  receiptUrl?: string;                 // URL del recibo
}
```

#### SendSecurityAlertDto

```typescript
class SendSecurityAlertDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsString()
  alertType: string;                   // Tipo de alerta (suspicious_login, etc)

  @IsString()
  message: string;                     // Mensaje de la alerta

  @IsOptional()
  @IsString()
  ipAddress?: string;                  // IP del evento

  @IsOptional()
  @IsString()
  location?: string;                   // Ubicación

  @IsOptional()
  @IsString()
  deviceInfo?: string;                 // Información del dispositivo

  @IsOptional()
  timestamp?: Date;                    // Momento del evento

  @IsOptional()
  @IsUrl()
  securitySettingsUrl?: string;        // URL de configuración de seguridad
}
```

#### SendTwoFactorCodeDto

```typescript
class SendTwoFactorCodeDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsEmail()
  email: string;                       // Email del usuario

  @IsString()
  name: string;                        // Nombre del usuario

  @IsString()
  @MinLength(4)
  @MaxLength(10)
  code: string;                        // Código 2FA

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(60)
  expiresInMinutes?: number;           // Expiración en minutos
}
```

#### SendBulkEmailDto

```typescript
class SendBulkEmailDto {
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMaxSize(1000)
  recipients: BulkEmailRecipientDto[]; // Destinatarios (máx 1000)

  @IsString()
  @MaxLength(255)
  subject: string;                     // Asunto

  @IsString()
  template: string;                    // Plantilla a usar

  @IsOptional()
  @IsObject()
  baseContext?: Record<string, any>;   // Contexto base

  @IsOptional()
  @IsEnum(EmailPriority)
  priority?: EmailPriority;            // Prioridad

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  batchSize?: number;                  // Tamaño de lote

  @IsOptional()
  @IsNumber()
  @Min(0)
  batchDelayMs?: number;               // Delay entre lotes

  @IsOptional()
  @IsString()
  campaignId?: string;                 // ID de campaña
}
```

### Query DTOs

#### QueryEmailsDto

```typescript
class QueryEmailsDto {
  @IsOptional()
  @IsUUID()
  userId?: string;                     // Filtrar por usuario

  @IsOptional()
  @IsEnum(EmailType)
  emailType?: EmailType;               // Filtrar por tipo

  @IsOptional()
  @IsString()
  status?: string;                     // Filtrar por estado

  @IsOptional()
  @IsEmail()
  toAddress?: string;                  // Filtrar por destinatario

  @IsOptional()
  fromDate?: Date;                     // Desde fecha

  @IsOptional()
  toDate?: Date;                       // Hasta fecha

  @IsOptional()
  @IsNumber()
  @Min(1)
  page?: number;                       // Página (default: 1)

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number;                      // Límite (default: 10)
}
```

### Update DTOs

#### MarkEmailDeliveredDto

```typescript
class MarkEmailDeliveredDto {
  @IsUUID()
  emailId: string;                     // ID del email

  @IsOptional()
  @IsString()
  externalId?: string;                 // ID externo del proveedor

  @IsOptional()
  deliveredAt?: Date;                  // Timestamp de entrega
}
```

#### MarkEmailOpenedDto

```typescript
class MarkEmailOpenedDto {
  @IsUUID()
  emailId: string;                     // ID del email

  @IsOptional()
  @IsString()
  ipAddress?: string;                  // IP del que abrió

  @IsOptional()
  @IsString()
  userAgent?: string;                  // User agent del que abrió

  @IsOptional()
  openedAt?: Date;                     // Timestamp de apertura
}
```

#### MarkEmailClickedDto

```typescript
class MarkEmailClickedDto {
  @IsUUID()
  emailId: string;                     // ID del email

  @IsOptional()
  @IsString()
  linkUrl?: string;                    // URL del link clickeado

  @IsOptional()
  @IsString()
  ipAddress?: string;                  // IP del que clickeó

  @IsOptional()
  clickedAt?: Date;                    // Timestamp del click
}
```

#### MarkEmailBouncedDto

```typescript
class MarkEmailBouncedDto {
  @IsUUID()
  emailId: string;                     // ID del email

  @IsEnum(BounceType)
  bounceType: BounceType;              // Tipo de rebote

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bounceReason?: string;               // Razón del rebote

  @IsOptional()
  bouncedAt?: Date;                    // Timestamp del rebote
}
```

#### RetryEmailDto

```typescript
class RetryEmailDto {
  @IsUUID()
  emailId: string;                     // ID del email a reintentar

  @IsOptional()
  @IsEnum(EmailPriority)
  priority?: EmailPriority;            // Sobreescribir prioridad

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(86400)
  delaySeconds?: number;               // Delay antes de reintentar (segundos)
}
```

#### CancelEmailDto

```typescript
class CancelEmailDto {
  @IsUUID()
  emailId: string;                     // ID del email a cancelar

  @IsOptional()
  @IsString()
  @MaxLength(255)
  reason?: string;                     // Razón de cancelación
}
```

#### UnsubscribeDto

```typescript
class UnsubscribeDto {
  @IsString()
  email: string;                       // Email a desuscribir

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  emailTypes?: string[];               // Tipos de email a desuscribir

  @IsOptional()
  @IsBoolean()
  unsubscribeAll?: boolean;            // Desuscribirse de todo

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;                     // Razón de desuscripción

  @IsOptional()
  @IsString()
  token?: string;                      // Token de desuscripción
}
```

---

## Endpoints REST

### Envío de Emails

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/emails/send` | Enviar email genérico | Admin |
| `POST` | `/emails/send/welcome` | Enviar email de bienvenida | Admin |
| `POST` | `/emails/send/password-reset` | Enviar email de reseteo de contraseña | Público |
| `POST` | `/emails/send/verification` | Enviar email de verificación | User, Admin |
| `POST` | `/emails/send/notification` | Enviar notificación por email | Admin |
| `POST` | `/emails/send/notification-digest` | Enviar digest de notificaciones | Admin |
| `POST` | `/emails/send/security-alert` | Enviar alerta de seguridad | Admin, SuperAdmin |
| `POST` | `/emails/send/two-factor-code` | Enviar código 2FA | Público |
| `POST` | `/emails/send/subscription-confirmation` | Confirmación de suscripción | Admin, SuperAdmin |
| `POST` | `/emails/send/payment-confirmation` | Confirmación de pago | Admin, SuperAdmin |

### Emails Masivos

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/emails/send/bulk` | Enviar email masivo | Admin |
| `POST` | `/emails/send/newsletter` | Enviar newsletter | Admin |

### Consulta de Emails

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/emails` | Listar emails | Admin |
| `GET` | `/emails/stats` | Obtener estadísticas | Admin |
| `GET` | `/emails/:id` | Obtener email por ID | Admin |

### Acciones de Email

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/emails/:id/retry` | Reintentar envío | Admin |
| `POST` | `/emails/:id/cancel` | Cancelar email en cola | Admin |

### Tracking

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/emails/track/open/:emailId` | Pixel de tracking de apertura | Público |
| `GET` | `/emails/track/click/:emailId` | Tracking de click con redirección | Público |

### Desuscripción

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/emails/unsubscribe/:token` | Página de desuscripción | Público |
| `POST` | `/emails/unsubscribe` | Procesar desuscripción | Público |

### Webhooks

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/emails/webhooks/sendgrid` | Webhook de SendGrid | Público |
| `POST` | `/emails/webhooks/aws-ses` | Webhook de AWS SES | Público |

### Admin - Actualización Manual

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `PUT` | `/emails/:id/delivered` | Marcar como entregado | Admin |
| `PUT` | `/emails/:id/bounced` | Marcar como rebotado | Admin |

---

## Ejemplos de Uso

### Envío de Emails Transaccionales

#### Email de Bienvenida

```bash
curl -X POST http://localhost:3000/emails/send/welcome \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "email": "newuser@example.com",
    "name": "John Doe",
    "verificationUrl": "https://app.example.com/verify?token=abc123",
    "language": "es"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "email-uuid",
    "status": "queued",
    "externalId": "sendgrid-message-id"
  },
  "message": "Email de bienvenida enviado"
}
```

#### Reseteo de Contraseña

```bash
curl -X POST http://localhost:3000/emails/send/password-reset \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "resetUrl": "https://app.example.com/reset-password?token=xyz789",
    "expiresIn": "1 hour",
    "ipAddress": "192.168.1.100",
    "userAgent": "Mozilla/5.0 ..."
  }'
```

#### Código 2FA

```bash
curl -X POST http://localhost:3000/emails/send/two-factor-code \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "code": "123456",
    "expiresInMinutes": 10
  }'
```

#### Notificación Individual

```bash
curl -X POST http://localhost:3000/emails/send/notification \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "title": "Nuevo comentario en tu video",
    "message": "Alguien comentó en tu video \"Amazing Content\"",
    "actionUrl": "https://app.example.com/videos/video-uuid/comments",
    "actionText": "Ver Comentario",
    "iconUrl": "https://cdn.example.com/icons/comment.png",
    "notificationType": "comment"
  }'
```

#### Alerta de Seguridad

```bash
curl -X POST http://localhost:3000/emails/send/security-alert \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "alertType": "suspicious_login",
    "message": "Detectamos un inicio de sesión inusual en tu cuenta",
    "ipAddress": "203.0.113.45",
    "location": "Mumbai, India",
    "deviceInfo": "Chrome on Windows 10",
    "timestamp": "2026-01-15T14:30:00Z",
    "securitySettingsUrl": "https://app.example.com/settings/security"
  }'
```

### Confirmaciones de Pago y Suscripción

#### Confirmación de Suscripción

```bash
curl -X POST http://localhost:3000/emails/send/subscription-confirmation \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "planName": "Premium Monthly",
    "price": 9.99,
    "currency": "USD",
    "billingCycle": "monthly",
    "nextBillingDate": "2026-02-15T00:00:00Z",
    "invoiceUrl": "https://app.example.com/invoices/inv-123"
  }'
```

#### Confirmación de Pago

```bash
curl -X POST http://localhost:3000/emails/send/payment-confirmation \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "amount": 9.99,
    "currency": "USD",
    "transactionId": "txn_abc123xyz789",
    "paymentMethodLast4": "4242",
    "invoiceUrl": "https://app.example.com/invoices/inv-123",
    "receiptUrl": "https://app.example.com/receipts/rec-123"
  }'
```

### Emails Masivos y Newsletters

#### Envío Masivo

```bash
curl -X POST http://localhost:3000/emails/send/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "recipients": [
      {
        "email": "user1@example.com",
        "name": "User One",
        "context": { "favoriteGenre": "Action" }
      },
      {
        "email": "user2@example.com",
        "name": "User Two",
        "context": { "favoriteGenre": "Drama" }
      }
    ],
    "subject": "New releases in your favorite genre",
    "template": "new-releases",
    "baseContext": {
      "month": "January",
      "year": 2026
    },
    "priority": "normal",
    "batchSize": 50,
    "batchDelayMs": 1000,
    "campaignId": "campaign-jan-2026"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "queued": 2,
    "failed": 0,
    "batchCount": 1
  },
  "message": "2 emails enviados, 0 fallidos"
}
```

#### Newsletter

```bash
curl -X POST http://localhost:3000/emails/send/newsletter \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "subject": "Weekly Highlights - January 2026",
    "headline": "This Week in OTT",
    "preheader": "Dont miss these amazing new releases",
    "contentBlocks": [
      {
        "type": "article",
        "title": "New Premiere: The Adventure Begins",
        "content": "An epic journey awaits in our newest original series...",
        "imageUrl": "https://cdn.example.com/posters/adventure.jpg",
        "linkUrl": "https://app.example.com/watch/adventure",
        "linkText": "Watch Now"
      },
      {
        "type": "article",
        "title": "Behind the Scenes: Documentary Special",
        "content": "Get an exclusive look at how we make our content...",
        "imageUrl": "https://cdn.example.com/posters/behind-scenes.jpg",
        "linkUrl": "https://app.example.com/watch/behind-scenes",
        "linkText": "Learn More"
      }
    ],
    "segment": "active-subscribers",
    "campaignId": "newsletter-week-3-2026"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "recipientCount": 15000,
    "scheduledFor": null,
    "campaignId": "newsletter-week-3-2026"
  },
  "message": "Newsletter enviado a 15000 destinatarios"
}
```

### Consulta y Estadísticas

#### Listar Emails

```bash
curl -X GET "http://localhost:3000/emails?userId=user-uuid&status=sent&page=1&limit=20" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "email-uuid-1",
      "toAddress": "user@example.com",
      "subject": "Welcome to OTT Platform",
      "emailType": "welcome",
      "status": "sent",
      "sentAt": "2026-01-15T10:00:00Z",
      "deliveredAt": "2026-01-15T10:00:05Z",
      "openedAt": "2026-01-15T10:15:23Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

#### Obtener Estadísticas

```bash
curl -X GET "http://localhost:3000/emails/stats?startDate=2026-01-01&endDate=2026-01-31" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "period": {
      "start": "2026-01-01T00:00:00Z",
      "end": "2026-01-31T23:59:59Z"
    },
    "totalSent": 50000,
    "totalDelivered": 48500,
    "totalOpened": 32000,
    "totalClicked": 8500,
    "totalFailed": 500,
    "totalBounced": 1000,
    "deliveryRate": 0.97,
    "openRate": 0.66,
    "clickRate": 0.265,
    "bounceRate": 0.02,
    "typeBreakdown": {
      "welcome": 5000,
      "notification": 20000,
      "newsletter": 15000,
      "password_reset": 3000,
      "payment_confirmation": 7000
    },
    "providerBreakdown": {
      "sendgrid": 35000,
      "aws_ses": 15000
    }
  }
}
```

#### Obtener Email Individual

```bash
curl -X GET http://localhost:3000/emails/{email-id} \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "email-uuid",
    "userId": "user-uuid",
    "toAddress": "user@example.com",
    "fromAddress": "noreply@example.com",
    "subject": "Welcome to OTT Platform",
    "emailType": "welcome",
    "status": "sent",
    "priority": "normal",
    "sentAt": "2026-01-15T10:00:00Z",
    "deliveredAt": "2026-01-15T10:00:05Z",
    "openedAt": "2026-01-15T10:15:23Z",
    "clickedAt": "2026-01-15T10:20:45Z",
    "provider": "sendgrid",
    "externalId": "sg-msg-abc123",
    "metadata": {
      "openTracking": {
        "ipAddress": "192.168.1.100",
        "userAgent": "Mozilla/5.0...",
        "timestamp": "2026-01-15T10:15:23Z"
      },
      "clicks": [
        {
          "linkUrl": "https://app.example.com/verify",
          "ipAddress": "192.168.1.100",
          "timestamp": "2026-01-15T10:20:45Z"
        }
      ]
    },
    "createdAt": "2026-01-15T09:59:50Z",
    "updatedAt": "2026-01-15T10:20:45Z"
  }
}
```

### Acciones sobre Emails

#### Reintentar Envío

```bash
curl -X POST http://localhost:3000/emails/{email-id}/retry \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "delaySeconds": 300
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "emailId": "email-uuid",
    "status": "queued",
    "scheduledFor": "2026-01-15T10:35:00Z"
  },
  "message": "Email reenviado"
}
```

#### Cancelar Email

```bash
curl -X POST http://localhost:3000/emails/{email-id}/cancel \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "User requested cancellation"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Email cancelado"
}
```

### Tracking

#### Pixel de Apertura (GET)

```html
<!-- Embebido en el email HTML -->
<img src="https://api.example.com/emails/track/open/email-uuid" 
     width="1" height="1" alt="" />
```

El endpoint automáticamente:
1. Registra la apertura en la base de datos
2. Retorna un GIF transparente de 1x1 pixel

#### Tracking de Click (GET)

```html
<!-- Link modificado en el email -->
<a href="https://api.example.com/emails/track/click/email-uuid?url=https://app.example.com/video">
  Watch Video
</a>
```

El endpoint automáticamente:
1. Registra el click en la base de datos
2. Redirige al usuario a la URL destino

### Desuscripción

#### Acceder a Página de Desuscripción

```bash
# El usuario accede vía link en el email
GET https://api.example.com/emails/unsubscribe/{base64-encoded-email}
```

Retorna una página HTML con formulario de desuscripción.

#### Procesar Desuscripción

```bash
curl -X POST http://localhost:3000/emails/unsubscribe \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "unsubscribeAll": false,
    "emailTypes": ["newsletter", "notification_digest"],
    "reason": "Too many emails"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Te has desuscrito exitosamente"
}
```

### Webhooks de Proveedores

#### SendGrid Webhook

```bash
# SendGrid envía eventos automáticamente
POST http://localhost:3000/emails/webhooks/sendgrid
Content-Type: application/json

[
  {
    "event": "delivered",
    "email": "user@example.com",
    "timestamp": 1642248000,
    "sg_message_id": "abc123xyz"
  },
  {
    "event": "open",
    "email": "user@example.com",
    "timestamp": 1642248900,
    "sg_message_id": "abc123xyz",
    "useragent": "Mozilla/5.0...",
    "ip": "192.168.1.100"
  }
]
```

#### AWS SES Webhook

```bash
# AWS SES envía notificaciones SNS
POST http://localhost:3000/emails/webhooks/aws-ses
Content-Type: application/json

{
  "notificationType": "Bounce",
  "bounce": {
    "bounceType": "Permanent",
    "bounceSubType": "General",
    "bouncedRecipients": [
      {
        "emailAddress": "invalid@example.com",
        "status": "5.1.1"
      }
    ],
    "timestamp": "2026-01-15T10:00:00Z"
  },
  "mail": {
    "messageId": "abc123",
    "source": "noreply@example.com",
    "destination": ["invalid@example.com"],
    "timestamp": "2026-01-15T09:59:55Z"
  }
}
```

---

## Diagrama de Flujo

### Flujo de Envío de Email

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE ENVÍO DE EMAIL                               │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐               ┌──────────────────┐               ┌────────────┐
│   Cliente    │               │  EmailService    │               │   Queue    │
│  (API Call)  │               │                  │               │            │
└──────┬───────┘               └────────┬─────────┘               └─────┬──────┘
       │                                │                               │
       │  1. Send Email Request         │                               │
       ├───────────────────────────────►│                               │
       │     POST /emails/send          │                               │
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Validar DTO      │                     │
       │                       │ Verificar usuario│                     │
       │                       └────────┬─────────┘                     │
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Cargar template  │                     │
       │                       │ Renderizar HTML  │                     │
       │                       │ con contexto     │                     │
       │                       └────────┬─────────┘                     │
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Crear EmailEntity│                     │
       │                       │ status=QUEUED    │                     │
       │                       │ Guardar en DB    │                     │
       │                       └────────┬─────────┘                     │
       │                                │                               │
       │                                │  2. Add to Queue              │
       │                                ├──────────────────────────────►│
       │                                │                               │
       │  3. Email queued response      │                               │
       │◄───────────────────────────────┤                               │
       │                                │                               │
       │                                │                     ┌─────────▼────────┐
       │                                │                     │ Worker procesa   │
       │                                │                     │ cola              │
       │                                │                     └─────────┬────────┘
       │                                │                               │
       │                                │  4. Get next email            │
       │                                │◄──────────────────────────────┤
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Update status    │                     │
       │                       │ status=SENDING   │                     │
       │                       └────────┬─────────┘                     │
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Seleccionar      │                     │
       │                       │ proveedor        │                     │
       │                       │ (SendGrid/SES)   │                     │
       │                       └────────┬─────────┘                     │
       │                                │                               │
       │                                │  5. Send to provider          │
       │                                ├──────────────────────────────►
       │                                │                        Provider (SendGrid)
       │                                │                               │
       │                                │  6. Provider response         │
       │                                │◄──────────────────────────────┤
       │                                │     { id: "msg-abc123" }      │
       │                                │                               │
       │                       ┌────────▼─────────┐                     │
       │                       │ Update status    │                     │
       │                       │ status=SENT      │                     │
       │                       │ externalId       │                     │
       │                       │ sentAt=now()     │                     │
       │                       └──────────────────┘                     │
       │                                │                               │
```

### Flujo de Tracking de Email

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     FLUJO DE TRACKING DE EMAIL                               │
└─────────────────────────────────────────────────────────────────────────────┘

                           ┌────────────────────┐
                           │   Email Enviado    │
                           │   status=SENT      │
                           └─────────┬──────────┘
                                     │
                 ┌───────────────────┼───────────────────┐
                 ▼                   ▼                   ▼
         ┌──────────────┐    ┌──────────────┐   ┌──────────────┐
         │   DELIVERY   │    │     OPEN     │   │    BOUNCE    │
         └──────┬───────┘    └──────┬───────┘   └──────┬───────┘
                │                   │                   │
                │                   │                   │
      ┌─────────▼─────────┐  ┌──────▼──────┐   ┌──────▼──────┐
      │ Webhook Provider  │  │Usuario abre │   │Webhook      │
      │ "delivered"       │  │ email en    │   │Provider     │
      │                   │  │ cliente     │   │"bounce"     │
      └─────────┬─────────┘  └──────┬──────┘   └──────┬──────┘
                │                   │                   │
                │                   │                   │
      ┌─────────▼─────────┐  ┌──────▼──────┐   ┌──────▼──────┐
      │ POST /webhooks/   │  │GET /track/  │   │POST         │
      │   sendgrid        │  │  open/{id}  │   │/webhooks/   │
      │                   │  │             │   │  sendgrid   │
      └─────────┬─────────┘  └──────┬──────┘   └──────┬──────┘
                │                   │                   │
                │                   │                   │
      ┌─────────▼─────────┐  ┌──────▼──────┐   ┌──────▼──────┐
      │ markEmailDelivered│  │markEmailOpend│   │markEmailBoncd│
      │ deliveredAt=now() │  │openedAt=now()│   │status=BOUNCD│
      │                   │  │Save IP/UA    │   │bounceType   │
      └───────────────────┘  └──────┬──────┘   └─────────────┘
                                    │
                                    │ Usuario clickea link
                                    ▼
                             ┌──────────────┐
                             │GET /track/   │
                             │ click/{id}   │
                             │?url=destino  │
                             └──────┬───────┘
                                    │
                             ┌──────▼──────┐
                             │markEmailClckd│
                             │clickedAt=now│
                             │Save link/IP │
                             │Redirect URL │
                             └─────────────┘


ESTADOS FINALES:
┌────────────────────────────────────────────────────────┐
│ SENT → DELIVERED → OPENED → CLICKED  (Success)        │
│ SENT → BOUNCED                       (Permanent Fail) │
│ QUEUED → FAILED                      (Retriable)      │
└────────────────────────────────────────────────────────┘
```

### Arquitectura de Proveedores

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA DE PROVEEDORES                               │
└─────────────────────────────────────────────────────────────────────────────┘

                        ┌──────────────────┐
                        │  EmailService    │
                        │                  │
                        └────────┬─────────┘
                                 │
                                 │ selectProvider()
                                 │ based on:
                                 │ - priority
                                 │ - provider health
                                 │ - email type
                                 │
               ┌─────────────────┼─────────────────┐
               ▼                 ▼                 ▼
        ┌─────────────┐   ┌─────────────┐  ┌─────────────┐
        │  SendGrid   │   │   AWS SES   │  │   Mailgun   │
        │  Provider   │   │  Provider   │  │  Provider   │
        └──────┬──────┘   └──────┬──────┘  └──────┬──────┘
               │                 │                 │
               │ API Call        │ API Call        │ API Call
               ▼                 ▼                 ▼
        ┌─────────────┐   ┌─────────────┐  ┌─────────────┐
        │ SendGrid    │   │  Amazon     │  │  Mailgun    │
        │ Service     │   │  SES        │  │  Service    │
        └──────┬──────┘   └──────┬──────┘  └──────┬──────┘
               │                 │                 │
               │ Webhooks        │ SNS Notifs      │ Webhooks
               ▼                 ▼                 ▼
        ┌──────────────────────────────────────────────┐
        │        POST /emails/webhooks/*               │
        │        - delivered                           │
        │        - open                                │
        │        - click                               │
        │        - bounce                              │
        │        - complaint                           │
        └──────────────────────────────────────────────┘


FAILOVER STRATEGY:
┌────────────────────────────────────────────────────────┐
│ 1. Primary provider fails                              │
│ 2. Detect error type (rate limit, server error, etc)  │
│ 3. Switch to fallback provider                         │
│ 4. Retry with new provider                             │
│ 5. Update email.provider field                         │
└────────────────────────────────────────────────────────┘
```

### Flujo de Emails Masivos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    FLUJO DE EMAILS MASIVOS                                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│  Admin User  │                            │  BulkEmailService│
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  POST /emails/send/bulk                    │
       │  { recipients: [...1000 users] }           │
       ├────────────────────────────────────────────►
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Validar bulk     │
       │                                    │ (max 1000)       │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Dividir en lotes │
       │                                    │ batchSize=50     │
       │                                    │ = 20 batches     │
       │                                    └────────┬─────────┘
       │                                             │
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌────────────────┐           ┌────────────────┐
       │                    │ Batch 1        │  ...      │ Batch 20       │
       │                    │ Users 1-50     │           │ Users 951-1000 │
       │                    └────────┬───────┘           └────────┬───────┘
       │                             │                            │
       │                             │ Para cada user en batch:   │
       │                             │ 1. Render template         │
       │                             │ 2. Create EmailEntity      │
       │                             │ 3. Add to queue            │
       │                             │                            │
       │                             │ Delay: batchDelayMs        │
       │                             ▼                            ▼
       │                        [Queue] ──────► Worker ◄────── [Queue]
       │                                          │
       │                                          │ Process
       │                                          │ sequentially
       │                                          ▼
       │                                    Send to provider
       │                                             │
       │  Response: { queued: 1000, failed: 0 }     │
       │◄───────────────────────────────────────────┤
       │                                             │
```

---

## Configuración de Plantillas

### Variables en Plantillas

Las plantillas usan sintaxis Handlebars/Mustache:

```html
<!DOCTYPE html>
<html>
<head>
  <title>{{subject}}</title>
</head>
<body>
  <h1>Hi {{name}},</h1>
  <p>{{message}}</p>
  <a href="{{actionUrl}}">{{actionText}}</a>
</body>
</html>
```

### Plantillas Predefinidas

```typescript
const TEMPLATES = {
  welcome: {
    name: 'welcome',
    subject: 'Welcome to {{platformName}}',
    variables: ['name', 'verificationUrl', 'platformName'],
  },
  'password-reset': {
    name: 'password-reset',
    subject: 'Reset your password',
    variables: ['name', 'resetUrl', 'expiresIn'],
  },
  'two-factor': {
    name: 'two-factor',
    subject: 'Your verification code',
    variables: ['name', 'code', 'expiresInMinutes'],
  },
};
```

---

## Limitaciones y Mejores Prácticas

### Limitaciones

- **Adjuntos**: Máximo 10 por email
- **Tamaño de adjuntos**: Máximo 10MB total
- **Bulk emails**: Máximo 1000 destinatarios por llamada
- **Rate limiting**: Configurable por proveedor (default: 100 emails/minuto)
- **Reintentos**: Máximo 3 intentos para emails fallidos

### Mejores Prácticas

1. **Tracking de Aperturas**: Usar siempre el pixel de tracking embebido
2. **Links de Click**: Reemplazar todos los links con tracking URLs
3. **Desuscripción**: Incluir link de unsubscribe en todos los emails marketing
4. **Personalización**: Usar plantillas con variables en lugar de HTML estático
5. **Priorización**: Usar `CRITICAL` solo para 2FA y alertas de seguridad
6. **Webhooks**: Configurar webhooks de proveedores para tracking preciso
7. **Retry Logic**: Dejar que el sistema maneje los reintentos automáticamente

---

## Notas Técnicas

### Tracking de Apertura

El tracking de apertura usa un pixel invisible embebido en el HTML del email:

```html
<img src="https://api.example.com/emails/track/open/{{emailId}}" 
     width="1" height="1" alt="" style="display:none" />
```

### Tracking de Clicks

Todos los links en el email se reemplazan automáticamente:

```
Original: https://app.example.com/video
Tracked:  https://api.example.com/emails/track/click/{{emailId}}?url=https://app.example.com/video
```

### Seguridad

- Tokens de desuscripción usan base64 encoding (producción debe usar JWT)
- Webhooks de proveedores deben validar firma (SendGrid) o SNS signature (AWS)
- Rate limiting implementado para prevenir abuse

### Rendimiento

- Cola de emails procesada por workers separados
- Batch processing para envíos masivos
- Caché de plantillas renderizadas
- Conexión persistente con proveedores SMTP
