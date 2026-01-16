# Módulo de Auditoría (Audit)

Este documento describe el sistema completo de auditoría de la plataforma OTT, incluyendo logging, compliance GDPR, gestión de consentimientos, políticas de retención de datos y eventos de seguridad.

## Índice

- [Modelos de Datos](#modelos-de-datos)
- [Endpoints de Audit Logs](#endpoints-de-audit-logs)
- [Endpoints de Consentimientos](#endpoints-de-consentimientos)
- [Endpoints de GDPR](#endpoints-de-gdpr)
- [Endpoints de Retención de Datos](#endpoints-de-retención-de-datos)
- [Endpoints de Seguridad](#endpoints-de-seguridad)
- [Endpoints de Export/Deletion](#endpoints-de-exportdeletion)
- [Endpoints de Compliance](#endpoints-de-compliance)
- [DTOs](#dtos)
- [Enums](#enums)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Modelos de Datos

### AuditLog (Log de Auditoría)

| Campo         | Tipo          | Descripción                              |
| ------------- | ------------- | ---------------------------------------- |
| id            | UUID          | Identificador único del log              |
| userId        | UUID?         | ID del usuario que realizó la acción     |
| action        | String        | Acción realizada (max 100 chars)         |
| resourceType  | String        | Tipo de recurso afectado (max 50 chars)  |
| resourceId    | UUID?         | ID del recurso afectado                  |
| severity      | AuditSeverity | Nivel de severidad (debug, info, etc.)   |
| description   | Text?         | Descripción de la acción                 |
| metadata      | Json          | Metadata adicional (JSONB)               |
| ipAddress     | Inet?         | Dirección IP del usuario                 |
| userAgent     | Text?         | User agent del navegador                 |
| changesBefore | Json?         | Estado antes del cambio                  |
| changesAfter  | Json?         | Estado después del cambio                |
| status        | AuditStatus   | Estado de la operación (success, failure)|
| errorMessage  | Text?         | Mensaje de error si falló                |
| createdAt     | DateTime      | Fecha de creación                        |

**Índices optimizados:**
- `userId + createdAt DESC`
- `action + createdAt DESC`
- `resourceType + resourceId + createdAt DESC`
- `severity + createdAt DESC`
- `status + createdAt DESC`

---

## Endpoints de Audit Logs

**Base URL:** `/audit`

### CRUD de Logs

| Método | Endpoint                                | Descripción                       |
| ------ | --------------------------------------- | --------------------------------- |
| POST   | `/logs`                                 | Crear log de auditoría            |
| POST   | `/logs/bulk`                            | Crear múltiples logs (max 100)    |
| GET    | `/logs`                                 | Buscar logs con filtros           |
| GET    | `/logs/:id`                             | Obtener log por ID                |
| GET    | `/logs/user/:userId`                    | Obtener logs de un usuario        |
| GET    | `/logs/resource/:resourceType/:resourceId` | Logs de un recurso específico  |
| GET    | `/logs/critical`                        | Logs críticos recientes           |
| PATCH  | `/logs/:id/status`                      | Actualizar estado del log         |
| GET    | `/summary`                              | Resumen de auditoría              |

### Parámetros de Query para `/logs`

| Parámetro    | Tipo          | Descripción                          |
| ------------ | ------------- | ------------------------------------ |
| page         | Number        | Página (default: 1)                  |
| limit        | Number        | Límite (1-100, default: 20)          |
| userId       | UUID          | Filtrar por usuario                  |
| action       | AuditAction   | Filtrar por acción                   |
| resourceType | ResourceType  | Filtrar por tipo de recurso          |
| resourceId   | UUID          | Filtrar por ID de recurso            |
| severity     | AuditSeverity | Severidad mínima                     |
| status       | AuditStatus   | Filtrar por estado                   |
| fromDate     | Date          | Desde fecha                          |
| toDate       | Date          | Hasta fecha                          |
| ipAddress    | String        | Filtrar por IP                       |
| search       | String        | Buscar en descripción                |
| sortBy       | String        | Campo de ordenamiento (default: createdAt) |
| sortOrder    | asc/desc      | Dirección (default: desc)            |

---

## Endpoints de Consentimientos

**Base URL:** `/audit/consent`

| Método | Endpoint                             | Descripción                      |
| ------ | ------------------------------------ | -------------------------------- |
| POST   | `/consent`                           | Registrar consentimiento         |
| GET    | `/consent`                           | Obtener consentimientos          |
| GET    | `/consent/check/:userId/:consentType`| Verificar consentimiento         |
| PATCH  | `/consent/:id`                       | Actualizar consentimiento        |
| POST   | `/consent/withdraw-all`              | Retirar todos los consentimientos|

---

## Endpoints de GDPR

**Base URL:** `/audit/gdpr`

### Solicitudes GDPR

| Método | Endpoint                            | Descripción                        |
| ------ | ----------------------------------- | ---------------------------------- |
| POST   | `/gdpr/requests`                    | Crear solicitud GDPR               |
| GET    | `/gdpr/requests`                    | Buscar solicitudes GDPR            |
| GET    | `/gdpr/requests/overdue`            | Solicitudes vencidas               |
| PATCH  | `/gdpr/requests/:id/status`         | Actualizar estado de solicitud     |
| PATCH  | `/gdpr/requests/:id/assign`         | Asignar solicitud a admin          |
| PATCH  | `/gdpr/requests/:id/extend-deadline`| Extender fecha límite              |

---

## Endpoints de Retención de Datos

**Base URL:** `/audit/retention`

| Método | Endpoint                        | Descripción                       |
| ------ | ------------------------------- | --------------------------------- |
| POST   | `/retention/policies`           | Crear política de retención       |
| GET    | `/retention/policies`           | Obtener políticas                 |
| PATCH  | `/retention/policies/:id`       | Actualizar política               |
| POST   | `/retention/policies/:id/execute`| Ejecutar política manualmente    |

---

## Endpoints de Seguridad

**Base URL:** `/audit/security`

| Método | Endpoint                        | Descripción                       |
| ------ | ------------------------------- | --------------------------------- |
| POST   | `/security/events`              | Crear evento de seguridad         |
| GET    | `/security/events`              | Buscar eventos de seguridad       |
| PATCH  | `/security/events/:id/resolve`  | Resolver evento                   |
| PATCH  | `/security/events/:id/escalate` | Escalar evento                    |

---

## Endpoints de Export/Deletion

**Base URL:** `/audit/data`

| Método | Endpoint                    | Descripción                         |
| ------ | --------------------------- | ----------------------------------- |
| POST   | `/data/export`              | Solicitar exportación de datos      |
| PATCH  | `/data/export/:id/status`   | Actualizar estado de exportación    |
| POST   | `/data/deletion`            | Solicitar eliminación de datos      |
| PATCH  | `/data/deletion/:id/cancel` | Cancelar solicitud de eliminación   |

---

## Endpoints de Compliance

**Base URL:** `/audit`

| Método | Endpoint           | Descripción                         |
| ------ | ------------------ | ----------------------------------- |
| POST   | `/reports/generate`| Generar reporte de compliance       |
| GET    | `/settings`        | Obtener configuración de compliance |
| PATCH  | `/settings`        | Actualizar configuración            |

---

## DTOs

### CreateAuditLogDto

```typescript
{
  action: string;             // Acción realizada (requerido, max 100)
  resourceType: string;       // Tipo de recurso (requerido, max 50)
  resourceId?: string;        // UUID del recurso afectado
  userId?: string;            // UUID del usuario que realiza la acción
  severity?: AuditSeverity;   // debug, info, warning, error, critical (default: info)
  description?: string;       // Descripción (max 2000)
  metadata?: object;          // Metadata adicional (JSON)
  ipAddress?: string;         // Dirección IP (auto-detectada)
  userAgent?: string;         // User agent (auto-detectado, max 500)
  changesBefore?: object;     // Estado antes del cambio
  changesAfter?: object;      // Estado después del cambio
  status?: AuditStatus;       // success, failure, pending (default: success)
  errorMessage?: string;      // Mensaje de error (max 2000)
}
```

### CreateBulkAuditLogDto

```typescript
{
  logs: CreateAuditLogDto[];  // Lista de logs (max 100)
}
```

### QueryAuditLogsDto

```typescript
{
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
  userId?: string;            // Filtrar por usuario
  action?: string;            // Filtrar por acción
  resourceType?: string;      // Filtrar por tipo de recurso
  resourceId?: string;        // Filtrar por ID de recurso
  severity?: AuditSeverity;   // Severidad mínima
  status?: AuditStatus;       // Filtrar por estado
  fromDate?: Date;            // Desde fecha
  toDate?: Date;              // Hasta fecha
  ipAddress?: string;         // Filtrar por IP
  search?: string;            // Buscar en descripción (max 200)
  sortBy?: string;            // Campo de ordenamiento (default: createdAt)
  sortOrder?: 'asc' | 'desc'; // Dirección (default: desc)
}
```

### CreateConsentDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  consentType: ConsentType;   // Tipo de consentimiento (requerido)
  granted: boolean;           // Consentimiento dado (requerido)
  policyVersion?: string;     // Versión de la política (max 20)
  ipAddress?: string;         // Dirección IP (auto-detectada)
  userAgent?: string;         // User agent (auto-detectado)
  expiresAt?: Date;           // Fecha de expiración del consentimiento
}
```

### WithdrawAllConsentsDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  consentTypes?: ConsentType[]; // Tipos a retirar (vacío = todos)
  reason?: string;            // Razón del retiro (max 500)
}
```

### CreateGDPRRequestDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  requestType: GDPRRequestType; // access, rectification, erasure, etc. (requerido)
  description?: string;       // Descripción de la solicitud (max 2000)
  specificData?: string[];    // Datos específicos a procesar
  contactEmail?: string;      // Email de contacto (max 255)
  identityVerified?: boolean; // Documentación de identidad proporcionada
}
```

### UpdateGDPRRequestStatusDto

```typescript
{
  status: GDPRRequestStatus;  // pending, in_progress, completed, rejected, cancelled
  processedBy?: string;       // UUID del admin que procesa
  processingNotes?: string;   // Notas del procesamiento (max 2000)
  completedAt?: Date;         // Fecha de completado
  rejectionReason?: string;   // Razón de rechazo (max 1000)
}
```

### ExtendGDPRRequestDeadlineDto

```typescript
{
  newDeadline: Date;          // Nueva fecha límite (requerido)
  reason: string;             // Razón de la extensión (10-500 chars)
  notifyUser?: boolean;       // Notificar al usuario (default: true)
}
```

### AssignGDPRRequestDto

```typescript
{
  assignedTo: string;         // UUID del admin asignado (requerido)
  priority?: 'low' | 'medium' | 'high' | 'urgent'; // Prioridad (default: medium)
  notes?: string;             // Notas de asignación (max 500)
}
```

### CreateDataRetentionPolicyDto

```typescript
{
  name: string;               // Nombre de la política (3-100 chars)
  dataCategory: DataCategory; // personal, financial, behavioral, etc.
  resourceType: string;       // Tipo de recurso
  retentionPeriod: DataRetentionPeriod; // 7_days, 30_days, 1_year, etc.
  description?: string;       // Descripción (max 1000)
  legalBasis?: string;        // Base legal GDPR (max 500)
  expirationAction?: 'delete' | 'anonymize' | 'archive' | 'notify'; // (default: delete)
  isActive?: boolean;         // Política activa (default: true)
}
```

### ExecuteRetentionPolicyDto

```typescript
{
  policyId: string;           // UUID de la política (requerido)
  dryRun?: boolean;           // Modo simulación (default: true)
  limit?: number;             // Límite de registros (1-10000, default: 1000)
  force?: boolean;            // Forzar aunque no esté vencido (default: false)
}
```

### CreateSecurityEventDto

```typescript
{
  eventType: string;          // Tipo de evento (requerido, max 100)
  severity: AuditSeverity;    // Severidad (requerido)
  userId?: string;            // UUID del usuario afectado
  ipAddress?: string;         // Dirección IP (auto-detectada)
  description: string;        // Descripción (requerido, max 2000)
  metadata?: object;          // Datos adicionales
  requiresAction?: boolean;   // Requiere acción (default: false)
}
```

### ResolveSecurityEventDto

```typescript
{
  actionTaken: string;        // Acción tomada (10-1000 chars)
  resolved: boolean;          // Evento resuelto
  resolvedBy?: string;        // UUID del admin que resuelve
  preventionRecommendation?: string; // Prevención futura (max 1000)
}
```

### EscalateSecurityEventDto

```typescript
{
  newSeverity: AuditSeverity; // Nueva severidad (requerido)
  reason: string;             // Razón de escalación (10-500 chars)
  assignTo?: string;          // UUID del admin asignado
  sendUrgentNotification?: boolean; // Enviar notificación urgente (default: false)
}
```

### RequestDataExportDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  dataCategories?: DataCategory[]; // Categorías a exportar (vacío = todo)
  format?: 'json' | 'csv' | 'xml'; // Formato de exportación (default: json)
  includeMedia?: boolean;     // Incluir archivos multimedia (default: false)
  notificationEmail?: string; // Email para notificación (max 255)
}
```

### RequestDataDeletionDto

```typescript
{
  userId: string;             // UUID del usuario (requerido)
  dataCategories?: DataCategory[]; // Categorías a eliminar (vacío = todo)
  reason?: string;            // Razón de la eliminación (max 500)
  confirmed: boolean;         // Confirmación de eliminación (requerido)
  anonymizeInstead?: boolean; // Anonimizar en lugar de eliminar (default: false)
}
```

### GenerateComplianceReportDto

```typescript
{
  reportType: 'gdpr' | 'security' | 'access' | 'data_inventory' | 'breach' | 'consent';
  fromDate: Date;             // Desde fecha (requerido)
  toDate: Date;               // Hasta fecha (requerido)
  format?: 'pdf' | 'csv' | 'json'; // Formato (default: json)
  includeDetails?: boolean;   // Incluir datos detallados (default: true)
  userId?: string;            // Usuario específico
}
```

### UpdateComplianceSettingsDto

```typescript
{
  auditLoggingEnabled?: boolean;      // Habilitar logs de auditoría
  logRetentionDays?: number;          // Retención de logs (30-3650 días)
  granularConsentEnabled?: boolean;   // Habilitar consentimiento granular
  requireIdentityVerification?: boolean; // Requerir verificación para GDPR
  gdprResponseDays?: number;          // Días límite para GDPR (7-90)
  autoNotifyBreaches?: boolean;       // Notificar brechas automáticamente
  alertSeverityThreshold?: AuditSeverity; // Umbral de severidad para alertas
}
```

### GetAuditSummaryDto

```typescript
{
  period: 'day' | 'week' | 'month' | 'quarter' | 'year'; // Período (requerido)
  userId?: string;            // Usuario específico
  resourceType?: string;      // Tipo de recurso
}
```

---

## Enums

### AuditSeverity

```typescript
enum AuditSeverity {
  debug    = 'debug',    // Información de depuración
  info     = 'info',     // Información general
  warning  = 'warning',  // Advertencia
  error    = 'error',    // Error
  critical = 'critical'  // Crítico - requiere atención inmediata
}
```

### AuditStatus

```typescript
enum AuditStatus {
  success = 'success',   // Operación exitosa
  failure = 'failure',   // Operación fallida
  pending = 'pending'    // Operación pendiente
}
```

### AuditAction

```typescript
enum AuditAction {
  // Authentication
  LOGIN = 'login',
  LOGOUT = 'logout',
  LOGIN_FAILED = 'login_failed',
  PASSWORD_CHANGE = 'password_change',
  PASSWORD_RESET = 'password_reset',
  MFA_ENABLED = 'mfa_enabled',
  MFA_DISABLED = 'mfa_disabled',
  TOKEN_REFRESH = 'token_refresh',
  SESSION_EXPIRED = 'session_expired',

  // User Management
  USER_CREATE = 'user_create',
  USER_UPDATE = 'user_update',
  USER_DELETE = 'user_delete',
  USER_SUSPEND = 'user_suspend',
  USER_ACTIVATE = 'user_activate',
  USER_ROLE_CHANGE = 'user_role_change',

  // Content Management
  VIDEO_CREATE = 'video_create',
  VIDEO_UPDATE = 'video_update',
  VIDEO_DELETE = 'video_delete',
  VIDEO_PUBLISH = 'video_publish',
  VIDEO_UNPUBLISH = 'video_unpublish',

  // Channel Management
  CHANNEL_CREATE = 'channel_create',
  CHANNEL_UPDATE = 'channel_update',
  CHANNEL_DELETE = 'channel_delete',

  // Financial
  PAYMENT_INITIATED = 'payment_initiated',
  PAYMENT_COMPLETED = 'payment_completed',
  PAYMENT_FAILED = 'payment_failed',
  SUBSCRIPTION_CREATE = 'subscription_create',
  SUBSCRIPTION_CANCEL = 'subscription_cancel',
  REFUND_ISSUED = 'refund_issued',

  // Admin Actions
  ADMIN_ACCESS = 'admin_access',
  ADMIN_CONFIG_CHANGE = 'admin_config_change',
  PERMISSION_GRANT = 'permission_grant',
  PERMISSION_REVOKE = 'permission_revoke',

  // Data Operations
  DATA_EXPORT = 'data_export',
  DATA_IMPORT = 'data_import',
  DATA_DELETE = 'data_delete',
  BULK_OPERATION = 'bulk_operation',

  // GDPR
  CONSENT_GIVEN = 'consent_given',
  CONSENT_WITHDRAWN = 'consent_withdrawn',
  DATA_ACCESS_REQUEST = 'data_access_request',
  DATA_DELETION_REQUEST = 'data_deletion_request',
  DATA_PORTABILITY_REQUEST = 'data_portability_request',

  // Security
  SECURITY_ALERT = 'security_alert',
  SUSPICIOUS_ACTIVITY = 'suspicious_activity',
  IP_BLOCKED = 'ip_blocked',
  RATE_LIMIT_EXCEEDED = 'rate_limit_exceeded',

  // System
  SYSTEM_ERROR = 'system_error',
  SYSTEM_MAINTENANCE = 'system_maintenance',
  BACKUP_CREATED = 'backup_created',
  BACKUP_RESTORED = 'backup_restored',
}
```

### ResourceType

```typescript
enum ResourceType {
  USER = 'user',
  VIDEO = 'video',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  PLAYLIST = 'playlist',
  SUBSCRIPTION = 'subscription',
  PAYMENT = 'payment',
  STREAM = 'stream',
  REPORT = 'report',
  SETTING = 'setting',
  CONSENT = 'consent',
  SYSTEM = 'system',
}
```

### ConsentType

```typescript
enum ConsentType {
  MARKETING = 'marketing',           // Marketing y promociones
  ANALYTICS = 'analytics',           // Análisis de uso
  THIRD_PARTY = 'third_party',       // Compartir con terceros
  PERSONALIZATION = 'personalization', // Personalización de contenido
  COOKIES = 'cookies',               // Uso de cookies
  TERMS_OF_SERVICE = 'terms_of_service', // Términos de servicio
  PRIVACY_POLICY = 'privacy_policy', // Política de privacidad
  DATA_PROCESSING = 'data_processing', // Procesamiento de datos
  NEWSLETTER = 'newsletter',         // Boletín de noticias
}
```

### DataCategory

```typescript
enum DataCategory {
  PERSONAL = 'personal',           // Datos personales (nombre, email)
  FINANCIAL = 'financial',         // Datos financieros
  BEHAVIORAL = 'behavioral',       // Comportamiento de usuario
  TECHNICAL = 'technical',         // Datos técnicos (IP, device)
  CONTENT = 'content',             // Contenido generado
  COMMUNICATION = 'communication', // Comunicaciones
  AUTHENTICATION = 'authentication', // Datos de autenticación
}
```

### DataRetentionPeriod

```typescript
enum DataRetentionPeriod {
  DAYS_7 = '7_days',
  DAYS_30 = '30_days',
  DAYS_90 = '90_days',
  DAYS_180 = '180_days',
  YEAR_1 = '1_year',
  YEARS_2 = '2_years',
  YEARS_5 = '5_years',
  YEARS_7 = '7_years',
  PERMANENT = 'permanent',
}
```

### GDPRRequestType

```typescript
enum GDPRRequestType {
  ACCESS = 'access',             // Artículo 15 - Derecho de acceso
  RECTIFICATION = 'rectification', // Artículo 16 - Derecho de rectificación
  ERASURE = 'erasure',           // Artículo 17 - Derecho de supresión
  RESTRICTION = 'restriction',   // Artículo 18 - Derecho de limitación
  PORTABILITY = 'portability',   // Artículo 20 - Derecho de portabilidad
  OBJECTION = 'objection',       // Artículo 21 - Derecho de oposición
}
```

### GDPRRequestStatus

```typescript
enum GDPRRequestStatus {
  PENDING = 'pending',           // Pendiente de revisión
  IN_PROGRESS = 'in_progress',   // En proceso
  COMPLETED = 'completed',       // Completada
  REJECTED = 'rejected',         // Rechazada
  CANCELLED = 'cancelled',       // Cancelada por el usuario
}
```

---

## Ejemplos de Uso

### Crear Log de Auditoría

```bash
curl -X POST http://localhost:3000/audit/logs \
  -H "Content-Type: application/json" \
  -d '{
    "action": "user_update",
    "resourceType": "user",
    "resourceId": "user-uuid-here",
    "userId": "admin-uuid-here",
    "severity": "info",
    "description": "Usuario actualizado por administrador",
    "changesBefore": { "name": "John Doe" },
    "changesAfter": { "name": "John Smith" },
    "metadata": { "reason": "User requested name change" }
  }'
```

### Crear Múltiples Logs

```bash
curl -X POST http://localhost:3000/audit/logs/bulk \
  -H "Content-Type: application/json" \
  -d '{
    "logs": [
      {
        "action": "login",
        "resourceType": "user",
        "resourceId": "user-uuid-1",
        "userId": "user-uuid-1",
        "severity": "info"
      },
      {
        "action": "login_failed",
        "resourceType": "user",
        "resourceId": "user-uuid-2",
        "severity": "warning",
        "errorMessage": "Invalid password"
      }
    ]
  }'
```

### Buscar Logs de Auditoría

```bash
curl "http://localhost:3000/audit/logs?action=login&severity=warning&fromDate=2024-01-01&limit=50" \
  -H "Authorization: Bearer <token>"
```

### Obtener Logs Críticos

```bash
curl "http://localhost:3000/audit/logs/critical?hours=24" \
  -H "Authorization: Bearer <token>"
```

### Registrar Consentimiento

```bash
curl -X POST http://localhost:3000/audit/consent \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "consentType": "marketing",
    "granted": true,
    "policyVersion": "1.2.0"
  }'
```

### Verificar Consentimiento

```bash
curl http://localhost:3000/audit/consent/check/user-uuid/marketing \
  -H "Authorization: Bearer <token>"
```

**Respuesta:**
```json
{
  "userId": "user-uuid-here",
  "consentType": "marketing",
  "hasConsent": true
}
```

### Retirar Todos los Consentimientos

```bash
curl -X POST http://localhost:3000/audit/consent/withdraw-all \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "reason": "User requested full data privacy"
  }'
```

### Crear Solicitud GDPR

```bash
curl -X POST http://localhost:3000/audit/gdpr/requests \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "requestType": "access",
    "description": "User requests full data export",
    "contactEmail": "user@example.com",
    "identityVerified": true
  }'
```

### Asignar Solicitud GDPR

```bash
curl -X PATCH http://localhost:3000/audit/gdpr/requests/request-uuid/assign \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "assignedTo": "admin-uuid-here",
    "priority": "high",
    "notes": "User is premium subscriber, process urgently"
  }'
```

### Extender Deadline de GDPR

```bash
curl -X PATCH http://localhost:3000/audit/gdpr/requests/request-uuid/extend-deadline \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "newDeadline": "2024-02-15T00:00:00Z",
    "reason": "Complex request requiring additional verification",
    "notifyUser": true
  }'
```

### Crear Política de Retención

```bash
curl -X POST http://localhost:3000/audit/retention/policies \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Watch History Retention",
    "dataCategory": "behavioral",
    "resourceType": "watch_history",
    "retentionPeriod": "1_year",
    "description": "Retain watch history for 1 year, then delete",
    "legalBasis": "Legitimate interest for recommendations",
    "expirationAction": "delete",
    "isActive": true
  }'
```

### Ejecutar Política de Retención

```bash
curl -X POST http://localhost:3000/audit/retention/policies/policy-uuid/execute \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "policyId": "policy-uuid-here",
    "dryRun": true,
    "limit": 500
  }'
```

### Crear Evento de Seguridad

```bash
curl -X POST http://localhost:3000/audit/security/events \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "suspicious_login",
    "severity": "warning",
    "userId": "user-uuid-here",
    "description": "Multiple failed login attempts from different IPs",
    "metadata": {
      "failedAttempts": 5,
      "ips": ["1.2.3.4", "5.6.7.8"]
    },
    "requiresAction": true
  }'
```

### Escalar Evento de Seguridad

```bash
curl -X PATCH http://localhost:3000/audit/security/events/event-uuid/escalate \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "newSeverity": "critical",
    "reason": "Pattern indicates potential account compromise",
    "assignTo": "security-admin-uuid",
    "sendUrgentNotification": true
  }'
```

### Solicitar Exportación de Datos

```bash
curl -X POST http://localhost:3000/audit/data/export \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "dataCategories": ["personal", "behavioral", "content"],
    "format": "json",
    "includeMedia": true,
    "notificationEmail": "user@example.com"
  }'
```

### Solicitar Eliminación de Datos

```bash
curl -X POST http://localhost:3000/audit/data/deletion \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-uuid-here",
    "dataCategories": ["behavioral"],
    "reason": "User no longer wants activity tracked",
    "confirmed": true,
    "anonymizeInstead": false
  }'
```

### Generar Reporte de Compliance

```bash
curl -X POST http://localhost:3000/audit/reports/generate \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "reportType": "gdpr",
    "fromDate": "2024-01-01T00:00:00Z",
    "toDate": "2024-01-31T23:59:59Z",
    "format": "pdf",
    "includeDetails": true
  }'
```

### Actualizar Configuración de Compliance

```bash
curl -X PATCH http://localhost:3000/audit/settings \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "auditLoggingEnabled": true,
    "logRetentionDays": 365,
    "granularConsentEnabled": true,
    "requireIdentityVerification": true,
    "gdprResponseDays": 30,
    "autoNotifyBreaches": true,
    "alertSeverityThreshold": "warning"
  }'
```

---

## Flujo de Auditoría y Compliance

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    FLUJO DE AUDITORÍA Y GDPR                             │
└─────────────────────────────────────────────────────────────────────────┘

1. CAPTURA DE EVENTOS
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Usuario    │ -> │   Sistema    │ -> │   Guardar    │
   │   Acción     │    │   Detecta    │    │   AuditLog   │
   └──────────────┘    └──────────────┘    └──────────────┘

2. GESTIÓN DE CONSENTIMIENTOS
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Usuario    │ -> │   Registrar  │ -> │   Verificar  │
   │   Decide     │    │   Consent    │    │   Antes Uso  │
   └──────────────┘    └──────────────┘    └──────────────┘

3. SOLICITUDES GDPR
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Usuario    │ -> │   Crear      │ -> │   Admin      │
   │   Solicita   │    │   Request    │    │   Procesa    │
   └──────────────┘    └──────────────┘    └──────────────┘

4. RETENCIÓN DE DATOS
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Política   │ -> │   Scheduler  │ -> │   Ejecutar   │
   │   Definida   │    │   Verifica   │    │   Acción     │
   └──────────────┘    └──────────────┘    └──────────────┘

5. EVENTOS DE SEGURIDAD
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Detectar   │ -> │   Evaluar    │ -> │   Resolver/  │
   │   Anomalía   │    │   Severidad  │    │   Escalar    │
   └──────────────┘    └──────────────┘    └──────────────┘
```

---

## Notas Importantes

1. **GDPR Compliance**: El sistema está diseñado para cumplir con los artículos 15-21 del GDPR
2. **Deadline GDPR**: Por defecto, las solicitudes GDPR deben responderse en 30 días
3. **Retención de Logs**: Configurar políticas de retención para evitar almacenamiento excesivo
4. **Verificación de Identidad**: Para solicitudes GDPR sensibles, se recomienda verificar identidad
5. **Eventos de Seguridad**: Los eventos críticos generan notificaciones automáticas
6. **Dry Run**: Siempre ejecutar políticas de retención en modo simulación primero
7. **Exportación de Datos**: Los archivos de exportación expiran después de un período configurable
8. **Anonimización**: Considerar anonimización como alternativa a eliminación cuando sea posible
