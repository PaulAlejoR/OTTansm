# Moderation Module

Módulo de moderación de contenido y usuarios para la plataforma OTT. Proporciona funcionalidades completas para gestión de reportes, acciones de moderación, sistema de apelaciones, análisis de contenido y protección de la comunidad.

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

### IModerationReport

```typescript
interface IModerationReport {
  id: string;
  reportedBy: string;
  resourceType: ResourceType;
  resourceId: string;
  reason: ReportReason;
  description?: string;
  severity: ModerationSeverity;
  status: ModerationReportStatus;
  reviewedBy?: string;
  resolution?: ModerationResolution;
  resolutionNotes?: string;
  evidenceUrls?: string[];
  screenshots?: string[];
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  reviewedAt?: Date;
  resolvedAt?: Date;
}
```

### IModerationAction

```typescript
interface IModerationAction {
  id: string;
  targetUserId: string;
  moderatorId: string;
  actionType: ModerationActionType;
  reason: string;
  reportId?: string;
  durationDays?: number;
  expiresAt?: Date;
  isActive: boolean;
  isReverted: boolean;
  revertedAt?: Date;
  revertedBy?: string;
  internalNotes?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
```

### IUserModerationStatus

```typescript
interface IUserModerationStatus {
  userId: string;
  warningCount: number;
  suspensionCount: number;
  isSuspended: boolean;
  suspendedUntil?: Date;
  isBanned: boolean;
  bannedAt?: Date;
  bannedUntil?: Date;
  isPermanentBan: boolean;
  canInteract: boolean;
  canPost: boolean;
  canComment: boolean;
  canUpload: boolean;
  reputationScore: number;
  lastModerationAction?: Date;
}
```

### IModerationNote

```typescript
interface IModerationNote {
  id: string;
  userId: string;
  moderatorId: string;
  note: string;
  isInternal: boolean;
  severity?: ModerationSeverity;
  createdAt: Date;
}
```

### ICommentReport

