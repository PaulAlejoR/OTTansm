# Subscription Module

## Descripción General

El módulo Subscription gestiona todas las suscripciones de la plataforma OTT, incluyendo suscripciones a canales (seguir creadores), planes de suscripción de la plataforma (premium, pro, etc.), gestión de períodos de prueba y preferencias de notificaciones. Integración completa con Stripe para pagos recurrentes.

## Características Principales

- **Suscripciones a Canales**: Seguir canales, tiers (free/basic/premium), notificaciones
- **Planes de Suscripción**: Planes de plataforma con características diferenciadas
- **Gestión de Ciclos**: Mensual, anual, de por vida
- **Períodos de Prueba**: Trials con conversión automática
- **Notificaciones**: Preferencias granulares por canal y globales
- **Pausar/Reanudar**: Flexibilidad para usuarios
- **Integración Stripe**: Pagos recurrentes y sincronización

---

## Enums

### ChannelSubscriptionTier

```typescript
enum ChannelSubscriptionTier {
  FREE = 'free',       // Suscripción gratuita (seguidor)
  BASIC = 'basic',     // Suscripción básica con beneficios
  PREMIUM = 'premium', // Suscripción premium con todos los beneficios
}
```

### SubscriptionTier

```typescript
enum SubscriptionTier {
  FREE = 'free',       // Plan gratuito
  BASIC = 'basic',     // Plan básico
  PREMIUM = 'premium', // Plan premium
  PRO = 'pro',         // Plan profesional
}
```

### SubscriptionStatus

```typescript
enum SubscriptionStatus {
  ACTIVE = 'active',       // Suscripción activa
  CANCELED = 'canceled',   // Cancelada
  PAST_DUE = 'past_due',   // Pago vencido
  UNPAID = 'unpaid',       // No pagada
  TRIALING = 'trialing',   // En período de prueba
  PAUSED = 'paused',       // Pausada
  EXPIRED = 'expired',     // Expirada
}
```

### BillingCycle

```typescript
enum BillingCycle {
  MONTHLY = 'monthly',   // Facturación mensual
  YEARLY = 'yearly',     // Facturación anual
  LIFETIME = 'lifetime', // Pago único de por vida
}
```

### BillingPeriod

```typescript
enum BillingPeriod {
  DAILY = 'daily',       // Diario
  WEEKLY = 'weekly',     // Semanal
  MONTHLY = 'monthly',   // Mensual
  QUARTERLY = 'quarterly', // Trimestral
  YEARLY = 'yearly',     // Anual
}
```

### PlanTier

```typescript
enum PlanTier {
  FREE = 'free',           // Tier gratuito
  BASIC = 'basic',         // Tier básico
  STANDARD = 'standard',   // Tier estándar
  PREMIUM = 'premium',     // Tier premium
  ENTERPRISE = 'enterprise', // Tier empresarial
}
```

### NotificationPreference

```typescript
enum NotificationPreference {
  ALL = 'all',                   // Todas las notificaciones
  VIDEOS_ONLY = 'videos_only',   // Solo videos nuevos
  STREAMS_ONLY = 'streams_only', // Solo streams en vivo
  IMPORTANT_ONLY = 'important_only', // Solo importantes
  NONE = 'none',                 // Sin notificaciones
}
```

### ContentType

```typescript
enum ContentType {
  VIDEO = 'video',       // Videos
  STREAM = 'stream',     // Streams en vivo
  POST = 'post',         // Posts
  COMMUNITY = 'community', // Publicaciones de comunidad
  ALL = 'all',           // Todo el contenido
}
```

---

## DTOs

### Channel Subscription DTOs

#### SubscribeToChannelDto

```typescript
class SubscribeToChannelDto {
  channelId: string;                      // UUID del canal (requerido)
  tier?: ChannelSubscriptionTier;         // Tier de suscripción, default: FREE (opcional)
  notificationsEnabled?: boolean;         // Habilitar notificaciones, default: true (opcional)
  enableNotifications?: boolean;          // Alias para notificaciones (opcional)
}
```

#### BulkSubscribeDto

```typescript
class BulkSubscribeDto {
  channelIds: string[];           // Array de UUIDs de canales, max 50 (requerido)
  notificationsEnabled?: boolean; // Habilitar notificaciones para todos, default: true (opcional)
  enableNotifications?: boolean;  // Alias (opcional)
}
```

#### QueryChannelSubscriptionsDto

