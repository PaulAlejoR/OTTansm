# Documentacion de Reporting - Frontend Integration

## Informacion General

### Base URL
```
http://localhost:4000/api
```

### Swagger Documentation
```
http://localhost:4000/api/docs
```

---

## Modelos e Interfaces TypeScript

### Entidades Principales

#### ReportEntity
```typescript
interface ReportEntity {
  id: string;
  reportedBy: string;                // UUID del usuario que reporta
  reviewedBy?: string | null;        // UUID del reviewer
  resourceType: ResourceType;        // Tipo de recurso reportado
  resourceId: string;                // UUID del recurso
  reason: ReportReason;              // Razon del reporte
  description?: string | null;       // Descripcion detallada
  severity: ModerationSeverity;      // Severidad del reporte
  status: ReportStatus;              // Estado del reporte
  resolution?: ModerationResolution | null;
  resolutionNotes?: string | null;
  resolvedAt?: Date | null;
  evidenceUrls: string[];            // URLs de evidencia
  screenshots: string[];             // Capturas de pantalla
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
```

#### CommentReportEntity
```typescript
interface CommentReportEntity {
  id: string;
  commentId: string;
  reportedBy: string;
  reviewedBy?: string | null;
  reason: ReportReason;
  description?: string | null;
  status: ReportStatus;
  resolutionNotes?: string | null;
  reviewedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
```

#### ReportWithDetailsEntity
```typescript
interface ReportWithDetailsEntity extends ReportEntity {
  reporter?: {
    id: string;
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  };
  reviewer?: {
    id: string;
    username: string;
    displayName: string | null;
  } | null;
  resource?: Record<string, any>;
}
```

#### ReportStatisticsEntity
```typescript
interface ReportStatisticsEntity {
  total: number;
  pending: number;
  reviewing: number;
  resolved: number;
  dismissed: number;
  escalated: number;
  byReason: Record<string, number>;
  byResourceType: Record<string, number>;
  bySeverity: Record<string, number>;
  avgResolutionTimeHours: number;
}
```

---

### Enums

```typescript
enum ResourceType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  USER = 'user',
  PLAYLIST = 'playlist',
  LIVE_STREAM = 'live_stream',
  MESSAGE = 'message'
}

enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  NUDITY = 'nudity',
  HARMFUL_CONTENT = 'harmful_content',
  MISLEADING = 'misleading',
  COPYRIGHT = 'copyright',
  PRIVACY_VIOLATION = 'privacy_violation',
  SCAM = 'scam',
  IMPERSONATION = 'impersonation',
  OTHER = 'other'
}

enum ModerationSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  ESCALATED = 'escalated'
}

enum ModerationResolution {
  NO_ACTION = 'no_action',
  WARNING_ISSUED = 'warning_issued',
  CONTENT_REMOVED = 'content_removed',
  CONTENT_RESTRICTED = 'content_restricted',
  ACCOUNT_SUSPENDED = 'account_suspended',
  ACCOUNT_BANNED = 'account_banned',
  REFERRED_TO_LAW = 'referred_to_law'
}
```

---

### DTOs

#### CreateReportDto
```typescript
interface CreateReportDto {
  resourceType: ResourceType;
  resourceId: string;                // UUID del recurso
  reason: ReportReason;
  description?: string;              // Max 2000 chars
  severity?: ModerationSeverity;     // Default: medium
  evidenceUrls?: string[];           // URLs de evidencia
  screenshots?: string[];            // Capturas de pantalla
  metadata?: Record<string, any>;
}
```

#### UpdateReportDto
```typescript
interface UpdateReportDto {
  status?: ReportStatus;
  resolution?: ModerationResolution;
  resolutionNotes?: string;
  severity?: ModerationSeverity;
}
```

#### ReportQueryDto
```typescript
interface ReportQueryDto {
  page?: number;                     // Default: 1
  limit?: number;                    // Default: 20
  status?: ReportStatus;
  reason?: ReportReason;
  resourceType?: ResourceType;
  severity?: ModerationSeverity;
  reportedBy?: string;               // UUID
  fromDate?: string;                 // ISO date
  toDate?: string;                   // ISO date
  sortBy?: 'createdAt' | 'severity' | 'status';
  sortOrder?: 'asc' | 'desc';
}
```

---

## Mapa de Rutas

### Rutas Protegidas - Usuario

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/reports` | Crear nuevo reporte |
| GET | `/reports/me` | Obtener mis reportes |
| GET | `/reports/me/:id` | Obtener mi reporte por ID |
| DELETE | `/reports/me/:id` | Cancelar mi reporte |

### Rutas Admin - Gestion de Reportes

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/reports` | Listar todos los reportes | admin, moderator |
| GET | `/reports/:id` | Obtener reporte por ID | admin, moderator |
| PATCH | `/reports/:id` | Actualizar reporte | admin, moderator |
| PATCH | `/reports/:id/assign` | Asignar reviewer | admin |
| PATCH | `/reports/:id/resolve` | Resolver reporte | admin, moderator |
| PATCH | `/reports/:id/escalate` | Escalar reporte | admin, moderator |
| PATCH | `/reports/:id/dismiss` | Desestimar reporte | admin, moderator |
| DELETE | `/reports/:id` | Eliminar reporte | admin |