```typescript
interface ICommentReport {
  id: string;
  commentId: string;
  reportedBy: string;
  reason: ReportReason;
  description?: string;
  status: ReportStatus;
  reviewedBy?: string;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### IAppeal

```typescript
interface IAppeal {
  id: string;
  userId: string;
  reportId?: string;
  actionId?: string;
  explanation: string;
  evidenceUrls?: string[];
  status: 'pending' | 'reviewing' | 'accepted' | 'rejected';
  reviewedBy?: string;
  resolution?: string;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### IModerationStats

```typescript
interface IModerationStats {
  period: {
    startDate: Date;
    endDate: Date;
  };
  totalReports: number;
  pendingReports: number;
  reviewingReports: number;
  resolvedReports: number;
  dismissedReports: number;
  reportsByReason: Record<ReportReason, number>;
  reportsBySeverity: Record<ModerationSeverity, number>;
  reportsByResourceType: Record<ResourceType, number>;
  actionsTaken: number;
  actionsByType: Record<ModerationActionType, number>;
  warningsIssued: number;
  suspensionsIssued: number;
  bansIssued: number;
  contentRemoved: number;
  averageResolutionTime: number;
  moderatorPerformance?: IMod eratorPerformance[];
}
```

### IModeratorPerformance

```typescript
interface IModeratorPerformance {
  moderatorId: string;
  moderatorName: string;
  reportsReviewed: number;
  averageTimeToReview: number;
  actionsT aken: number;
  accuracy?: number;
}
```

---

## Enums

### ReportReason

| Valor | Descripción |
|-------|-------------|
| `SPAM` | Contenido spam o no deseado |
| `HARASSMENT` | Acoso o intimidación |
| `HATE_SPEECH` | Discurso de odio |
| `VIOLENCE` | Contenido violento o gráfico |
| `ADULT_CONTENT` | Contenido adulto o sexual |
| `MISINFORMATION` | Información falsa o engañosa |
| `OTHER` | Otra razón |

### ModerationReportStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING` | Pendiente de revisión |
| `REVIEWING` | En revisión |
| `RESOLVED` | Resuelto con acción |
| `DISMISSED` | Rechazado sin acción |
| `ESCALATED` | Escalado a nivel superior |

### ModerationSeverity

| Valor | Descripción |
|-------|-------------|
| `LOW` | Baja severidad |
| `MEDIUM` | Severidad media |
| `HIGH` | Alta severidad |
| `CRITICAL` | Severidad crítica |

### ModerationActionType

| Valor | Descripción |
|-------|-------------|
| `WARN` | Advertencia al usuario |
| `MUTE` | Silenciar usuario |
| `SUSPEND` | Suspender usuario |
| `BAN` | Banear usuario |
| `REMOVE_CONTENT` | Eliminar contenido |
| `RESTORE_CONTENT` | Restaurar contenido |
| `APPEAL_ACCEPTED` | Apelación aceptada |
| `APPEAL_REJECTED` | Apelación rechazada |

### ModerationResolution

| Valor | Descripción |
|-------|-------------|
| `NO_ACTION` | No se requiere acción |
| `CONTENT_REMOVED` | Contenido eliminado |
| `USER_WARNED` | Usuario advertido |
| `USER_SUSPENDED` | Usuario suspendido |
| `USER_BANNED` | Usuario baneado |
| `OTHER` | Otra resolución |

### ResourceType

| Valor | Descripción |
|-------|-------------|
| `VIDEO` | Video |
| `COMMENT` | Comentario |
| `CHANNEL` | Canal |
| `USER` | Usuario |
| `PLAYLIST` | Lista de reproducción |
| `MESSAGE` | Mensaje de chat |
| `STREAM` | Stream en vivo |

---

## DTOs

### Report DTOs

#### CreateModerationReportDto

```typescript
class CreateModerationReportDto {
  @IsUUID()
  reportedBy: string;                  // ID del usuario que reporta

  @IsEnum(ResourceType)
  resourceType: ResourceType;          // Tipo de recurso

  @IsUUID()
  resourceId: string;                  // ID del recurso

  @IsEnum(ReportReason)
  reason: ReportReason;                // Razón del reporte

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;                // Descripción detallada

  @IsOptional()
  @IsEnum(ModerationSeverity)
  severity?: ModerationSeverity;       // Severidad (default: MEDIUM)

  @IsOptional()
  @IsArray()
  @IsUrl({}, { each: true })
  @ArrayMaxSize(10)
  evidenceUrls?: string[];             // URLs de evidencia

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  screenshots?: string[];              // Screenshots (base64 o URLs)

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;      // Metadata adicional
}
```

#### QueryModerationReportsDto

```typescript
class QueryModerationReportsDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;                       // Página (default: 1)

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;                      // Límite (default: 20)

  @IsOptional()
  @IsUUID()
  reportedBy?: string;                 // Filtrar por reportador

  @IsOptional()
  @IsUUID()
  reviewedBy?: string;                 // Filtrar por revisor

  @IsOptional()
  @IsEnum(ResourceType)
  resourceType?: ResourceType;         // Filtrar por tipo

  @IsOptional()
  @IsUUID()
  resourceId?: string;                 // Filtrar por recurso

  @IsOptional()
  @IsEnum(ReportReason)
  reason?: ReportReason;               // Filtrar por razón

  @IsOptional()
  @IsEnum(ModerationSeverity)
  severity?: ModerationSeverity;       // Filtrar por severidad

  @IsOptional()
  @IsEnum(ModerationReportStatus)
  status?: ModerationReportStatus;     // Filtrar por estado

  @IsOptional()
  @IsDate()
  startDate?: Date;                    // Fecha inicio

  @IsOptional()
  @IsDate()
  endDate?: Date;                      // Fecha fin

  @IsOptional()
  @IsString()
  sortBy?: string;                     // Ordenar por (default: createdAt)

  @IsOptional()
  @IsEnum(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';          // Orden (default: desc)
}
```

#### CreateCommentReportDto

```typescript
class CreateCommentReportDto {
  @IsUUID()
  commentId: string;                   // ID del comentario

  @IsUUID()
  reportedBy: string;                  // ID del reportador

  @IsEnum(ReportReason)
  reason: ReportReason;                // Razón del reporte

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;                // Descripción adicional
}
```

### Resolution DTOs

#### ResolveModerationReportDto

```typescript
class ResolveModerationReportDto {
  @IsEnum(ModerationResolution)
  resolution: ModerationResolution;    // Tipo de resolución

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  resolutionNotes: string;             // Notas de resolución

  @IsOptional()
  @IsBoolean()
  notifyReporter?: boolean;            // Notificar al reportador

  @IsOptional()
  @IsBoolean()
  notifyTarget?: boolean;              // Notificar al afectado

  @IsOptional()
  @IsObject()
  actionData?: Record<string, any>;    // Datos de acción adicionales
}
```

#### DismissReportDto

```typescript
class DismissReportDto {
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  reason: string;                      // Razón del rechazo

  @IsOptional()
  @IsBoolean()
  notifyReporter?: boolean;            // Notificar al reportador
}
```

#### EscalateReportDto

```typescript
class EscalateReportDto {
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  reason: string;                      // Razón de escalación

  @IsOptional()
  @IsUUID()
  escalateTo?: string;                 // Escalar a moderador específico

  @IsOptional()
  @IsEnum(ModerationSeverity)
  newSeverity?: ModerationSeverity;    // Nueva severidad
}
```

### User Moderation DTOs

#### WarnUserDto

```typescript
class WarnUserDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  reason: string;                      // Razón de la advertencia

  @IsOptional()
  @IsUUID()
  reportId?: string;                   // Reporte asociado

  @IsOptional()
  @IsBoolean()
  notifyByEmail?: boolean;             // Notificar por email (default: true)
}
```

#### SuspendUserDto

```typescript
class SuspendUserDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  reason: string;                      // Razón de suspensión

  @IsInt()
  @Min(1)
  @Max(365)
  durationDays: number;                // Duración en días

  @IsOptional()
  @IsUUID()
  reportId?: string;                   // Reporte asociado

  @IsOptional()
  @IsBoolean()
  notifyByEmail?: boolean;             // Notificar por email (default: true)
}
```

#### BanUserDto

```typescript
class BanUserDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  reason: string;                      // Razón del ban

  @IsOptional()
  @IsBoolean()
  isPermanent?: boolean;               // Permanente (default: true)

  @IsOptional()
  @IsInt()
  @Min(1)
  durationDays?: number;               // Duración si no es permanente

  @IsOptional()
  @IsUUID()
  reportId?: string;                   // Reporte asociado

  @IsOptional()
  @IsBoolean()
  notifyByEmail?: boolean;             // Notificar por email (default: true)
}
```

#### UnbanUserDto

```typescript
class UnbanUserDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsString()
  @MinLength(10)
  @MaxLength(500)
  reason: string;                      // Razón del unban
}
```

### Content Moderation DTOs

#### RemoveContentDto

```typescript
class RemoveContentDto {
  @IsEnum(ResourceType)
  resourceType: ResourceType;          // Tipo de contenido

  @IsUUID()
  resourceId: string;                  // ID del contenido

  @IsString()
  @MinLength(10)
  @MaxLength(1000)
  reason: string;                      // Razón de eliminación

  @IsOptional()
  @IsUUID()
  reportId?: string;                   // Reporte asociado

  @IsOptional()
  @IsBoolean()
  notifyOwner?: boolean;               // Notificar propietario (default: true)
}
```

#### RestoreContentDto

```typescript
class RestoreContentDto {
  @IsEnum(ResourceType)
  resourceType: ResourceType;          // Tipo de contenido

  @IsUUID()
  resourceId: string;                  // ID del contenido

  @IsString()
  @MinLength(10)
  @MaxLength(500)
  reason: string;                      // Razón de restauración
}
```

### Moderation Note DTOs

#### AddModerationNoteDto

```typescript
class AddModerationNoteDto {
  @IsUUID()
  userId: string;                      // ID del usuario

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  note: string;                        // Nota

  @IsOptional()
  @IsBoolean()
  isInternal?: boolean;                // Nota interna (default: true)

  @IsOptional()
  @IsEnum(ModerationSeverity)
  severity?: ModerationSeverity;       // Severidad relacionada
}
```

### Bulk DTOs

#### BulkResolveReportsDto

```typescript
class BulkResolveReportsDto {
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  reportIds: string[];                 // IDs de reportes

  @IsEnum(ModerationResolution)
  resolution: ModerationResolution;    // Resolución común

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  resolutionNotes: string;             // Notas comunes
}
```

#### BulkAssignReportsDto

```typescript
class BulkAssignReportsDto {
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  reportIds: string[];                 // IDs de reportes

  @IsUUID()
  moderatorId: string;                 // ID del moderador asignado
}
```

#### BulkDismissReportsDto

```typescript
class BulkDismissReportsDto {
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  reportIds: string[];                 // IDs de reportes

  @IsString()
  @MinLength(10)
  @MaxLength(500)
  reason: string;                      // Razón del rechazo
}
```

---

## Endpoints REST

### User Report Endpoints

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/moderation/reports` | Crear reporte | User |
| `GET` | `/moderation/reports` | Listar mis reportes | User |
| `GET` | `/moderation/reports/:id` | Obtener reporte por ID | User |

### User Comment Report Endpoints

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/moderation/comment-reports` | Reportar comentario | User |
| `GET` | `/moderation/comment-reports` | Listar mis reportes de comentarios | User |

### Admin Report Management

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/moderation/reports` | Listar todos los reportes | Admin, Moderator |
| `GET` | `/admin/moderation/reports/:id` | Obtener detalle de reporte | Admin, Moderator |
| `PUT` | `/admin/moderation/reports/:id` | Actualizar reporte | Admin, Moderator |
| `POST` | `/admin/moderation/reports/:id/assign` | Asignar moderador | Admin, Moderator |
| `POST` | `/admin/moderation/reports/:id/resolve` | Resolver reporte | Admin, Moderator |
| `POST` | `/admin/moderation/reports/:id/dismiss` | Rechazar reporte | Admin, Moderator |
| `POST` | `/admin/moderation/reports/:id/escalate` | Escalar reporte | Admin, Moderator |
| `GET` | `/admin/moderation/resource/:type/:resourceId/reports` | Reportes de recurso | Admin, Moderator |

### Admin Comment Report Management

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/moderation/comment-reports` | Listar reportes de comentarios | Admin, Moderator |
| `GET` | `/admin/moderation/comment-reports/:id` | Obtener reporte de comentario | Admin, Moderator |
| `POST` | `/admin/moderation/comment-reports/:id/resolve` | Resolver reporte de comentario | Admin, Moderator |

### Moderation Queue

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/moderation/queue` | Obtener cola de moderación | Admin, Moderator |
| `GET` | `/admin/moderation/queue/next` | Obtener siguiente reporte | Admin, Moderator |

### Statistics

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/moderation/stats` | Obtener estadísticas | Admin, Moderator |
| `GET` | `/admin/moderation/stats/counts` | Conteo por estado | Admin, Moderator |

### Bulk Operations

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/admin/moderation/bulk/resolve` | Resolver múltiples reportes | Admin, Moderator |
| `POST` | `/admin/moderation/bulk/assign` | Asignar múltiples reportes | Admin, Moderator |
| `POST` | `/admin/moderation/bulk/dismiss` | Rechazar múltiples reportes | Admin, Moderator |

### User Moderation

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/admin/moderation/users/:userId/status` | Estado de moderación de usuario | Admin, Moderator |
| `GET` | `/admin/moderation/users/:userId/can-interact` | Verificar si puede interactuar | Admin, Moderator |
| `POST` | `/admin/moderation/users/:userId/warn` | Advertir usuario | Admin, Moderator |
| `POST` | `/admin/moderation/users/:userId/suspend` | Suspender usuario | Admin, Moderator |
| `POST` | `/admin/moderation/users/:userId/ban` | Banear usuario | Admin |
| `POST` | `/admin/moderation/users/:userId/unban` | Desbanear usuario | Admin |
| `GET` | `/admin/moderation/users/:userId/notes` | Obtener notas de moderación | Admin, Moderator |
| `POST` | `/admin/moderation/users/:userId/notes` | Agregar nota de moderación | Admin, Moderator |

### Content Moderation

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/admin/moderation/content/remove` | Eliminar contenido | Admin, Moderator |
| `POST` | `/admin/moderation/content/restore` | Restaurar contenido | Admin, Moderator |

---

## Ejemplos de Uso

### Reportes de Usuario

#### Crear Reporte de Video

```bash
curl -X POST http://localhost:3000/moderation/reports \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "reportedBy": "user-uuid",
    "resourceType": "video",
    "resourceId": "video-uuid",
    "reason": "adult_content",
    "description": "Este video contiene contenido inapropiado que viola las políticas de la comunidad",
    "severity": "high",
    "evidenceUrls": ["https://screenshot1.com", "https://screenshot2.com"]
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "report-uuid",
    "status": "pending",
    "createdAt": "2026-01-15T10:00:00Z",
    "estimatedReviewTime": "24 hours"
  },
  "message": "Reporte creado exitosamente. Será revisado en las próximas 24 horas."
}
```

#### Reportar Comentario

```bash
curl -X POST http://localhost:3000/moderation/comment-reports \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "commentId": "comment-uuid",
    "reportedBy": "user-uuid",
    "reason": "harassment",
    "description": "Este comentario contiene acoso e insultos personales"
  }'