```typescript
class QueryChannelSubscriptionsDto {
  page?: number;                          // Página, default: 1 (opcional)
  limit?: number;                         // Límite, 1-100, default: 20 (opcional)
  userId?: string;                        // Filtrar por usuario (opcional)
  channelId?: string;                     // Filtrar por canal (opcional)
  tier?: ChannelSubscriptionTier;         // Filtrar por tier (opcional)
  notificationsEnabled?: boolean;         // Con notificaciones activas (opcional)
  sortBy?: string;                        // Campo para ordenar, default: createdAt (opcional)
  sortOrder?: 'asc' | 'desc';             // Orden, default: desc (opcional)
}
```

#### UpdateChannelNotificationsDto

```typescript
class UpdateChannelNotificationsDto {
  notificationsEnabled: boolean;  // Habilitar/deshabilitar notificaciones (requerido)
}
```

#### UpgradeChannelSubscriptionDto

```typescript
class UpgradeChannelSubscriptionDto {
  tier: ChannelSubscriptionTier;  // Nuevo tier (requerido)
  paymentId?: string;             // ID de pago si aplica (opcional)
}
```

### Notification Preferences DTOs

#### SetNotificationPreferencesDto

```typescript
class SetNotificationPreferencesDto {
  channelId: string;                       // UUID del canal (requerido)
  preference: NotificationPreference;      // Preferencia de notificaciones (requerido)
  preferences?: {                          // Configuración detallada (opcional)
    newVideos?: boolean;
    liveStreams?: boolean;
    communityPosts?: boolean;
  };
  contentTypes?: ContentType[];            // Tipos de contenido a notificar (opcional)
  emailNotifications?: boolean;            // Notificaciones por email, default: false (opcional)
  pushNotifications?: boolean;             // Notificaciones push, default: true (opcional)
  quietHoursStart?: string;                // Inicio horario silencio (opcional)
  quietHoursEnd?: string;                  // Fin horario silencio (opcional)
}
```

#### UpdateGlobalNotificationPreferencesDto

```typescript
class UpdateGlobalNotificationPreferencesDto {
  globalEnabled?: boolean;           // Notificaciones habilitadas globalmente (opcional)
  emailEnabled?: boolean;            // Notificaciones por email (opcional)
  pushEnabled?: boolean;             // Notificaciones push (opcional)
  newVideoNotifications?: boolean;   // Notificaciones de nuevos videos (opcional)
  liveStreamNotifications?: boolean; // Notificaciones de streams (opcional)
  communityNotifications?: boolean;  // Notificaciones de comunidad (opcional)
  weeklyDigest?: boolean;            // Resumen semanal por email (opcional)
  quietHoursEnabled?: boolean;       // Horario de silencio habilitado (opcional)
  quietHoursStart?: string;          // Hora inicio silencio HH:mm (opcional)
  quietHoursEnd?: string;            // Hora fin silencio HH:mm (opcional)
}
```

### Subscription Plan DTOs

#### CreateSubscriptionPlanDto

```typescript
class CreateSubscriptionPlanDto {
  name: string;                    // Nombre del plan, 2-100 caracteres (requerido)
  slug: string;                    // Slug único, 2-100 caracteres (requerido)
  description?: string;            // Descripción, max 2000 caracteres (opcional)
  tier: PlanTier;                  // Tier del plan (requerido)
  priceMonthly?: number;           // Precio mensual (opcional)
  priceYearly?: number;            // Precio anual (opcional)
  priceLifetime?: number;          // Precio de por vida (opcional)
  currency?: string;               // Moneda, max 3 caracteres, default: USD (opcional)
  features?: string[];             // Lista de características (opcional)
  maxVideosPerMonth?: number;      // Máximo videos por mes (opcional)
  maxStorageGb?: number;           // Máximo almacenamiento en GB (opcional)
  maxVideoQuality?: string;        // Calidad máxima, max 20 caracteres (opcional)
  adFree?: boolean;                // Sin publicidad, default: false (opcional)
  offlineViewing?: boolean;        // Visualización offline, default: false (opcional)
  simultaneousStreams?: number;    // Streams simultáneos, 1-10, default: 1 (opcional)
  isActive?: boolean;              // Plan activo, default: true (opcional)
  isFeatured?: boolean;            // Plan destacado, default: false (opcional)
  sortOrder?: number;              // Orden de visualización, default: 0 (opcional)
  stripePriceIdMonthly?: string;   // ID precio Stripe mensual (opcional)
  stripePriceIdYearly?: string;    // ID precio Stripe anual (opcional)
  stripePriceId?: string;          // ID precio Stripe (alias) (opcional)
  stripeProductId?: string;        // ID producto Stripe (opcional)
}
```

