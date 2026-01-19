# Scheduler API Documentation

API para el sistema de tareas programadas: jobs cron, recurrentes y únicos.

## Base URL

```
/scheduler
```

## Endpoints

### Crear Jobs

#### Crear Job Genérico
```http
POST /scheduler/jobs
```

**Body:**
```json
{
  "name": "Daily Cleanup",
  "jobType": "cleanup",
  "description": "Limpieza diaria de recursos",
  "scheduleType": "cron",
  "scheduleExpression": "0 3 * * *",
  "timezone": "UTC",
  "payload": { "retentionDays": 30 },
  "isActive": true,
  "maxRetries": 3,
  "timeoutSeconds": 300
}
```

#### Crear Job Único (One-Time)
```http
POST /scheduler/jobs/one-time
```

**Body:**
```json
{
  "name": "One-time Report",
  "jobType": "report_generation",
  "description": "Generar reporte una vez",
  "runAt": "2024-01-20T15:00:00Z",
  "timezone": "America/New_York",
  "payload": { "reportType": "monthly" }
}
```

#### Crear Job Recurrente
```http
POST /scheduler/jobs/recurring
```

**Body:**
```json
{
  "name": "Hourly Analytics",
  "jobType": "analytics_aggregation",
  "description": "Agrega métricas cada hora",
  "intervalMinutes": 60,
  "timezone": "UTC",
  "payload": { "metrics": ["views", "likes"] },
  "startImmediately": true
}
```

#### Crear Job Cron
```http
POST /scheduler/jobs/cron
```

**Body:**
```json
{
  "name": "Daily Video Cleanup",
  "jobType": "video_cleanup",
  "description": "Limpia videos huérfanos diariamente",
  "cronExpression": "0 3 * * *",
  "timezone": "America/New_York",
  "payload": {
    "retentionDays": 30,
    "batchSize": 100
  }
}
```

**Response (201 Created):**
```json
{
  "data": {
    "id": "job-uuid",
    "name": "Daily Video Cleanup",
    "jobType": "video_cleanup",
    "scheduleType": "cron",
    "scheduleExpression": "0 3 * * *",
    "timezone": "America/New_York",
    "isActive": true,
    "status": "active",
    "nextRunAt": "2024-01-17T08:00:00.000Z",
    "createdAt": "2024-01-16T10:00:00.000Z"
  }
}
```

---

### Leer Jobs

#### Listar Todos los Jobs
```http
GET /scheduler/jobs
```

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| page | number | Página (default: 1) |
| limit | number | Elementos por página (default: 20) |
| status | JobStatus | Filtrar por estado |
| jobType | JobType | Filtrar por tipo |
| scheduleType | ScheduleType | Filtrar por programación |
| isActive | boolean | Filtrar por activo |
| search | string | Buscar por nombre |
| sortBy | string | Campo de ordenamiento |
| sortOrder | string | asc o desc |

**Response:**
```json
{
  "data": [
    {
      "id": "job-uuid-1",
      "name": "Daily Cleanup",
      "jobType": "cleanup",
      "scheduleType": "cron",
      "scheduleExpression": "0 3 * * *",
      "isActive": true,
      "status": "active",
      "lastRunAt": "2024-01-16T03:00:00.000Z",
      "lastRunStatus": "success",
      "nextRunAt": "2024-01-17T03:00:00.000Z",
      "totalRuns": 45,
      "successfulRuns": 44,
      "failedRuns": 1
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 12,
    "totalPages": 1
  }
}
```

#### Obtener Job por ID
```http
GET /scheduler/jobs/:id
```

#### Jobs Próximos a Ejecutar
```http
GET /scheduler/jobs/upcoming
```

#### Jobs en Ejecución
```http
GET /scheduler/jobs/running
```

#### Jobs Fallidos
```http
GET /scheduler/jobs/failed
```

---

### Actualizar Jobs

#### Actualizar Job
```http
PATCH /scheduler/jobs/:id
```

**Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "scheduleExpression": "0 4 * * *",
  "timezone": "UTC",
  "payload": { "key": "value" },
  "isActive": true,
  "maxRetries": 5,
  "timeoutSeconds": 600
}
```

#### Pausar Job
```http
PATCH /scheduler/jobs/:id/pause
```

**Body:**
```json
{
  "reason": "Mantenimiento programado"
}
```

#### Reanudar Job
```http
PATCH /scheduler/jobs/:id/resume
```

#### Reprogramar Job
```http
PATCH /scheduler/jobs/:id/reschedule
```

**Body:**
```json
{
  "scheduleExpression": "0 5 * * *",
  "nextRunAt": "2024-01-17T05:00:00Z",
  "timezone": "America/Los_Angeles"
}
```

#### Actualizar Payload
```http
PATCH /scheduler/jobs/:id/payload
```

**Body:**
```json
{
  "payload": { "newKey": "newValue" },
  "merge": true
}
```

#### Reintentar Job Fallido
```http
PATCH /scheduler/jobs/:id/retry
```

#### Actualización Masiva
```http
POST /scheduler/jobs/bulk-update
```

**Body:**
```json
{
  "jobIds": ["job-1", "job-2", "job-3"],
  "updates": {
    "isActive": false,
    "maxRetries": 5
  }
}
```

---

### Ejecutar Jobs

#### Ejecutar Job Inmediatamente
```http
POST /scheduler/jobs/:id/run
```

**Body:**
```json
{
  "payload": {
    "force": true,
    "debug": true
  },
  "skipIfRunning": true
}
```

**Response:**
```json
{
  "data": {
    "id": "job-uuid",
    "executionId": "execution-uuid",
    "status": "running",
    "startedAt": "2024-01-16T10:30:00.000Z",
    "message": "Job execution started"
  }
}
```

---

### Eliminar Jobs

#### Eliminar Job (Soft Delete)
```http
DELETE /scheduler/jobs/:id
```

#### Eliminar Permanentemente
```http
DELETE /scheduler/jobs/:id/permanent
```

---

### Estadísticas

#### Obtener Estadísticas del Scheduler
```http
GET /scheduler/statistics
```

**Response:**
```json
{
  "data": {
    "totalJobs": 15,
    "activeJobs": 12,
    "pausedJobs": 2,
    "runningJobs": 1,
    "failedJobs": 0,
    "byType": {
      "cleanup": 3,
      "analytics_aggregation": 2,
      "email_digest": 1,
      "backup": 1,
      "custom": 8
    },
    "byScheduleType": {
      "cron": 8,
      "recurring": 5,
      "once": 2
    },
    "totalExecutions": 1250,
    "successRate": 98.5,
    "avgExecutionTime": 45.3,
    "upcomingJobs": [
      {
        "id": "job-uuid-1",
        "name": "Hourly Analytics",
        "nextRunAt": "2024-01-16T11:00:00.000Z"
      }
    ]
  }
}
```

---

## Enums

### ScheduleType
```typescript
enum ScheduleType {
  ONCE = 'once',
  RECURRING = 'recurring',
  CRON = 'cron'
}
```

### JobType
```typescript
enum JobType {
  CLEANUP = 'cleanup',
  EMAIL_DIGEST = 'email_digest',
  VIDEO_CLEANUP = 'video_cleanup',
  ANALYTICS_AGGREGATION = 'analytics_aggregation',
  SUBSCRIPTION_CHECK = 'subscription_check',
  NOTIFICATION_CLEANUP = 'notification_cleanup',
  SESSION_CLEANUP = 'session_cleanup',
  CACHE_WARMUP = 'cache_warmup',
  REPORT_GENERATION = 'report_generation',
  BACKUP = 'backup',
  CUSTOM = 'custom'
}
```

### JobStatus
```typescript
enum JobStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  DELETED = 'deleted'
}
```

---

## Expresiones Cron

### Formato
```
* * * * *
│ │ │ │ │
│ │ │ │ └── Día de la semana (0-6, Dom=0)
│ │ │ └──── Mes (1-12)
│ │ └────── Día del mes (1-31)
│ └──────── Hora (0-23)
└────────── Minuto (0-59)
```

### Ejemplos Comunes
| Expresión | Descripción |
|-----------|-------------|
| `* * * * *` | Cada minuto |
| `*/5 * * * *` | Cada 5 minutos |
| `*/15 * * * *` | Cada 15 minutos |
| `*/30 * * * *` | Cada 30 minutos |
| `0 * * * *` | Cada hora |
| `0 */2 * * *` | Cada 2 horas |
| `0 */6 * * *` | Cada 6 horas |
| `0 */12 * * *` | Cada 12 horas |
| `0 0 * * *` | Diario a medianoche |
| `0 3 * * *` | Diario a las 3am |
| `0 12 * * *` | Diario al mediodía |
| `0 0 * * 0` | Semanal (Domingo) |
| `0 0 * * 1` | Semanal (Lunes) |
| `0 0 1 * *` | Mensual (Día 1) |
| `0 9-17 * * 1-5` | Cada hora de 9am a 5pm, Lun-Vie |

---

## Hooks Disponibles

```typescript
// Queries - Jobs
useSchedulerJobs(query?)
useSchedulerJob(jobId)
useJobExecutionHistory(jobId, query?)
useUpcomingJobs(limit?)
useRunningJobs()
useFailedJobs()