```

#### Listar Mis Reportes

```bash
curl -X GET "http://localhost:3000/moderation/reports?page=1&limit=20&status=pending" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "report-uuid-1",
      "resourceType": "video",
      "resourceId": "video-uuid",
      "reason": "spam",
      "status": "reviewing",
      "severity": "medium",
      "createdAt": "2026-01-14T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "totalPages": 1
  }
}
```

### Admin - Gestión de Reportes

#### Listar Todos los Reportes

```bash
curl -X GET "http://localhost:3000/admin/moderation/reports?status=pending&severity=high&page=1&limit=50" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "report-uuid",
      "reportedBy": "user-uuid-1",
      "resourceType": "video",
      "resourceId": "video-uuid",
      "reason": "hate_speech",
      "description": "Contenido con discurso de odio...",
      "severity": "high",
      "status": "pending",
      "evidenceUrls": ["https://evidence1.com"],
      "createdAt": "2026-01-15T09:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 150,
    "totalPages": 3
  }
}
```

#### Asignar Reporte a Moderador

```bash
curl -X POST http://localhost:3000/admin/moderation/reports/{reportId}/assign \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "moderatorId": "moderator-uuid"
  }'
```

#### Resolver Reporte

```bash
curl -X POST http://localhost:3000/admin/moderation/reports/{reportId}/resolve \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "resolution": "content_removed",
    "resolutionNotes": "El video ha sido eliminado por violar la política de contenido adulto. Se ha suspendido al usuario por 7 días.",
    "notifyReporter": true,
    "notifyTarget": true,
    "actionData": {
      "suspensionDays": 7
    }
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "reportId": "report-uuid",
    "status": "resolved",
    "resolution": "content_removed",
    "resolvedAt": "2026-01-15T10:30:00Z",
    "actionsTaken": [
      {
        "type": "remove_content",
        "resourceId": "video-uuid"
      },
      {
        "type": "suspend",
        "userId": "user-uuid",
        "duration": "7 days"
      }
    ]
  },
  "message": "Reporte resuelto exitosamente"
}
```

#### Rechazar Reporte

```bash
curl -X POST http://localhost:3000/admin/moderation/reports/{reportId}/dismiss \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "El contenido reportado no viola las políticas de la comunidad. Es contenido educativo apropiado.",
    "notifyReporter": true
  }'