#### UpdateSubscriptionPlanDto

```typescript
class UpdateSubscriptionPlanDto extends PartialType(
  OmitType(CreateSubscriptionPlanDto, ['slug'])
) {}
// Todos los campos de CreateSubscriptionPlanDto excepto slug, todos opcionales
```

#### QuerySubscriptionPlansDto

```typescript
class QuerySubscriptionPlansDto {
  activeOnly?: boolean;   // Solo activos, default: true (opcional)
  isActive?: boolean;     // Filtrar por estado (opcional)
  tier?: PlanTier;        // Filtrar por tier (opcional)
  featuredOnly?: boolean; // Solo destacados (opcional)
}
```

### User Subscription DTOs

#### CreateUserSubscriptionDto

```typescript
class CreateUserSubscriptionDto {
  planId: string;                   // UUID del plan (requerido)
  billingCycle?: BillingCycle;      // Ciclo de facturación, default: MONTHLY (opcional)
  stripeSubscriptionId?: string;    // ID suscripción Stripe (opcional)
  stripeCustomerId?: string;        // ID cliente Stripe (opcional)
  startTrial?: boolean;             // Iniciar con prueba, default: false (opcional)
  trialDays?: number;               // Días de prueba, 1-90, default: 7 (opcional)
  metadata?: object;                // Metadata adicional (opcional)
}
```

#### CancelSubscriptionDto

```typescript
class CancelSubscriptionDto {
  reason?: string;              // Razón de cancelación, max 1000 caracteres (opcional)
  cancelAtPeriodEnd?: boolean;  // Cancelar al final del período, default: true (opcional)
  feedback?: string;            // Feedback adicional, max 2000 caracteres (opcional)
}
```

#### PauseSubscriptionDto

```typescript
class PauseSubscriptionDto {
  pauseDays?: number;  // Duración pausa en días, 1-90, default: 30 (opcional)
  reason?: string;     // Razón de pausa, max 500 caracteres (opcional)
}
```

#### ResumeSubscriptionDto

```typescript
class ResumeSubscriptionDto {
  paymentId?: string;          // ID de pago (opcional)
  keepCurrentPeriod?: boolean; // Mantener período actual, default: false (opcional)
}
```

#### ChangeSubscriptionPlanDto

```typescript
class ChangeSubscriptionPlanDto {
  newPlanId: string;          // UUID del nuevo plan (requerido)
  applyImmediately?: boolean; // Aplicar inmediatamente, default: true (opcional)
  prorate?: boolean;          // Prorratear pago, default: true (opcional)
}
```

#### ExtendSubscriptionDto

```typescript
class ExtendSubscriptionDto {
  days: number;      // Días a extender, 1-365 (requerido)
  reason?: string;   // Razón de extensión, max 500 caracteres (opcional)
  isFree?: boolean;  // Es gratis (compensación), default: false (opcional)
}
```

### Trial Management DTOs

#### ExtendTrialDto

```typescript
class ExtendTrialDto {
  additionalDays: number;  // Días adicionales, 1-30 (requerido)
  reason?: string;         // Razón de extensión, max 300 caracteres (opcional)
}
```

#### ConvertTrialDto

```typescript
class ConvertTrialDto {
  paymentMethodId?: string;     // ID método de pago (opcional)
  billingCycle?: BillingCycle;  // Ciclo de facturación (opcional)
}
```

### Bulk Operations DTOs

#### BulkCancelSubscriptionsDto

```typescript
class BulkCancelSubscriptionsDto {
  subscriptionIds: string[];    // Array de UUIDs, max 100 (requerido)
  reason?: string;              // Razón de cancelación, max 500 caracteres (opcional)
  cancelAtPeriodEnd?: boolean;  // Cancelar al final del período, default: true (opcional)
}
```

#### BulkExtendSubscriptionsDto

```typescript
class BulkExtendSubscriptionsDto {
  subscriptionIds: string[];  // Array de UUIDs, max 100 (requerido)
  days: number;               // Días a extender, 1-365 (requerido)
  reason?: string;            // Razón de extensión, max 500 caracteres (opcional)
}
```

---

## API Endpoints

### Channel Subscription Endpoints

#### Suscribirse a un Canal

```http
POST /channels/:channelId/subscribe
Authorization: Bearer {token}
```

