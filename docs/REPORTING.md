# 🚩 Módulo de Reporting

## Descripción General

El módulo de Reporting proporciona un sistema completo de gestión de reportes de usuarios para la plataforma OTT. Permite a los usuarios reportar contenido inapropiado y a los administradores moderar y resolver estos reportes.

## Índice

- [Estructura de Archivos](#estructura-de-archivos)
- [Enumeraciones](#enumeraciones)
- [Interfaces](#interfaces)
- [DTOs](#dtos)
- [API Endpoints](#api-endpoints)
- [Servicios](#servicios)
- [Hooks](#hooks)
- [Página de Administración](#página-de-administración)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Estructura de Archivos

```
src/
├── types/
│   └── reporting.types.ts      # Tipos, enums, interfaces y DTOs
├── services/
│   └── reporting/
│       ├── index.ts            # Exports del módulo
│       ├── reporting.api.ts    # Cliente API
│       └── reporting.service.ts # Utilidades y formateadores
├── hooks/
│   └── useReporting.ts         # React Query hooks
└── app/
    └── [locale]/(admin)/admin/reporting/
        └── page.tsx            # Panel de administración
```

---

## Enumeraciones

### ResourceType
Tipos de recursos que pueden ser reportados.

```typescript
enum ResourceType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  USER = 'user',
  PLAYLIST = 'playlist',
  LIVE_STREAM = 'live_stream',
  MESSAGE = 'message',
}
```

### ReportReason
Razones por las que se puede reportar contenido.

```typescript
enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  NUDITY = 'nudity',
  FALSE_INFORMATION = 'false_information',
  COPYRIGHT = 'copyright',
  IMPERSONATION = 'impersonation',
  TERRORISM = 'terrorism',
  CHILD_SAFETY = 'child_safety',
  PRIVACY = 'privacy',
  ILLEGAL_CONTENT = 'illegal_content',
  OTHER = 'other',
}
```

### ModerationSeverity
Niveles de severidad de los reportes.

```typescript
enum ModerationSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}
```

### ReportStatus
Estados posibles de un reporte.

```typescript
enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  ESCALATED = 'escalated',
}
```

### ModerationResolution
Tipos de resolución para reportes.

```typescript
enum ModerationResolution {
  NO_ACTION = 'no_action',
  WARNING_ISSUED = 'warning_issued',
  CONTENT_REMOVED = 'content_removed',
  CONTENT_HIDDEN = 'content_hidden',
  USER_SUSPENDED = 'user_suspended',
  USER_BANNED = 'user_banned',
  ACCOUNT_TERMINATED = 'account_terminated',
  REFERRED_TO_LEGAL = 'referred_to_legal',
}
```

---

## Interfaces

### IReport
Interfaz base para un reporte.

```typescript
interface IReport {
  id: string;
  resourceType: ResourceType;
  resourceId: string;
  reason: ReportReason;
  description?: string;
  evidence?: string[];
  severity: ModerationSeverity;
  status: ReportStatus;
  reporterId: string;
  reviewerId?: string;
  resolution?: ModerationResolution;
  resolutionNotes?: string;
  reviewStartedAt?: string;
  resolvedAt?: string;
  escalatedAt?: string;
  escalationReason?: string;
  createdAt: string;
  updatedAt: string;
}
```

### IReportWithDetails
Reporte con información detallada del reporter y reviewer.

```typescript
interface IReportWithDetails extends IReport {
  reporter?: {
    id: string;
    username: string;
    email: string;
  };
  reviewer?: {
    id: string;
    username: string;
  };
  resource?: {
    id: string;
    title?: string;
    url?: string;
  };
}
```

### IReportStatistics
Estadísticas de reportes.

```typescript
interface IReportStatistics {
  total: number;
  pending: number;
  reviewing: number;
  resolved: number;
  dismissed: number;
  escalated: number;
  avgResolutionTimeHours: number;
  byReason: Record<ReportReason, number>;
  byResourceType: Record<ResourceType, number>;
  bySeverity: Record<ModerationSeverity, number>;
}
```

---

## DTOs

### CreateReportDto
Para crear un nuevo reporte.

```typescript
interface CreateReportDto {
  resourceType: ResourceType;
  resourceId: string;
  reason: ReportReason;
  description?: string;
  evidence?: string[];
}
```

### ResolveReportDto
Para resolver un reporte.

```typescript
interface ResolveReportDto {
  resolution: ModerationResolution;
  resolutionNotes?: string;
}
```

### EscalateReportDto
Para escalar un reporte.

```typescript
interface EscalateReportDto {
  reason: string;
}
```

### DismissReportDto
Para desestimar un reporte.

```typescript
interface DismissReportDto {
  reason: string;
}
```

### AssignReviewerDto
Para asignar un revisor.

```typescript
interface AssignReviewerDto {
  reviewerId: string;
}
```

### ReportQueryDto
Para filtrar reportes.

```typescript
interface ReportQueryDto {
  page?: number;
  limit?: number;
  status?: ReportStatus;
  reason?: ReportReason;
  resourceType?: ResourceType;
  severity?: ModerationSeverity;
  reviewerId?: string;
  reporterId?: string;
  startDate?: string;
  endDate?: string;
  sortBy?: 'createdAt' | 'severity' | 'status';
  sortOrder?: 'asc' | 'desc';
}
```

---

## API Endpoints

### Rutas de Usuario

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/reports` | Crear un nuevo reporte |
| GET | `/reports/my-reports` | Obtener mis reportes |
| GET | `/reports/my-reports/:id` | Obtener detalle de mi reporte |
| DELETE | `/reports/my-reports/:id` | Cancelar mi reporte |

### Rutas de Administrador

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/reports` | Listar todos los reportes |
| GET | `/reports/:id` | Obtener un reporte específico |
| PUT | `/reports/:id` | Actualizar un reporte |
| POST | `/reports/:id/assign` | Asignar revisor |
| POST | `/reports/:id/resolve` | Resolver reporte |
| POST | `/reports/:id/escalate` | Escalar reporte |
| POST | `/reports/:id/dismiss` | Desestimar reporte |
| POST | `/reports/:id/start-review` | Iniciar revisión |
| DELETE | `/reports/:id` | Eliminar reporte |

### Rutas de Estadísticas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/reports/statistics` | Estadísticas generales |
| GET | `/reports/statistics/by-reason` | Estadísticas por razón |
| GET | `/reports/statistics/by-type` | Estadísticas por tipo de recurso |
| GET | `/reports/statistics/trends` | Tendencias en el tiempo |

### Acciones en Bloque

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/reports/bulk/resolve` | Resolver múltiples reportes |
| POST | `/reports/bulk/dismiss` | Desestimar múltiples reportes |
| POST | `/reports/bulk/assign` | Asignar múltiples reportes |

---

## Servicios

### reportingApi

Cliente API completo para todas las operaciones de reportes.

```typescript
import { reportingApi } from '@/services/reporting';

// Crear reporte
const report = await reportingApi.createReport({
  resourceType: ResourceType.VIDEO,
  resourceId: 'video-123',
  reason: ReportReason.SPAM,
  description: 'Este video contiene spam',
});

// Obtener reportes (admin)
const reports = await reportingApi.getReports({
  status: ReportStatus.PENDING,
  severity: ModerationSeverity.HIGH,
  page: 1,
  limit: 20,
});

// Resolver reporte
await reportingApi.resolveReport('report-id', {
  resolution: ModerationResolution.CONTENT_REMOVED,
  resolutionNotes: 'Contenido eliminado por violar las políticas',
});

// Escalar reporte
await reportingApi.escalateReport('report-id', {
  reason: 'Requiere revisión legal',
});
```

### Funciones de Utilidad

```typescript
import {
  getResourceTypeName,
  getResourceTypeIcon,
  getReportReasonName,
  getReportReasonIcon,
  isCriticalReason,
  getSeverityName,
  getSeverityColor,
  getSeverityIcon,
  getSeverityLevel,
  getReportStatusName,
  getReportStatusColor,
  getReportStatusIcon,
  getResolutionName,
  getResolutionIcon,
  calculateResolutionRate,
  getSystemHealth,
  isReportOpen,
  canResolveReport,
  canEscalateReport,
  canDismissReport,
  formatRelativeTime,
  formatResolutionTime,
  getReportPriority,
  sortByPriority,
} from '@/services/reporting';

// Ejemplos
getResourceTypeName(ResourceType.VIDEO); // 'Video'
getReportReasonIcon(ReportReason.SPAM); // '📧'
isCriticalReason(ReportReason.CHILD_SAFETY); // true
getSeverityLevel(ModerationSeverity.CRITICAL); // 4
getSystemHealth(stats); // { status: 'healthy', label: 'Saludable' }
```

---

## Hooks

### Hooks de Usuario

```typescript
import {
  useMyReports,
  useMyReport,
  useCreateReport,
  useCancelMyReport,
} from '@/hooks/useReporting';

// Listar mis reportes
const { data, isLoading } = useMyReports({ page: 1, limit: 10 });

// Obtener un reporte específico
const { data: report } = useMyReport('report-id');

// Crear un reporte
const createReport = useCreateReport();
await createReport.mutateAsync({
  resourceType: ResourceType.COMMENT,
  resourceId: 'comment-123',
  reason: ReportReason.HARASSMENT,
});

// Cancelar un reporte
const cancelReport = useCancelMyReport();
await cancelReport.mutateAsync('report-id');
```

### Hooks de Administrador

```typescript
import {
  useReports,
  useReport,
  useUpdateReport,
  useAssignReviewer,
  useResolveReport,
  useEscalateReport,
  useDismissReport,
  useDeleteReport,
  useStartReview,
} from '@/hooks/useReporting';

// Listar reportes con filtros
const { data } = useReports({
  status: ReportStatus.PENDING,
  severity: ModerationSeverity.HIGH,
});

// Resolver un reporte
const resolveReport = useResolveReport();
await resolveReport.mutateAsync({
  reportId: 'report-id',
  data: {
    resolution: ModerationResolution.WARNING_ISSUED,
    resolutionNotes: 'Se emitió advertencia al usuario',
  },
});

// Escalar un reporte
const escalateReport = useEscalateReport();
await escalateReport.mutateAsync({
  reportId: 'report-id',
  data: { reason: 'Contenido requiere revisión legal' },
});
```

### Hooks de Estadísticas

```typescript
import {
  useReportStatistics,
  useReportsByReason,
  useReportsByType,
  useReportTrends,
} from '@/hooks/useReporting';

const { data: stats } = useReportStatistics();
const { data: byReason } = useReportsByReason();
const { data: trends } = useReportTrends('month');
```

### Hooks Combinados

```typescript
import {
  useModerationDashboard,
  useReportDetail,
} from '@/hooks/useReporting';

// Dashboard completo
const {
  statistics,
  pendingReports,
  escalatedReports,
  isLoading,
} = useModerationDashboard();

// Detalle de reporte con controles
const {
  report,
  isLoading,
  resolve,
  escalate,
  dismiss,
  startReview,
} = useReportDetail('report-id');
```

---

## Página de Administración

La página de administración (`/admin/reporting`) incluye:

### Tabs Disponibles

1. **Overview** - Dashboard con estadísticas generales
   - Estado del sistema (saludable/advertencia/crítico)
   - Contadores de reportes por estado
   - Tasa de resolución
   - Distribución por razón y tipo de recurso
   - Distribución por severidad

2. **Pendientes** - Reportes que requieren atención
   - Lista filtrable de reportes pendientes
   - Acciones rápidas: Revisar, Resolver, Escalar, Desestimar

3. **Escalados** - Reportes que han sido escalados
   - Reportes de alta prioridad
   - Información de escalamiento

4. **Todos** - Vista completa de reportes
   - Todos los filtros disponibles
   - Búsqueda y ordenamiento

5. **Resueltos** - Historial de reportes resueltos
   - Información de resolución
   - Notas del moderador

### Características

- Filtros por estado, razón, severidad, tipo de recurso
- Indicadores visuales de severidad (colores de borde)
- Modal de resolución con opciones predefinidas
- Paginación de resultados
- Tiempo relativo de creación
- Información del reporter y reviewer

---

## Ejemplos de Uso

### Crear un Reporte desde un Componente

```tsx
import { useCreateReport } from '@/hooks/useReporting';
import { ResourceType, ReportReason } from '@/types/reporting.types';

function ReportButton({ videoId }: { videoId: string }) {
  const createReport = useCreateReport();
  const [reason, setReason] = useState<ReportReason>(ReportReason.SPAM);
  const [description, setDescription] = useState('');

  const handleReport = async () => {
    await createReport.mutateAsync({
      resourceType: ResourceType.VIDEO,
      resourceId: videoId,
      reason,
      description,
    });
    alert('Reporte enviado correctamente');
  };

  return (
    <div>
      <select value={reason} onChange={(e) => setReason(e.target.value)}>
        {Object.values(ReportReason).map((r) => (
          <option key={r} value={r}>{getReportReasonName(r)}</option>
        ))}
      </select>
      <textarea 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
      />
      <button onClick={handleReport} disabled={createReport.isPending}>
        Reportar
      </button>
    </div>
  );
}
```

### Dashboard de Moderación Personalizado

```tsx
import { useModerationDashboard } from '@/hooks/useReporting';
import {
  getSystemHealth,
  calculateResolutionRate,
} from '@/services/reporting';

function ModerationSummary() {
  const { statistics, pendingReports, escalatedReports, isLoading } = useModerationDashboard();

  if (isLoading) return <Spinner />;

  const health = getSystemHealth(statistics);
  const resolutionRate = calculateResolutionRate(statistics);

  return (
    <div>
      <h2>Estado: {health.label}</h2>
      <p>Pendientes: {statistics.pending}</p>
      <p>Escalados: {statistics.escalated}</p>
      <p>Tasa de resolución: {resolutionRate}%</p>
      
      <h3>Reportes Críticos</h3>
      {escalatedReports.map(report => (
        <ReportCard key={report.id} report={report} />
      ))}
    </div>
  );
}
```

### Verificar Razones Críticas

```tsx
import { isCriticalReason, getReportReasonIcon } from '@/services/reporting';

function ReportReasonBadge({ reason }: { reason: ReportReason }) {
  const isCritical = isCriticalReason(reason);
  
  return (
    <span className={isCritical ? 'bg-red-100 text-red-800' : 'bg-gray-100'}>
      {getReportReasonIcon(reason)} {getReportReasonName(reason)}
      {isCritical && ' ⚠️'}
    </span>
  );
}
```

---

## Constantes

### Colores de Estado

```typescript
const REPORT_STATUS_COLORS = {
  [ReportStatus.PENDING]: 'yellow',
  [ReportStatus.REVIEWING]: 'blue',
  [ReportStatus.RESOLVED]: 'green',
  [ReportStatus.DISMISSED]: 'gray',
  [ReportStatus.ESCALATED]: 'red',
};
```

### Colores de Severidad

```typescript
const SEVERITY_COLORS = {
  [ModerationSeverity.LOW]: 'green',
  [ModerationSeverity.MEDIUM]: 'yellow',
  [ModerationSeverity.HIGH]: 'orange',
  [ModerationSeverity.CRITICAL]: 'red',
};
```

### Razones Críticas

```typescript
const CRITICAL_REASONS = [
  ReportReason.TERRORISM,
  ReportReason.CHILD_SAFETY,
  ReportReason.VIOLENCE,
  ReportReason.ILLEGAL_CONTENT,
];
```

---

## Notas de Implementación

1. **Severidad Automática**: El backend puede calcular automáticamente la severidad basándose en la razón del reporte.

2. **Notificaciones**: Considerar implementar notificaciones cuando:
   - Un reporte es escalado
   - Un reporte crítico es recibido
   - Un reporte es resuelto

3. **Audit Trail**: Todos los cambios de estado deben ser registrados para auditoría.

4. **Rate Limiting**: Implementar límites en la creación de reportes por usuario.

5. **Priorización**: Los reportes se priorizan por:
   - Severidad (critical > high > medium > low)
   - Razón (razones críticas primero)
   - Antigüedad

---

## Changelog

### v1.0.0
- Implementación inicial del módulo de Reporting
- CRUD completo de reportes
- Panel de administración con 5 tabs
- Estadísticas y métricas
- Acciones de moderación (resolver, escalar, desestimar)
- Hooks de React Query
- Documentación completa