```

#### Escalar Reporte

```bash
curl -X POST http://localhost:3000/admin/moderation/reports/{reportId}/escalate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "Este caso requiere revisión por parte de administración superior",
    "escalateTo": "senior-moderator-uuid",
    "newSeverity": "critical"
  }'
```

#### Obtener Reportes de un Recurso

```bash
curl -X GET http://localhost:3000/admin/moderation/resource/video/{videoId}/reports \
  -H "Authorization: Bearer {admin_token}"
```

### Cola de Moderación

#### Obtener Estado de Cola

```bash
curl -X GET http://localhost:3000/admin/moderation/queue \
  -H "Authorization: Bearer {moderator_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "pending": 45,
    "reviewing": 12,
    "assignedToMe": 5,
    "byPriority": {
      "critical": 3,
      "high": 15,
      "medium": 20,
      "low": 7
    },
    "bySeverity": {
      "critical": 2,
      "high": 18,
      "medium": 20,
      "low": 5
    },
    "averageWaitTime": "2 hours 15 minutes",
    "oldestPending": {
      "id": "report-uuid",
      "createdAt": "2026-01-14T08:00:00Z",
      "waitingFor": "26 hours"
    }
  }
}
```

#### Obtener Siguiente Reporte

```bash
curl -X GET http://localhost:3000/admin/moderation/queue/next \
  -H "Authorization: Bearer {moderator_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "report-uuid",
    "reportedBy": "user-uuid",
    "resourceType": "comment",
    "resourceId": "comment-uuid",
    "reason": "spam",
    "severity": "medium",
    "description": "Comentario repetitivo con enlaces spam",
    "createdAt": "2026-01-15T08:30:00Z",
    "resourceDetails": {
      "content": "Check out this amazing deal at...",
      "author": "spammer-user",
      "videoTitle": "Best Gaming Moments 2026"
    }
  }
}
```

### Estadísticas

#### Obtener Estadísticas Generales

```bash
curl -X GET "http://localhost:3000/admin/moderation/stats?startDate=2026-01-01&endDate=2026-01-31&groupBy=week" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "period": {
      "startDate": "2026-01-01T00:00:00Z",
      "endDate": "2026-01-31T23:59:59Z"
    },
    "totalReports": 1250,
    "pendingReports": 45,
    "reviewingReports": 12,
    "resolvedReports": 1150,
    "dismissedReports": 43,
    "reportsByReason": {
      "spam": 450,
      "harassment": 200,
      "hate_speech": 150,
      "violence": 100,
      "adult_content": 180,
      "misinformation": 120,
      "other": 50
    },
    "reportsBySeverity": {
      "critical": 25,
      "high": 350,
      "medium": 600,
      "low": 275
    },
    "reportsByResourceType": {
      "video": 700,
      "comment": 400,
      "channel": 80,
      "user": 50,
      "stream": 20
    },
    "actionsTaken": 1150,
    "actionsByType": {
      "warn": 500,
      "mute": 150,
      "suspend": 280,
      "ban": 45,
      "remove_content": 620,
      "restore_content": 10
    },
    "warningsIssued": 500,
    "suspensionsIssued": 280,
    "bansIssued": 45,
    "contentRemoved": 620,
    "averageResolutionTime": 4.5,
    "moderatorPerformance": [
      {
        "moderatorId": "mod-uuid-1",
        "moderatorName": "Moderator Alice",
        "reportsReviewed": 350,
        "averageTimeToReview": 3.2,
        "actionsTaken": 340,
        "accuracy": 0.97
      }
    ]
  }
}
```

#### Obtener Conteos por Estado

```bash
curl -X GET http://localhost:3000/admin/moderation/stats/counts \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "pending": 45,
    "reviewing": 12,
    "resolved": 1150,
    "dismissed": 43,
    "escalated": 5,
    "total": 1255
  }
}
```

### Operaciones Masivas

#### Resolver Múltiples Reportes

```bash
curl -X POST http://localhost:3000/admin/moderation/bulk/resolve \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reportIds": [
      "report-uuid-1",
      "report-uuid-2",
      "report-uuid-3"
    ],
    "resolution": "no_action",
    "resolutionNotes": "Todos los reportes revisados - contenido no viola políticas"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "resolved": 3,
  "message": "3 reportes resueltos exitosamente"
}
```

#### Asignar Múltiples Reportes

```bash
curl -X POST http://localhost:3000/admin/moderation/bulk/assign \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reportIds": [
      "report-uuid-1",
      "report-uuid-2",
      "report-uuid-3",
      "report-uuid-4",
      "report-uuid-5"
    ],
    "moderatorId": "moderator-uuid"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "assigned": 5,
  "message": "5 reportes asignados exitosamente"
}
```

### Moderación de Usuarios

#### Obtener Estado de Moderación

```bash
curl -X GET http://localhost:3000/admin/moderation/users/{userId}/status \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "userId": "user-uuid",
    "warningCount": 2,
    "suspensionCount": 1,
    "isSuspended": false,
    "suspendedUntil": null,
    "isBanned": false,
    "bannedAt": null,
    "isPermanentBan": false,
    "canInteract": true,
    "canPost": true,
    "canComment": true,
    "canUpload": true,
    "reputationScore": 75,
    "lastModerationAction": "2025-12-01T10:00:00Z",
    "history": [
      {
        "actionType": "warn",
        "reason": "Spam in comments",
        "date": "2025-11-15T14:30:00Z",
        "moderator": "mod-alice"
      },
      {
        "actionType": "suspend",
        "reason": "Repeated violations",
        "duration": "7 days",
        "date": "2025-12-01T10:00:00Z",
        "moderator": "mod-bob"
      }
    ]
  }
}
```

#### Advertir Usuario

```bash
curl -X POST http://localhost:3000/admin/moderation/users/{userId}/warn \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "Publicar contenido spam repetidamente en los comentarios",
    "reportId": "report-uuid",
    "notifyByEmail": true
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "actionId": "action-uuid",
    "userId": "user-uuid",
    "actionType": "warn",
    "warningNumber": 3,
    "emailSent": true
  },
  "message": "Usuario advertido exitosamente. Esta es su advertencia #3."
}
```

#### Suspender Usuario

```bash
curl -X POST http://localhost:3000/admin/moderation/users/{userId}/suspend \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "Múltiples violaciones de políticas de comunidad - acoso a otros usuarios",
    "durationDays": 14,
    "reportId": "report-uuid",
    "notifyByEmail": true
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "actionId": "action-uuid",
    "userId": "user-uuid",
    "actionType": "suspend",
    "suspendedUntil": "2026-01-29T10:00:00Z",
    "restrictions": {
      "canLogin": true,
      "canPost": false,
      "canComment": false,
      "canUpload": false,
      "canInteract": false
    }
  },
  "message": "Usuario suspendido por 14 días"
}
```

#### Banear Usuario

```bash
curl -X POST http://localhost:3000/admin/moderation/users/{userId}/ban \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "Violación grave y repetida de términos de servicio - contenido ilegal",
    "isPermanent": true,
    "reportId": "report-uuid",
    "notifyByEmail": true
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "actionId": "action-uuid",
    "userId": "user-uuid",
    "actionType": "ban",
    "isPermanent": true,
    "bannedAt": "2026-01-15T10:00:00Z",
    "restrictions": {
      "accountDisabled": true,
      "canLogin": false,
      "canAccessPlatform": false
    }
  },
  "message": "Usuario baneado permanentemente"
}
```

#### Desbanear Usuario

```bash
curl -X POST http://localhost:3000/admin/moderation/users/{userId}/unban \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "reason": "Apelación revisada y aceptada - ban revertido"
  }'