**Body:**
```json
{
  "tier": "free",
  "notificationsEnabled": true
}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "channelId": "uuid",
  "tier": "free",
  "notificationsEnabled": true,
  "subscribedAt": "2024-01-15T10:00:00Z"
}
```

#### Desuscribirse de un Canal

```http
DELETE /channels/:channelId/subscribe
Authorization: Bearer {token}
```

**Response:** `204 No Content`

#### Verificar Estado de Suscripción

```http
GET /channels/:channelId/subscription
Authorization: Bearer {token}
```

**Response:**
```json
{
  "isSubscribed": true
}
```

#### Actualizar Notificaciones del Canal

```http
PATCH /channels/:channelId/subscription/notifications
Authorization: Bearer {token}
```

**Body:**
```json
{
  "notificationsEnabled": false
}
```

#### Mejorar Tier de Suscripción al Canal

```http
PATCH /channels/:channelId/subscription/upgrade
Authorization: Bearer {token}
```

**Body:**
```json
{
  "tier": "premium",
  "paymentId": "payment-uuid"
}
```

#### Obtener Suscriptores del Canal (Creador)

```http
GET /channels/:channelId/subscribers?page=1&limit=50
Authorization: Bearer {token}
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user": {
        "id": "uuid",
        "username": "user123",
        "avatarUrl": "https://..."
      },
      "tier": "premium",
      "subscribedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1500,
    "pages": 30
  }
}
```

#### Obtener Estadísticas del Canal

```http
GET /channels/:channelId/stats
Authorization: Bearer {token}
```

**Response:**
```json
{
  "totalSubscribers": 15000,
  "freeSubscribers": 12000,
  "basicSubscribers": 2000,
  "premiumSubscribers": 1000,
  "subscribersToday": 50,
  "subscribersThisWeek": 300,
  "subscribersThisMonth": 1200,
  "growthRate": 8.5,
  "churnRate": 2.1
}
```

---

### User Subscription Endpoints

#### Obtener Mis Suscripciones a Canales

