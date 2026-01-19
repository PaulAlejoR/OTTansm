# Moderation Module - Documentación

Sistema de moderación de contenido y usuarios para la plataforma OTT Gremlins.

## Índice

1. [Descripción General](#descripción-general)
2. [Arquitectura](#arquitectura)
3. [Tipos de Reporte](#tipos-de-reporte)
4. [Acciones de Moderación](#acciones-de-moderación)
5. [API Endpoints](#api-endpoints)
6. [Hooks de React](#hooks-de-react)
7. [Panel de Administración](#panel-de-administración)
8. [Flujos de Trabajo](#flujos-de-trabajo)
9. [Ejemplos de Uso](#ejemplos-de-uso)

---

## Descripción General

El módulo de moderación proporciona herramientas completas para gestionar reportes de usuarios, moderar comentarios, bloquear contenido y mantener la comunidad segura.

### Características Principales

- 🚨 **Sistema de reportes** con priorización automática
- 💬 **Moderación de comentarios** con aprobación/rechazo
- 🚫 **Bloqueo de contenido** con sistema de apelaciones
- 👥 **Acciones sobre usuarios** (warn, mute, suspend, ban)
- 📊 **Estadísticas en tiempo real**
- 📜 **Historial completo** de acciones
- ⚡ **Operaciones masivas**

---

## Arquitectura

```
src/
├── types/
│   └── moderation.types.ts        # Tipos, enums, interfaces, DTOs
├── services/
│   └── moderation/
│       ├── index.ts               # Exports
│       ├── moderation.api.ts      # Cliente API
│       └── moderation.utils.ts    # Utilidades y formateadores
├── hooks/
│   └── useModeration.ts           # React Query hooks
└── app/
    └── [locale]/(admin)/admin/moderation/
        └── page.tsx               # Panel de administración
```

---

## Tipos de Reporte

### Enum `ReportType`

| Valor | Descripción | Icono |
|-------|-------------|-------|
| `VIDEO` | Video reportado | 🎬 |
| `COMMENT` | Comentario reportado | 💬 |
| `USER` | Usuario reportado | 👤 |
| `STREAM` | Stream reportado | 📡 |
| `CHANNEL` | Canal reportado | 📺 |

### Enum `ReportReason`

| Valor | Descripción | Severidad |
|-------|-------------|-----------|
| `SPAM` | Spam o contenido no deseado | Baja |
| `HARASSMENT` | Acoso o intimidación | Alta |
| `HATE_SPEECH` | Discurso de odio | Alta |
| `VIOLENCE` | Contenido violento | Alta |
| `SEXUAL_CONTENT` | Contenido sexual | Alta |
| `COPYRIGHT` | Violación de derechos de autor | Media |
| `MISINFORMATION` | Desinformación | Media |
| `SCAM` | Estafa o fraude | Alta |
| `OTHER` | Otra razón | Baja |

### Enum `ReportStatus`

| Valor | Descripción | Icono |
|-------|-------------|-------|
| `PENDING` | Pendiente de revisión | ⏳ |
| `IN_REVIEW` | En proceso de revisión | 🔍 |
| `RESOLVED` | Resuelto con acción | ✅ |
| `DISMISSED` | Rechazado sin acción | ❌ |
| `ESCALATED` | Escalado a nivel superior | ⬆️ |

### Enum `ReportPriority`

| Valor | Descripción | Nivel |
|-------|-------------|-------|
| `LOW` | Baja prioridad | 1 |
| `MEDIUM` | Prioridad media | 2 |
| `HIGH` | Alta prioridad | 3 |
| `CRITICAL` | Prioridad crítica | 4 |

---

## Acciones de Moderación

### Enum `ModerationAction`

| Acción | Descripción | Efecto |
|--------|-------------|--------|
| `WARN` | Advertir al usuario | Notificación de advertencia |
| `MUTE` | Silenciar usuario | No puede comentar temporalmente |
| `HIDE` | Ocultar contenido | Contenido no visible públicamente |
| `DELETE` | Eliminar contenido | Contenido eliminado permanentemente |
| `BAN` | Banear usuario | Usuario bloqueado de la plataforma |
| `SUSPEND` | Suspender usuario | Usuario suspendido temporalmente |
| `RESTORE` | Restaurar contenido | Contenido restaurado |

---

## API Endpoints

### Base URL
```
/moderation (usuarios)
/admin/moderation (administradores)
```

### Reportes de Usuario

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/moderation/reports` | Crear reporte |
| `GET` | `/moderation/reports` | Listar mis reportes |
| `GET` | `/moderation/reports/:id` | Ver detalle de reporte |

### Administración de Reportes

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/admin/moderation/reports` | Listar todos los reportes |
| `GET` | `/admin/moderation/reports/:id` | Ver detalle de reporte |
| `PUT` | `/admin/moderation/reports/:id` | Actualizar reporte |
| `POST` | `/admin/moderation/reports/:id/assign` | Asignar moderador |
| `POST` | `/admin/moderation/reports/:id/resolve` | Resolver reporte |
| `POST` | `/admin/moderation/reports/:id/dismiss` | Rechazar reporte |
| `POST` | `/admin/moderation/reports/:id/escalate` | Escalar reporte |

### Moderación de Comentarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/admin/moderation/comments` | Listar comentarios pendientes |
| `POST` | `/admin/moderation/comments/:id/approve` | Aprobar comentario |
| `POST` | `/admin/moderation/comments/:id/reject` | Rechazar comentario |
| `DELETE` | `/admin/moderation/comments/:id` | Eliminar comentario |
| `POST` | `/admin/moderation/comments/bulk` | Acciones masivas |

### Contenido Bloqueado

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/admin/moderation/blocked` | Listar contenido bloqueado |
| `POST` | `/admin/moderation/blocked` | Bloquear contenido |
| `DELETE` | `/admin/moderation/blocked/:id` | Desbloquear contenido |
| `POST` | `/admin/moderation/blocked/:id/appeal` | Procesar apelación |

### Estadísticas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/admin/moderation/stats` | Estadísticas generales |

### Historial

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/admin/moderation/logs` | Historial de acciones |

---

## Hooks de React

### Hooks de Estadísticas

```typescript
import { useModerationStats } from '@/hooks/useModeration';

// Obtener estadísticas con actualización automática cada 30s
const { data: stats, isLoading } = useModerationStats();
```

### Hooks de Reportes

```typescript
import {
  useReports,
  useReport,
  useUpdateReport,
  useResolveReport,
  useDismissReport,
  useEscalateReport,
  useAssignReport,
} from '@/hooks/useModeration';

// Listar reportes con filtros
const { data } = useReports({
  status: ReportStatus.PENDING,
  priority: ReportPriority.HIGH,
  type: ReportType.VIDEO,
});

// Obtener reporte por ID
const { data: report } = useReport('report-id');

// Resolver reporte
const { mutate: resolve } = useResolveReport();
resolve({ id: 'report-id', resolution: 'Contenido eliminado', actionTaken: 'delete' });

// Rechazar reporte
const { mutate: dismiss } = useDismissReport();
dismiss({ id: 'report-id', reason: 'No viola las políticas' });

// Escalar reporte
const { mutate: escalate } = useEscalateReport();
escalate({ id: 'report-id', reason: 'Requiere revisión de administración' });
```

### Hooks de Comentarios

```typescript
import {
  usePendingComments,
  useApproveComment,
  useRejectComment,
  useDeleteModerationComment,
  useBulkModerateComments,
} from '@/hooks/useModeration';

// Listar comentarios pendientes
const { data: comments } = usePendingComments({ status: ContentStatus.UNDER_REVIEW });

// Aprobar comentario
const { mutate: approve } = useApproveComment();
approve('comment-id');

// Rechazar comentario
const { mutate: reject } = useRejectComment();
reject({ id: 'comment-id', reason: 'Spam' });

// Acciones masivas
const { mutate: bulkModerate } = useBulkModerateComments();
bulkModerate({ ids: ['id1', 'id2'], action: 'approve' });
```

### Hooks de Contenido Bloqueado

```typescript
import {
  useBlockedContent,
  useBlockContent,
  useUnblockContent,
  useProcessAppeal,
} from '@/hooks/useModeration';

// Listar contenido bloqueado
const { data } = useBlockedContent({ type: 'video', appealStatus: 'pending' });

// Bloquear contenido
const { mutate: block } = useBlockContent();
block({
  type: 'video',
  contentId: 'video-id',
  reason: 'Violación de derechos de autor',
  isAppealable: true,
});

// Desbloquear contenido
const { mutate: unblock } = useUnblockContent();
unblock({ id: 'blocked-id', reason: 'Error de revisión' });

// Procesar apelación
const { mutate: processAppeal } = useProcessAppeal();
processAppeal({ id: 'blocked-id', approved: true, response: 'Apelación aceptada' });
```

### Hooks de Historial

```typescript
import { useModerationLogs } from '@/hooks/useModeration';

const { data: logs } = useModerationLogs({
  moderatorId: 'moderator-id',
  action: 'ban',
  page: 1,
  limit: 50,
});
```

---

## Panel de Administración

El panel de administración (`/admin/moderation`) incluye:

### Tabs

1. **Resumen**: Estadísticas, estado de cola, gráficos
2. **Reportes**: Lista filtrable, resolución, asignación
3. **Comentarios**: Moderación con acciones masivas
4. **Bloqueados**: Contenido bloqueado, apelaciones
5. **Historial**: Log de todas las acciones

### Características

- ✅ Filtros avanzados por tipo, razón, estado, prioridad
- ✅ Selección múltiple con acciones masivas
- ✅ Modal de resolución con selección de acción
- ✅ Indicadores de prioridad visual
- ✅ Estado de salud de la cola
- ✅ Estadísticas en tiempo real

---

## Flujos de Trabajo

### Flujo de Reporte

```
Usuario reporta contenido
        ↓
Reporte creado (PENDING)
        ↓
Clasificación automática por severidad
        ↓
    ┌───┴───┐
    ↓       ↓
 Crítico   Normal
    ↓       ↓
 Cola       Cola
 urgente   regular
    ↓       ↓
    └───┬───┘
        ↓
Moderador toma el caso (IN_REVIEW)
        ↓
    ┌───┴───┬───────┐
    ↓       ↓       ↓
 Resolver Rechazar Escalar
    ↓       ↓       ↓
RESOLVED DISMISSED ESCALATED
```

### Flujo de Escalación

```
Violation #1 → Advertencia (WARN)
      ↓
30 días sin incidentes → Reset
      ↓ (reincidencia)
Violation #2 → Segunda Advertencia
      ↓ (reincidencia)
Violation #3 → Suspensión 7 días (SUSPEND)
      ↓ (reincidencia)
Violation #4 → Suspensión 30 días
      ↓ (reincidencia)
Violation #5 → Ban permanente (BAN)

Violación grave → Ban inmediato
```

---

## Ejemplos de Uso

### Crear un Reporte (Usuario)

```typescript
import { ModerationApi } from '@/services/moderation';

const report = await ModerationApi.createReport({
  type: ReportType.VIDEO,
  targetId: 'video-123',
  reason: ReportReason.HARASSMENT,
  description: 'Este video contiene acoso hacia una persona específica',
});
```

### Resolver un Reporte (Moderador)

```typescript
import { useResolveReport } from '@/hooks/useModeration';

function ReportResolver({ reportId }) {
  const { mutate: resolve, isPending } = useResolveReport();

  const handleResolve = () => {
    resolve({
      id: reportId,
      resolution: 'Video eliminado por violación de políticas de acoso',
      actionTaken: ModerationAction.DELETE,
    });
  };

  return (
    <button onClick={handleResolve} disabled={isPending}>
      Resolver y Eliminar
    </button>
  );
}
```

### Moderación Masiva de Comentarios

```typescript
import { useBulkModerateComments } from '@/hooks/useModeration';

function BulkCommentModerator({ selectedIds }) {
  const { mutate: bulkModerate, isPending } = useBulkModerateComments();

  const approveAll = () => {
    bulkModerate({
      ids: selectedIds,
      action: 'approve',
    });
  };

  const rejectAll = () => {
    bulkModerate({
      ids: selectedIds,
      action: 'reject',
      reason: 'Spam detectado',
    });
  };

  return (
    <div>
      <button onClick={approveAll}>Aprobar {selectedIds.length}</button>
      <button onClick={rejectAll}>Rechazar {selectedIds.length}</button>
    </div>
  );
}
```

### Verificar Estado de Cola

```typescript
import { useModerationStats } from '@/hooks/useModeration';
import { getQueueHealthStatus } from '@/services/moderation/moderation.utils';

function QueueHealth() {
  const { data: stats } = useModerationStats();
  
  const health = getQueueHealthStatus(
    stats?.pendingReports || 0,
    stats?.byPriority?.critical || 0
  );

  return (
    <div className={`alert alert-${health.status}`}>
      {health.status === 'critical' ? '🔴' : health.status === 'warning' ? '🟡' : '🟢'}
      {health.message}
    </div>
  );
}
```

---

## Utilidades

### Funciones de Formato

```typescript
import {
  getReportTypeName,
  getReportTypeIcon,
  getReportReasonName,
  getReportReasonColor,
  getReportStatusName,
  getReportPriorityName,
  getModerationActionName,
  formatRelativeTime,
  formatModerationDate,
  formatResolutionTime,
} from '@/services/moderation/moderation.utils';

getReportTypeName(ReportType.VIDEO);           // "Video"
getReportTypeIcon(ReportType.VIDEO);           // "🎬"
getReportReasonName(ReportReason.HARASSMENT);  // "Acoso"
getReportReasonColor(ReportReason.HARASSMENT); // "red"
formatRelativeTime('2024-01-15T10:00:00Z');    // "Hace 2 horas"
formatResolutionTime(90);                       // "1h 30m"
```

### Funciones de Filtrado

```typescript
import {
  sortReportsByPriority,
  sortReportsByDate,
  filterReportsByStatus,
  filterPendingReports,
  filterCriticalReports,
} from '@/services/moderation/moderation.utils';

const critical = filterCriticalReports(reports);
const sorted = sortReportsByPriority(reports);
const pending = filterPendingReports(reports);
```

### Funciones de Validación

```typescript
import {
  isReportPending,
  isReportResolved,
  isHighPriorityReport,
  requiresUrgentAttention,
} from '@/services/moderation/moderation.utils';

if (requiresUrgentAttention(report)) {
  notifyModerators('Reporte urgente requiere atención');
}
```

---

## Configuración

### Tiempos de Escalación

| Prioridad | Tiempo máximo |
|-----------|---------------|
| CRITICAL | 1 hora |
| HIGH | 4 horas |
| MEDIUM | 24 horas |
| LOW | 72 horas |

### Límites

| Parámetro | Valor |
|-----------|-------|
| Max reportes/usuario/día | 5 |
| Max descripción | 2000 caracteres |
| Retención de reportes | 1 año |
| Retención de logs | Permanente |

---

## Permisos

| Rol | Permisos |
|-----|----------|
| `USER` | Crear reportes, ver sus reportes |
| `MODERATOR` | Gestionar reportes, comentarios, contenido bloqueado |
| `ADMIN` | Todo + banear usuarios, operaciones masivas, configuración |

---

## Notas de Seguridad

1. **Rate Limiting**: 5 reportes por usuario por día
2. **Prevención de abuso**: Penalización por reportes falsos
3. **Auditoría**: Todas las acciones son registradas
4. **Apelaciones**: Sistema de apelación para contenido bloqueado

---

## Soporte

Para reportar problemas o solicitar mejoras, contactar al equipo de desarrollo.

**Versión**: 1.0.0  
**Última actualización**: Enero 2025