```

#### Verificar si Usuario Puede Interactuar

```bash
curl -X GET http://localhost:3000/admin/moderation/users/{userId}/can-interact \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "userId": "user-uuid",
    "canInteract": false,
    "reason": "User is currently suspended until 2026-01-29",
    "restrictions": {
      "canPost": false,
      "canComment": false,
      "canUpload": false,
      "canLike": false,
      "canShare": true
    }
  }
}
```

### Notas de Moderación

#### Obtener Notas de Usuario

```bash
curl -X GET http://localhost:3000/admin/moderation/users/{userId}/notes \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "note-uuid-1",
      "userId": "user-uuid",
      "moderatorId": "mod-uuid",
      "moderatorName": "Moderator Alice",
      "note": "Usuario mostró comportamiento agresivo en múltiples videos. Monitorear de cerca.",
      "isInternal": true,
      "severity": "medium",
      "createdAt": "2026-01-10T14:30:00Z"
    },
    {
      "id": "note-uuid-2",
      "userId": "user-uuid",
      "moderatorId": "mod-uuid-2",
      "moderatorName": "Moderator Bob",
      "note": "Usuario contactó al soporte solicitando revisión de suspensión. Caso en proceso.",
      "isInternal": true,
      "severity": "low",
      "createdAt": "2026-01-14T09:15:00Z"
    }
  ],
  "total": 2
}
```

#### Agregar Nota de Moderación

```bash
curl -X POST http://localhost:3000/admin/moderation/users/{userId}/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "note": "Usuario ha mostrado mejoría en comportamiento después de advertencia. Continuar monitoreando.",
    "isInternal": true,
    "severity": "low"
  }'