```http
GET /subscriptions/channels?page=1&limit=20
Authorization: Bearer {token}
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página |
| limit | number | Límite por página |
| tier | enum | Filtrar por tier |
| notificationsEnabled | boolean | Con notificaciones activas |
| sortBy | string | Campo para ordenar |
| sortOrder | string | asc o desc |

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "channel": {
        "id": "uuid",
        "name": "Tech Channel",
        "slug": "tech-channel",
        "avatarUrl": "https://...",
        "isVerified": true
      },
      "tier": "free",
      "notificationsEnabled": true,
      "subscribedAt": "2024-01-01T00:00:00Z"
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

#### Suscripción Masiva a Canales

```http
POST /subscriptions/channels/bulk
Authorization: Bearer {token}
```

**Body:**
```json
{
  "channelIds": ["uuid1", "uuid2", "uuid3"],
  "notificationsEnabled": true
}
```

**Response:**
```json
{
  "subscribed": 3,
  "alreadySubscribed": 0,
  "failed": 0,
  "results": [
    { "channelId": "uuid1", "status": "subscribed" },
    { "channelId": "uuid2", "status": "subscribed" },
    { "channelId": "uuid3", "status": "subscribed" }
  ]
}
```

#### Obtener Mi Suscripción de Plataforma

```http
GET /subscriptions/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "plan": {
    "id": "uuid",
    "name": "Premium",
    "slug": "premium",
    "tier": "premium",
    "features": [
      "Sin publicidad",
      "Visualización offline",
      "Calidad 4K"
    ]
  },
  "status": "active",
  "billingCycle": "monthly",
  "currentPeriodStart": "2024-01-01T00:00:00Z",
  "currentPeriodEnd": "2024-02-01T00:00:00Z",
  "cancelAtPeriodEnd": false,
  "trialEnd": null,
  "createdAt": "2023-06-15T10:00:00Z"
}
```

#### Crear Suscripción

```http
POST /subscriptions
Authorization: Bearer {token}
```

**Body:**
```json
{
  "planId": "uuid",
  "billingCycle": "monthly",
  "startTrial": true,
  "trialDays": 14
}
```

**Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "planId": "uuid",
  "status": "trialing",
  "billingCycle": "monthly",
  "trialEnd": "2024-01-29T10:00:00Z",
  "currentPeriodStart": "2024-01-15T10:00:00Z",
  "currentPeriodEnd": "2024-02-15T10:00:00Z",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

#### Cancelar Suscripción

```http
POST /subscriptions/:id/cancel
Authorization: Bearer {token}
```

**Body:**
```json
{
  "reason": "Too expensive",
  "cancelAtPeriodEnd": true,
  "feedback": "Great service but I need to reduce expenses"
}
```

**Response:**
```json
{
  "id": "uuid",
  "status": "active",
  "cancelAtPeriodEnd": true,
  "canceledAt": "2024-01-15T10:00:00Z",
  "currentPeriodEnd": "2024-02-01T00:00:00Z"
}
```

#### Pausar Suscripción

```http
POST /subscriptions/:id/pause
Authorization: Bearer {token}
```

**Body:**
```json
{
  "pauseDays": 30,
  "reason": "Traveling abroad"
}
```

**Response:**
```json
{
  "id": "uuid",
  "status": "paused",
  "pausedAt": "2024-01-15T10:00:00Z",
  "resumesAt": "2024-02-14T10:00:00Z"
}
```

#### Reanudar Suscripción

```http
POST /subscriptions/:id/resume
Authorization: Bearer {token}
```

**Body:**
```json
{
  "keepCurrentPeriod": false
}
```

#### Cambiar Plan de Suscripción

```http
POST /subscriptions/:id/change-plan
Authorization: Bearer {token}
```

**Body:**
```json
{
  "newPlanId": "uuid",
  "applyImmediately": true,
  "prorate": true
}
```

**Response:**
```json
{
  "id": "uuid",
  "previousPlan": {
    "id": "uuid",
    "name": "Basic"
  },
  "newPlan": {
    "id": "uuid",
    "name": "Premium"
  },
  "effectiveDate": "2024-01-15T10:00:00Z",
  "proratedAmount": 5.00,
  "status": "active"
}
```

---

### Subscription Plans Endpoints (Público)

#### Obtener Todos los Planes

```http
GET /plans?activeOnly=true&featuredOnly=false
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| activeOnly | boolean | Solo planes activos (default: true) |
| tier | enum | Filtrar por tier |
| featuredOnly | boolean | Solo destacados |

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Free",
      "slug": "free",
      "tier": "free",
      "description": "Plan gratuito con funciones básicas",
      "priceMonthly": 0,
      "priceYearly": 0,
      "currency": "USD",
      "features": [
        "Acceso a contenido gratuito",
        "Calidad hasta 720p",
        "Con publicidad"
      ],
      "maxVideoQuality": "720p",
      "simultaneousStreams": 1,
      "adFree": false,
      "offlineViewing": false,
      "isActive": true,
      "isFeatured": false
    },
    {
      "id": "uuid",
      "name": "Premium",
      "slug": "premium",
      "tier": "premium",
      "description": "La mejor experiencia de streaming",
      "priceMonthly": 14.99,
      "priceYearly": 149.99,
      "currency": "USD",
      "features": [
        "Sin publicidad",
        "Calidad hasta 4K",
        "Visualización offline",
        "4 streams simultáneos"
      ],
      "maxVideoQuality": "4K",
      "simultaneousStreams": 4,
      "adFree": true,
      "offlineViewing": true,
      "isActive": true,
      "isFeatured": true
    }
  ]
}
```

#### Obtener Plan por ID

```http
GET /plans/:id
```

#### Obtener Plan por Slug

```http
GET /plans/slug/:slug
```

---

### Admin Endpoints

#### Crear Plan de Suscripción

```http
POST /admin/subscriptions/plans
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "name": "Enterprise",
  "slug": "enterprise",
  "description": "Plan para empresas",
  "tier": "enterprise",
  "priceMonthly": 99.99,
  "priceYearly": 999.99,
  "currency": "USD",
  "features": [
    "Todos los beneficios Premium",
    "API Access",
    "Soporte prioritario",
    "Analíticas avanzadas"
  ],
  "maxVideoQuality": "4K",
  "simultaneousStreams": 10,
  "adFree": true,
  "offlineViewing": true,
  "isActive": true,
  "isFeatured": false,
  "stripePriceIdMonthly": "price_xxx_monthly",
  "stripePriceIdYearly": "price_xxx_yearly"
}
```

#### Actualizar Plan

```http
PUT /admin/subscriptions/plans/:id
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "name": "Enterprise Pro",
  "priceMonthly": 149.99,
  "features": ["New feature 1", "New feature 2"]
}
```

#### Eliminar Plan

```http
DELETE /admin/subscriptions/plans/:id
Authorization: Bearer {admin_token}
```

**Response:** `204 No Content`

#### Obtener Suscripción por ID

```http
GET /admin/subscriptions/:id
Authorization: Bearer {admin_token}
```

#### Extender Suscripción

```http
POST /admin/subscriptions/:id/extend
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "days": 30,
  "reason": "Customer compensation for service issue",
  "isFree": true
}
```

#### Renovar Suscripción Manualmente

```http
POST /admin/subscriptions/:id/renew
Authorization: Bearer {admin_token}
```

#### Extender Período de Prueba

```http
POST /admin/subscriptions/:id/extend-trial
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "additionalDays": 7,
  "reason": "Extended trial for evaluation"
}
```

#### Convertir Trial a Pago

```http
POST /admin/subscriptions/:id/convert-trial
Authorization: Bearer {admin_token}
```

**Body:**
```json
{
  "paymentMethodId": "pm_xxx",
  "billingCycle": "yearly"
}
```

#### Obtener Estadísticas de Suscripciones

```http
GET /admin/subscriptions/stats/overview
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "totalSubscriptions": 50000,
  "activeSubscriptions": 45000,
  "trialingSubscriptions": 3000,
  "pausedSubscriptions": 1500,
  "canceledSubscriptions": 500,
  "byPlan": {
    "free": 30000,
    "basic": 10000,
    "premium": 8000,
    "enterprise": 2000
  },
  "byBillingCycle": {
    "monthly": 35000,
    "yearly": 14000,
    "lifetime": 1000
  },
  "mrr": 450000.00,
  "arr": 5400000.00,
  "averageRevenuePerUser": 9.00,
  "churnRate": 3.5,
  "trialConversionRate": 45.2
}
```

#### Obtener Trials por Vencer

```http
GET /admin/subscriptions/trials/ending-soon?days=3
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "user": {
        "id": "uuid",
        "email": "user@example.com",
        "username": "user123"
      },
      "plan": {
        "id": "uuid",
        "name": "Premium"
      },
      "trialEnd": "2024-01-18T10:00:00Z",
      "daysRemaining": 2
    }
  ],
  "total": 150
}
```

---

## Ejemplos de Uso

### Flujo de Suscripción a Canal

```bash
# 1. Suscribirse a un canal
curl -X POST http://localhost:3000/channels/channel-uuid/subscribe \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "tier": "free",
    "notificationsEnabled": true
  }'