### Rutas de Estadisticas

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/reports/statistics` | Obtener estadisticas | admin, moderator |
| GET | `/reports/statistics/by-reason` | Estadisticas por razon | admin |
| GET | `/reports/statistics/by-type` | Estadisticas por tipo | admin |
| GET | `/reports/statistics/trends` | Tendencias de reportes | admin |

---

## Endpoints Detallados

### 1. Crear Reporte

**Endpoint:** `POST /reports`

**Headers:**
```json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer {accessToken}"
}
```

**Request Body:**
```json
{
  "resourceType": "video",
  "resourceId": "550e8400-e29b-41d4-a716-446655440000",
  "reason": "spam",
  "description": "Este video contiene contenido promocional no solicitado",
  "severity": "medium",
  "evidenceUrls": ["https://example.com/evidence1.jpg"],
  "screenshots": ["data:image/png;base64,..."]
}
```

**Response (201 Created):**
```json
{
  "id": "report-uuid",
  "resourceType": "video",
  "resourceId": "video-uuid",
  "reason": "spam",
  "status": "pending",
  "severity": "medium",
  "createdAt": "2026-01-16T10:00:00.000Z",
  "message": "Report submitted successfully"
}
```

---

### 2. Obtener Todos los Reportes (Admin)

**Endpoint:** `GET /reports`

**Query Parameters:**
```typescript
{
  page: 1,
  limit: 20,
  status: 'pending',
  severity: 'high',
  resourceType: 'video'
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "report-uuid",
      "resourceType": "video",
      "resourceId": "video-uuid",
      "reason": "harassment",
      "description": "Contenido ofensivo...",
      "severity": "high",
      "status": "pending",
      "reporter": {
        "id": "user-uuid",
        "username": "reporter123",
        "displayName": "Reporter"
      },
      "createdAt": "2026-01-15T14:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

---

### 3. Resolver Reporte

**Endpoint:** `PATCH /reports/:id/resolve`

**Request Body:**
```json
{
  "resolution": "content_removed",
  "resolutionNotes": "El contenido ha sido eliminado por violar las politicas de comunidad"
}
```

**Response (200 OK):**
```json
{
  "id": "report-uuid",
  "status": "resolved",
  "resolution": "content_removed",
  "resolutionNotes": "El contenido ha sido eliminado...",
  "resolvedAt": "2026-01-16T12:00:00.000Z",
  "reviewedBy": "admin-uuid"
}
```

---

### 4. Obtener Estadisticas

**Endpoint:** `GET /reports/statistics`

**Response (200 OK):**
```json
{
  "total": 1250,
  "pending": 45,
  "reviewing": 12,
  "resolved": 1100,
  "dismissed": 80,
  "escalated": 13,
  "byReason": {
    "spam": 450,
    "harassment": 280,
    "copyright": 200,
    "hate_speech": 120,
    "other": 200
  },
  "byResourceType": {
    "video": 600,
    "comment": 400,
    "channel": 150,
    "user": 100
  },
  "bySeverity": {
    "low": 300,
    "medium": 600,
    "high": 280,
    "critical": 70
  },
  "avgResolutionTimeHours": 4.5
}
```

---

## Ejemplos de Integracion

### Servicio de Reportes en React

```typescript
import axios from 'axios';

const reportApi = axios.create({
  baseURL: 'http://localhost:4000/api/reports'
});

reportApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class ReportService {
  async createReport(data: CreateReportDto) {
    const response = await reportApi.post('/', data);
    return response.data;
  }

  async getMyReports(params = {}) {
    const response = await reportApi.get('/me', { params });
    return response.data;
  }

  async cancelReport(id: string) {
    const response = await reportApi.delete(`/me/${id}`);
    return response.data;
  }

  // Admin methods
  async getAllReports(params = {}) {
    const response = await reportApi.get('/', { params });
    return response.data;
  }

  async resolveReport(id: string, data: ResolveReportDto) {
    const response = await reportApi.patch(`/${id}/resolve`, data);
    return response.data;
  }

  async getStatistics() {
    const response = await reportApi.get('/statistics');
    return response.data;
  }
}

export default new ReportService();
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Reporte creado |
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Reporte no encontrado |
| 409 | Conflict - Ya existe un reporte similar |
| 422 | Unprocessable Entity - Validacion fallida |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Moderation: `/docs/models/MODERATION.md`