```

### Moderación de Contenido

#### Eliminar Contenido

```bash
curl -X POST http://localhost:3000/admin/moderation/content/remove \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "resourceType": "video",
    "resourceId": "video-uuid",
    "reason": "Video contiene contenido que viola política de derechos de autor",
    "reportId": "report-uuid",
    "notifyOwner": true
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Contenido eliminado exitosamente",
  "data": {
    "resourceType": "video",
    "resourceId": "video-uuid",
    "removedAt": "2026-01-15T10:00:00Z",
    "notificationSent": true
  }
}
```

#### Restaurar Contenido

```bash
curl -X POST http://localhost:3000/admin/moderation/content/restore \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "resourceType": "video",
    "resourceId": "video-uuid",
    "reason": "Revisión adicional confirmó que el contenido no viola políticas"
  }'
```

---

## Diagrama de Flujo

### Flujo de Reporte de Usuario

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FLUJO DE REPORTE DE USUARIO                          │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│   Usuario    │                            │ ModerationService│
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  1. Encuentra contenido violatorio          │
       │     Ve el video/comentario ofensivo         │
       │                                             │
       │  2. Crear reporte                           │
       ├────────────────────────────────────────────►│
       │     POST /moderation/reports                │
       │     {                                       │
       │       resourceType: "video",                │
       │       resourceId: "uuid",                   │
       │       reason: "hate_speech",                │
       │       description: "...",                   │
       │       severity: "high"                      │
       │     }                                       │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Validar reporte  │
       │                                    │ - Recurso existe │
       │                                    │ - No duplicado   │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Crear registro   │
       │                                    │ status=PENDING   │
       │                                    │ Guardar en DB    │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Clasificar por   │
       │                                    │ severidad        │
       │                                    │ Asignar prioridad│
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Agregar a cola   │
       │                                    │ de moderación    │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Emit Event       │
       │                                    │ report.created   │
       │                                    └────────┬─────────┘
       │                                             │
       │  3. Confirmación                            │
       │◄────────────────────────────────────────────┤
       │     { id, status: "pending",                │
       │       estimatedReview: "24h" }              │
       │                                             │
       │  4. Notificación por email                  │
       │◄────────────────────────────────────────────┤
       │     "Tu reporte ha sido recibido"           │
       │                                             │
```