# 2. Verificar suscripción
curl -X GET http://localhost:3000/channels/channel-uuid/subscription \
  -H "Authorization: Bearer {token}"

# 3. Actualizar notificaciones
curl -X PATCH http://localhost:3000/channels/channel-uuid/subscription/notifications \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"notificationsEnabled": false}'

# 4. Mejorar tier
curl -X PATCH http://localhost:3000/channels/channel-uuid/subscription/upgrade \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"tier": "premium"}'
```

### Flujo de Suscripción a Plataforma

```bash
# 1. Ver planes disponibles
curl -X GET "http://localhost:3000/plans?activeOnly=true"

# 2. Crear suscripción con trial
curl -X POST http://localhost:3000/subscriptions \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "premium-plan-uuid",
    "billingCycle": "monthly",
    "startTrial": true,
    "trialDays": 14
  }'

# 3. Cambiar a plan anual
curl -X POST http://localhost:3000/subscriptions/sub-uuid/change-plan \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "newPlanId": "premium-plan-uuid",
    "billingCycle": "yearly",
    "applyImmediately": false
  }'

# 4. Cancelar suscripción
curl -X POST http://localhost:3000/subscriptions/sub-uuid/cancel \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "reason": "Switching to competitor",
    "cancelAtPeriodEnd": true
  }'
```

---

## Diagramas de Flujo

### Flujo de Suscripción a Canal

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    User     │────▶│  Subscribe  │────▶│   Check     │
│   Action    │     │   Request   │     │  Existing   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    │                          │                          │
                    ▼                          ▼                          ▼
           ┌─────────────────┐        ┌─────────────────┐        ┌──────────────┐
           │  New Subscribe  │        │    Already      │        │    Tier      │
           │                 │        │   Subscribed    │        │   Upgrade    │
           └────────┬────────┘        └────────┬────────┘        └──────┬───────┘
                    │                          │                        │
                    ▼                          ▼                        ▼
           ┌─────────────────┐        ┌─────────────────┐        ┌──────────────┐
           │ Create Channel  │        │  Return 409     │        │   Process    │
           │  Subscription   │        │    Conflict     │        │   Payment    │
           └────────┬────────┘        └─────────────────┘        └──────┬───────┘
                    │                                                    │
                    ▼                                                    ▼
           ┌─────────────────┐                                  ┌──────────────┐
           │  Update Channel │◀─────────────────────────────────│   Update     │
           │  Stats Counter  │                                  │    Tier      │
           └────────┬────────┘                                  └──────────────┘
                    │
                    ▼
           ┌─────────────────┐
           │ Send Welcome    │
           │  Notification   │
           └─────────────────┘
```