// Queries - Statistics
useSchedulerStatistics()

// Mutations - Create
useCreateJob()
useCreateOneTimeJob()
useCreateRecurringJob()
useCreateCronJob()

// Mutations - Update
useUpdateJob()
usePauseJob()
useResumeJob()
useRescheduleJob()
useUpdateJobPayload()
useRetryJob()
useRunJobNow()
useBulkUpdateJobs()

// Mutations - Delete
useDeleteJob()
useDeleteJobPermanent()

// Combined Hooks
useSchedulerDashboard()
useSchedulerJobDetail(jobId)
```

---

## Ejemplo de Uso

### Crear Job Cron
```typescript
import { useCreateCronJob } from '@/hooks/useScheduler';
import { JobType } from '@/types/scheduler.types';

function CreateJobForm() {
  const createCronJob = useCreateCronJob();

  const handleSubmit = async (formData) => {
    await createCronJob.mutateAsync({
      name: formData.name,
      jobType: JobType.CLEANUP,
      cronExpression: '0 3 * * *',
      timezone: 'UTC',
      payload: {
        retentionDays: 30
      }
    });
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Dashboard de Scheduler
```typescript
import { useSchedulerDashboard } from '@/hooks/useScheduler';
import { formatSuccessRate, getStatisticsSummary } from '@/services/scheduler';

function SchedulerDashboard() {
  const { statistics, runningJobs, upcomingJobs, failedJobs, isLoading } = useSchedulerDashboard();

  if (isLoading) return <Loading />;

  const summary = statistics ? getStatisticsSummary(statistics) : null;

  return (
    <div>
      <h2>Estado: {summary?.healthLabel}</h2>
      <p>Tasa de éxito: {formatSuccessRate(statistics?.successRate || 0)}</p>
      <p>Jobs activos: {statistics?.activeJobs}</p>
      <p>En ejecución: {runningJobs.length}</p>
      <p>Fallidos: {failedJobs.length}</p>
    </div>
  );
}
```

### Controlar un Job
```typescript
import { usePauseJob, useResumeJob, useRunJobNow } from '@/hooks/useScheduler';
import { canPauseJob, canResumeJob, canRunJob } from '@/services/scheduler';

function JobControls({ job }) {
  const pauseJob = usePauseJob();
  const resumeJob = useResumeJob();
  const runJobNow = useRunJobNow();

  return (
    <div>
      {canRunJob(job) && (
        <button onClick={() => runJobNow.mutate({ jobId: job.id })}>
          Ejecutar Ahora
        </button>
      )}
      {canPauseJob(job) && (
        <button onClick={() => pauseJob.mutate({ jobId: job.id })}>
          Pausar
        </button>
      )}
      {canResumeJob(job) && (
        <button onClick={() => resumeJob.mutate(job.id)}>
          Reanudar
        </button>
      )}
    </div>
  );
}
```

---

## Utilidades del Servicio

```typescript
import {
  // Job Type
  getJobTypeName,
  getJobTypeIcon,
  formatJobType,
  getJobTypeOptions,

  // Job Status
  getJobStatusName,
  getJobStatusColor,
  getJobStatusIcon,
  isJobActive,
  isJobRunning,
  canRunJob,
  canPauseJob,
  canResumeJob,
  canRetryJob,

  // Schedule Type
  getScheduleTypeName,
  getScheduleTypeIcon,
  getScheduleTypeOptions,

  // Cron
  getCronDescription,
  parseCronExpression,
  isValidCronExpression,
  getNextCronRun,

  // Interval
  formatInterval,
  intervalToSeconds,
  isValidInterval,

  // Duration & Time
  formatDuration,
  formatRelativeTime,
  formatDateTime,
  formatDate,
  formatTime,

  // Statistics
  calculateSuccessRate,
  formatSuccessRate,
  getSuccessRateColor,
  getStatisticsSummary,

  // Job
  getJobSummary,
  getNextRunFormatted,
  getLastRunFormatted,
  getLastRunBadge,
  formatScheduleExpression,

  // Validation
  isValidTimeout,
  isValidRetries,
  isValidJobName,
  isValidDescription,

  // Payload
  formatPayload,
  parsePayload,
  isValidPayload,
} from '@/services/scheduler';
```

---

## Constantes

```typescript
import {
  JOB_TYPE_NAMES,
  JOB_TYPE_ICONS,
  SCHEDULE_TYPE_NAMES,
  JOB_STATUS_NAMES,
  JOB_STATUS_COLORS,
  COMMON_CRON_EXPRESSIONS,
  CRON_EXPRESSION_DESCRIPTIONS,
  COMMON_INTERVALS,
  COMMON_TIMEZONES,
  SCHEDULER_DEFAULTS,
} from '@/types/scheduler.types';
```

---

## Errores Comunes

| Código | Mensaje | Descripción |
|--------|---------|-------------|
| 400 | INVALID_CRON | Expresión cron inválida |
| 400 | INVALID_INTERVAL | Intervalo fuera de rango (1-10080 min) |
| 400 | INVALID_TIMEOUT | Timeout fuera de rango (10-3600 seg) |
| 400 | INVALID_RETRIES | Reintentos fuera de rango (0-10) |
| 401 | UNAUTHORIZED | Token inválido |
| 403 | FORBIDDEN | Requiere rol admin |
| 404 | JOB_NOT_FOUND | Job no encontrado |
| 409 | JOB_ALREADY_RUNNING | El job ya está en ejecución |
| 500 | EXECUTION_FAILED | Error durante la ejecución |

---

## Configuración

### Variables de Entorno
```env
# Scheduler API
NEXT_PUBLIC_SCHEDULER_API_URL=/scheduler

# Defaults
SCHEDULER_DEFAULT_TIMEZONE=UTC
SCHEDULER_DEFAULT_MAX_RETRIES=3
SCHEDULER_DEFAULT_TIMEOUT=300
SCHEDULER_MIN_INTERVAL=1
SCHEDULER_MAX_INTERVAL=10080
```

### Query Keys
```typescript
import { schedulerKeys } from '@/hooks/useScheduler';

// Invalidar cache de jobs
queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });

// Invalidar job específico
queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });

// Invalidar estadísticas
queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });

// Invalidar todo
queryClient.invalidateQueries({ queryKey: schedulerKeys.all });
```