### Flujo de Revisión de Moderador

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FLUJO DE REVISIÓN DE MODERADOR                          │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│  Moderador   │                            │ ModerationService│
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  1. Obtener siguiente reporte               │
       ├────────────────────────────────────────────►│
       │     GET /admin/moderation/queue/next        │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Buscar reporte   │
       │                                    │ - Prioridad alta │
       │                                    │ - No asignado    │
       │                                    │ - Más antiguo    │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Auto-asignar     │
       │                                    │ status=REVIEWING │
       │                                    └────────┬─────────┘
       │                                             │
       │  2. Reporte asignado                        │
       │◄────────────────────────────────────────────┤
       │     { report, resourceDetails }             │
       │                                             │
       │  3. Revisar contenido                       │
       │     - Ver recurso reportado                 │
       │     - Analizar contexto                     │
       │     - Verificar evidencia                   │
       │                                             │
       │  4. Decisión tomada                         │
       │                                             │
       │  ┌──────────┬──────────┬──────────┐         │
       │  │ Resolver │ Rechazar │ Escalar  │         │
       │  └────┬─────┴─────┬────┴─────┬────┘         │
       │       │           │          │              │
       │       ▼           ▼          ▼              │
       │  POST /resolve  POST /dismiss  POST /escalate│
       ├────────────────────────────────────────────►│
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Procesar decisión│
       │                                    │ Ejecutar acciones│
       │                                    └────────┬─────────┘
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌─────────────────┐          ┌─────────────────┐
       │                    │ RESOLVED        │          │ DISMISSED       │
       │                    │ - Warn user     │          │ - Notify        │
       │                    │ - Remove content│          │   reporter      │
       │                    │ - Suspend/Ban   │          │ - Close case    │
       │                    └─────────────────┘          └─────────────────┘
       │                              │                              │
       │                              └──────────────┬───────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Notificar partes │
       │                                    │ - Reportador     │
       │                                    │ - Afectado       │
       │                                    └────────┬─────────┘
       │                                             │
       │  5. Acción completada                       │
       │◄────────────────────────────────────────────┤
       │                                             │
```

### Flujo de Acciones de Moderación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      ACCIONES DE MODERACIÓN                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                        ┌──────────────────┐
                        │ Reporte Resuelto │
                        │ resolution:      │
                        │ user_warned      │
                        └────────┬─────────┘
                                 │
                 ┌───────────────┼───────────────┐
                 ▼               ▼               ▼
         ┌──────────────┐ ┌─────────────┐ ┌──────────────┐
         │ WARN USER    │ │  SUSPEND    │ │  BAN USER    │
         │ (1st-2nd)    │ │ (3rd+)      │ │ (Severe)     │
         └──────┬───────┘ └──────┬──────┘ └──────┬───────┘
                │                │               │
                │                │               │
       ┌────────▼────────┐ ┌─────▼──────┐ ┌─────▼──────┐
       │ Email:          │ │ Email:     │ │ Email:     │
       │ "Warning #N"    │ │ "Suspended"│ │ "Banned"   │
       │                 │ │ Duration:  │ │ Permanent  │
       │ canInteract:true│ │  7-30 days │ │ or Temp    │
       │ warningCount++  │ │            │ │            │
       └────────┬────────┘ │canPost:    │ │canLogin:   │
                │          │  false     │ │  false     │
                │          │canComment: │ └────────────┘
                │          │  false     │
                │          └────────────┘
                │
                ▼
         ┌──────────────┐
         │ Monitor User │
         │ Next violation│
         │ → Escalate   │
         └──────────────┘


                    ┌──────────────────┐
                    │ Reporte Resuelto │
                    │ resolution:      │
                    │ content_removed  │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ REMOVE CONTENT   │
                    │                  │
                    └────────┬─────────┘
                             │
               ┌─────────────┼─────────────┐
               ▼             ▼             ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │  Video   │  │ Comment  │  │ Channel  │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             │             │             │
        ┌────▼─────────────▼─────────────▼────┐
        │ Update DB: isDeleted = true         │
        │ deletedAt = now()                   │
        │ deletedBy = moderatorId             │
        │ deletionReason = ...                │
        └────────────────┬────────────────────┘
                         │
                ┌────────▼─────────┐
                │ Notify Owner     │
                │ "Content removed"│
                └────────┬─────────┘
                         │
                ┌────────▼─────────┐
                │ Log Action       │
                │ Create restore   │
                │ point (30 days)  │
                └──────────────────┘
```