### Flujo de Suscripción de Plataforma

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Select    │────▶│   Create    │────▶│   Check     │
│    Plan     │     │Subscription │     │   Trial     │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┴──────────────────────────┐
                    │                                                      │
                    ▼                                                      ▼
           ┌─────────────────┐                                    ┌──────────────┐
           │  Start Trial    │                                    │   Direct     │
           │   (trialing)    │                                    │   Payment    │
           └────────┬────────┘                                    └──────┬───────┘
                    │                                                    │
                    ▼                                                    ▼
           ┌─────────────────┐                                    ┌──────────────┐
           │  Trial Period   │                                    │   Create     │
           │   (7-90 days)   │                                    │   Stripe     │
           └────────┬────────┘                                    │ Subscription │
                    │                                             └──────┬───────┘
                    │                                                    │
                    ▼                                                    ▼
           ┌─────────────────┐                                    ┌──────────────┐
           │  Trial Ending   │─────────────────────────────────▶  │    Active    │
           │  Notification   │                                    │ Subscription │
           └────────┬────────┘                                    └──────┬───────┘
                    │                                                    │
                    │                                                    │
                    ▼                                                    ▼
           ┌─────────────────┐                                    ┌──────────────┐
           │    Convert      │                                    │   Renewal    │
           │  or Expire      │                                    │    Cycle     │
           └─────────────────┘                                    └──────────────┘
```

### Estados de Suscripción

```
                                     ┌───────────────┐
                                     │   TRIALING    │
                                     └───────┬───────┘
                                             │
                    ┌────────────────────────┼────────────────────────┐
                    │                        │                        │
                    ▼                        ▼                        ▼
           ┌───────────────┐        ┌───────────────┐        ┌───────────────┐
           │    ACTIVE     │◀───────│   Convert     │        │   EXPIRED     │
           └───────┬───────┘        │   Trial       │        │  (no payment) │
                   │                └───────────────┘        └───────────────┘
                   │
       ┌───────────┼───────────┬───────────────────┐
       │           │           │                   │
       ▼           ▼           ▼                   ▼
┌───────────┐ ┌─────────┐ ┌─────────┐       ┌───────────┐
│  PAUSED   │ │ PAST_DUE│ │ CANCELED│       │  Renewal  │
└─────┬─────┘ └────┬────┘ └────┬────┘       └─────┬─────┘
      │            │           │                  │
      │            ▼           ▼                  │
      │     ┌───────────┐ ┌─────────┐            │
      │     │   UNPAID  │ │ EXPIRED │            │
      │     └─────┬─────┘ └─────────┘            │
      │           │                              │
      │           ▼                              │
      │     ┌───────────┐                        │
      └────▶│   ACTIVE  │◀───────────────────────┘
            │ (resumed) │
            └───────────┘