### Sistema de Puntuación y Escalación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                  SISTEMA DE PUNTUACIÓN Y ESCALACIÓN                          │
└─────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────┐
│                      REPUTATION SCORE                              │
│                                                                    │
│  Start: 100                                                        │
│                                                                    │
│  Actions:                                                          │
│  ├─ Warning: -10 points                                            │
│  ├─ Content Removed: -15 points                                    │
│  ├─ Suspension: -30 points                                         │
│  └─ Ban: -100 points (score = 0)                                   │
│                                                                    │
│  Recovery:                                                         │
│  └─ +2 points per week of good behavior                            │
│                                                                    │
│  Consequences:                                                     │
│  ├─ 100-80: Full privileges                                        │
│  ├─ 79-50: Restricted (slow mode, limited uploads)                │
│  ├─ 49-20: Heavily restricted (comments disabled)                 │
│  └─ <20: Account review required                                   │
└────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────┐
│                     ESCALATION PATH                                │
│                                                                    │
│  Violation #1 → Warning                                            │
│       │                                                            │
│       ├─ 30 days clean → Reset counter                             │
│       │                                                            │
│       └─ Violation #2 → Second Warning                             │
│             │                                                      │
│             ├─ 30 days clean → Keep counter                        │
│             │                                                      │
│             └─ Violation #3 → Suspension (7 days)                  │
│                   │                                                │
│                   ├─ 60 days clean → Reduce to Warning #2          │
│                   │                                                │
│                   └─ Violation #4 → Suspension (30 days)           │
│                         │                                          │
│                         └─ Violation #5 → Permanent Ban            │
│                                                                    │
│  Severe Violation (hate speech, illegal) → Immediate Ban           │
└────────────────────────────────────────────────────────────────────┘
```

---

## Configuración por Defecto

```typescript
const MODERATION_CONFIG = {
  autoAssign: true,                    // Auto-asignar reportes a moderadores
  autoEscalateSeverity: 'high',        // Auto-escalar severidad alta
  escalationThreshold: 24,             // Horas antes de auto-escalar
  maxReportsPerUser: 5,                // Máx reportes por usuario por día
  minReportLength: 10,                 // Caracteres mínimos en descripción
  maxEvidenceFiles: 10,                // Máx archivos de evidencia
  reportRetentionDays: 365,            // Días de retención de reportes
  
  warningExpiry: 90,                   // Días para expirar advertencia
  suspensionLimits: {
    minDays: 1,
    maxDays: 365,
  },
  
  notifyReporter: true,                // Notificar al reportador
  notifyTarget: true,                  // Notificar al afectado
  
  queuePriority: {
    critical: 100,
    high: 10,
    medium: 5,
    low: 1,
  },
};
```

---

## Notas Técnicas

### Sistema de Priorización

Los reportes se priorizan usando una fórmula que considera:
- **Severidad**: critical (4x), high (3x), medium (2x), low (1x)
- **Antigüedad**: +1 punto por hora esperando
- **Tipo de recurso**: video/channel (2x), comment/message (1x)
- **Reportador**: usuarios verificados (+20%), múltiples reportes del mismo recurso (+50%)

### Prevención de Abuso

- Límite de reportes por usuario: 5 por día
- Detección de reportes falsos: penalización al reportador
- Cooldown entre reportes del mismo recurso: 24 horas
- Revisión manual de usuarios con alta tasa de reportes rechazados

### Retención de Datos

- Reportes resueltos: 1 año
- Reportes rechazados: 6 meses
- Acciones de moderación: permanente
- Contenido eliminado: backup 30 días antes de purga definitiva

### Integración con Otros Módulos

- **User Module**: Estado de moderación, suspensiones, bans
- **Video Module**: Eliminación y restauración de videos
- **Comment Module**: Eliminación de comentarios
- **Email Module**: Notificaciones de acciones
- **Analytics Module**: Métricas de moderación

### Permisos

- **Users**: Pueden reportar contenido y ver sus propios reportes
- **Moderators**: Revisar, resolver, rechazar reportes; advertir y suspender usuarios
- **Admins**: Todas las acciones de moderadores + banear usuarios, operaciones masivas