```

### Arquitectura del Módulo

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                            Subscription Module                                  │
├────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           Controllers                                    │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐         │   │
│  │  │ ChannelSubscr.   │ │   Subscription   │ │  SubscriptionPlan │         │   │
│  │  │   Controller     │ │   Controller     │ │    Controller     │         │   │
│  │  │                  │ │                  │ │                   │         │   │
│  │  │ • subscribe      │ │ • getMyChannels  │ │ • getPlans        │         │   │
│  │  │ • unsubscribe    │ │ • bulkSubscribe  │ │ • getPlanById     │         │   │
│  │  │ • checkStatus    │ │ • getMe          │ │ • getPlanBySlug   │         │   │
│  │  │ • updateNotifs   │ │ • create         │ │                   │         │   │
│  │  │ • upgrade        │ │ • cancel/pause   │ └──────────────────┘         │   │
│  │  │ • getSubscribers │ │ • resume         │                               │   │
│  │  │ • getStats       │ │ • changePlan     │ ┌──────────────────┐         │   │
│  │  └──────────────────┘ └──────────────────┘ │  AdminSubscr.    │         │   │
│  │                                            │   Controller     │         │   │
│  │                                            │                  │         │   │
│  │                                            │ • createPlan     │         │   │
│  │                                            │ • updatePlan     │         │   │
│  │                                            │ • deletePlan     │         │   │
│  │                                            │ • extend/renew   │         │   │
│  │                                            │ • getStats       │         │   │
│  │                                            └──────────────────┘         │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│                                     ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         SubscriptionService                              │   │
│  │                                                                          │   │
│  │  Channel Subscriptions:        Platform Subscriptions:                   │   │
│  │  • subscribeToChannel()        • createUserSubscription()                │   │
│  │  • unsubscribeFromChannel()    • cancelSubscription()                    │   │
│  │  • isSubscribed()              • pauseSubscription()                     │   │
│  │  • updateChannelNotifications()• resumeSubscription()                    │   │
│  │  • upgradeChannelSubscription()• changePlan()                            │   │
│  │  • getChannelSubscribers()     • extendSubscription()                    │   │
│  │  • getChannelSubscriptionStats()• renewSubscription()                    │   │
│  │  • getUserChannelSubscriptions()                                         │   │
│  │  • bulkSubscribe()             Plans:                                    │   │
│  │                                • createPlan()                            │   │
│  │  Trials:                       • updatePlan()                            │   │
│  │  • extendTrial()               • deletePlan()                            │   │
│  │  • convertTrial()              • getPlans()                              │   │
│  │  • getTrialEndingSoon()        • getPlanById()                           │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                     │                                           │
│               ┌─────────────────────┼─────────────────────┐                    │
│               │                     │                     │                    │
│               ▼                     ▼                     ▼                    │
│  ┌─────────────────────┐  ┌─────────────────┐  ┌─────────────────────┐        │
│  │   Stripe Service    │  │     Database    │  │   Notification      │        │
│  │                     │  │    (Prisma)     │  │     Service         │        │
│  │  • Subscriptions    │  │                 │  │                     │        │
│  │  • Customers        │  │ • ChannelSubs   │  │  • New subscriber   │        │
│  │  • Prices/Products  │  │ • UserSubs      │  │  • Trial ending     │        │
│  │  • Invoices         │  │ • Plans         │  │  • Payment failed   │        │
│  │  • Payment Methods  │  │ • Notifications │  │  • Plan changed     │        │
│  └─────────────────────┘  └─────────────────┘  └─────────────────────┘        │
│                                                                                 │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## Características por Plan

| Característica | Free | Basic | Premium | Enterprise |
|----------------|------|-------|---------|------------|
| Acceso a contenido gratuito | ✓ | ✓ | ✓ | ✓ |
| Acceso a contenido premium | ✗ | ✓ | ✓ | ✓ |
| Calidad máxima | 720p | 1080p | 4K | 4K |
| Publicidad | Con ads | Reducida | Sin ads | Sin ads |
| Descargas offline | ✗ | ✗ | ✓ | ✓ |
| Streams simultáneos | 1 | 2 | 4 | 10 |
| Soporte prioritario | ✗ | ✗ | ✓ | ✓ |
| API Access | ✗ | ✗ | ✗ | ✓ |

---

## Integración con Stripe

### Webhooks de Stripe

| Evento | Acción |
|--------|--------|
| `customer.subscription.created` | Crear suscripción local |
| `customer.subscription.updated` | Actualizar estado/plan |
| `customer.subscription.deleted` | Marcar como cancelada |
| `invoice.payment_succeeded` | Renovar período |
| `invoice.payment_failed` | Marcar como past_due |
| `customer.subscription.trial_will_end` | Enviar notificación |

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| `ALREADY_SUBSCRIBED` | Ya está suscrito al canal |
| `NOT_SUBSCRIBED` | No está suscrito al canal |
| `SUBSCRIPTION_NOT_FOUND` | Suscripción no encontrada |
| `PLAN_NOT_FOUND` | Plan no encontrado |
| `PLAN_NOT_ACTIVE` | Plan no está activo |
| `CANNOT_DOWNGRADE` | No se puede hacer downgrade |
| `SUBSCRIPTION_PAUSED` | Suscripción está pausada |
| `SUBSCRIPTION_CANCELED` | Suscripción está cancelada |
| `TRIAL_ALREADY_USED` | El usuario ya usó su trial |
| `PAYMENT_REQUIRED` | Se requiere pago para continuar |
| `INVALID_BILLING_CYCLE` | Ciclo de facturación inválido |
