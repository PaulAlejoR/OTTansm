# Documentacion de Scheduler - Frontend Integration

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

### DTOs Principales

#### CreateSchedulerJobDto
```typescript
interface CreateSchedulerJobDto {
  name: string;                      // Nombre del job (max 100 chars)
  jobType: JobType;                  // Tipo de job
  description?: string;              // Descripcion (max 500 chars)
  scheduleType: ScheduleType;        // Tipo de programacion
  scheduleExpression?: string;       // Expresion cron o intervalo
  timezone?: string;                 // Zona horaria (default: UTC)
  payload?: Record<string, any>;     // Datos del job
  isActive?: boolean;                // Activo (default: true)
  maxRetries?: number;               // Reintentos (0-10, default: 3)
  timeoutSeconds?: number;           // Timeout (10-3600, default: 300)
  nextRunAt?: string;                // Proxima ejecucion (ISO)
}
```

#### CreateOneTimeJobDto
```typescript
interface CreateOneTimeJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  runAt: string;                     // Cuando ejecutar (ISO date)
  payload?: Record<string, any>;
  timezone?: string;
}
```

#### CreateRecurringJobDto
```typescript
interface CreateRecurringJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  intervalMinutes: number;           // Intervalo en minutos (1-10080)
  payload?: Record<string, any>;
  timezone?: string;
  startImmediately?: boolean;        // Iniciar de inmediato
}
```

#### CreateCronJobDto
```typescript
interface CreateCronJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  cronExpression: string;            // Expresion cron (5-6 campos)
  payload?: Record<string, any>;
  timezone?: string;
}
```

#### UpdateSchedulerJobDto
```typescript
interface UpdateSchedulerJobDto {
  name?: string;
  description?: string;
  scheduleExpression?: string;
  timezone?: string;
  payload?: Record<string, any>;
  isActive?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
}
```

#### RunJobNowDto
```typescript
interface RunJobNowDto {
  payload?: Record<string, any>;     // Override del payload
  skipIfRunning?: boolean;           // Saltar si ya esta corriendo
}
```

---

### Enums

```typescript
enum ScheduleType {
  ONCE = 'once',
  RECURRING = 'recurring',
  CRON = 'cron'
}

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

### Interfaces de Respuesta

#### SchedulerJob
```typescript
interface SchedulerJob {
  id: string;
  name: string;
  jobType: JobType;
  description?: string;
  scheduleType: ScheduleType;
  scheduleExpression?: string;
  timezone: string;
  payload: Record<string, any>;
  isActive: boolean;
  status: JobStatus;
  maxRetries: number;
  currentRetries: number;
  timeoutSeconds: number;
  lastRunAt?: Date;
  lastRunStatus?: 'success' | 'failed';
  lastRunDuration?: number;
  lastError?: string;
  nextRunAt?: Date;
  totalRuns: number;
  successfulRuns: number;
  failedRuns: number;
  createdAt: Date;
  updatedAt: Date;
}
```

#### SchedulerStatistics
```typescript
interface SchedulerStatistics {
  totalJobs: number;
  activeJobs: number;
  pausedJobs: number;
  runningJobs: number;
  failedJobs: number;
  byType: Record<JobType, number>;
  byScheduleType: Record<ScheduleType, number>;
  totalExecutions: number;
  successRate: number;
  avgExecutionTime: number;
  upcomingJobs: Array<{
    id: string;
    name: string;
    nextRunAt: Date;
  }>;
}
```

---

## Mapa de Rutas

### Rutas Admin (Requieren rol admin)

#### Crear Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/scheduler/jobs` | Crear job generico |
| POST | `/scheduler/jobs/one-time` | Crear job unico |
| POST | `/scheduler/jobs/recurring` | Crear job recurrente |
| POST | `/scheduler/jobs/cron` | Crear job cron |

#### Leer Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/scheduler/jobs` | Listar todos los jobs |
| GET | `/scheduler/jobs/upcoming` | Jobs proximos a ejecutar |
| GET | `/scheduler/jobs/running` | Jobs en ejecucion |
| GET | `/scheduler/jobs/failed` | Jobs fallidos |
| GET | `/scheduler/jobs/:id` | Obtener job por ID |
| GET | `/scheduler/statistics` | Estadisticas del scheduler |

#### Actualizar Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| PATCH | `/scheduler/jobs/:id` | Actualizar job |
| PATCH | `/scheduler/jobs/:id/pause` | Pausar job |
| PATCH | `/scheduler/jobs/:id/resume` | Reanudar job |
| PATCH | `/scheduler/jobs/:id/reschedule` | Reprogramar job |
| PATCH | `/scheduler/jobs/:id/payload` | Actualizar payload |
| PATCH | `/scheduler/jobs/:id/retry` | Reintentar job fallido |
| POST | `/scheduler/jobs/bulk-update` | Actualizacion masiva |

#### Ejecutar Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/scheduler/jobs/:id/run` | Ejecutar job ahora |

#### Eliminar Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| DELETE | `/scheduler/jobs/:id` | Eliminar job (soft) |
| DELETE | `/scheduler/jobs/:id/permanent` | Eliminar permanente |

---

## Endpoints Detallados

### 1. Crear Job Cron

**Endpoint:** `POST /scheduler/jobs/cron`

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
  "name": "Daily Video Cleanup",
  "jobType": "video_cleanup",
  "description": "Limpia videos huerfanos diariamente",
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
  "id": "job-uuid",
  "name": "Daily Video Cleanup",
  "jobType": "video_cleanup",
  "scheduleType": "cron",
  "cronExpression": "0 3 * * *",
  "timezone": "America/New_York",
  "isActive": true,
  "status": "active",
  "nextRunAt": "2026-01-17T08:00:00.000Z",
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 2. Crear Job Recurrente

**Endpoint:** `POST /scheduler/jobs/recurring`

**Request Body:**
```json
{
  "name": "Hourly Analytics",
  "jobType": "analytics_aggregation",
  "description": "Agrega metricas cada hora",
  "intervalMinutes": 60,
  "payload": {
    "metrics": ["views", "likes", "shares"]
  },
  "startImmediately": false
}
```

**Response (201 Created):**
```json
{
  "id": "job-uuid",
  "name": "Hourly Analytics",
  "scheduleType": "recurring",
  "intervalMinutes": 60,
  "isActive": true,
  "nextRunAt": "2026-01-16T11:00:00.000Z"
}
```

---

### 3. Listar Jobs

**Endpoint:** `GET /scheduler/jobs`

**Query Parameters:**
```typescript
{
  page?: number;
  limit?: number;
  status?: JobStatus;
  jobType?: JobType;
  scheduleType?: ScheduleType;
  isActive?: boolean;
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "job-uuid-1",
      "name": "Daily Cleanup",
      "jobType": "cleanup",
      "scheduleType": "cron",
      "isActive": true,
      "status": "active",
      "lastRunAt": "2026-01-16T03:00:00.000Z",
      "lastRunStatus": "success",
      "nextRunAt": "2026-01-17T03:00:00.000Z",
      "totalRuns": 45,
      "successfulRuns": 44,
      "failedRuns": 1
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 12
  }
}
```

---

### 4. Ejecutar Job Inmediatamente

**Endpoint:** `POST /scheduler/jobs/:id/run`

**Request Body:**
```json
{
  "payload": {
    "force": true,
    "debug": true
  },
  "skipIfRunning": true
}
```

**Response (200 OK):**
```json
{
  "id": "job-uuid",
  "executionId": "execution-uuid",
  "status": "running",
  "startedAt": "2026-01-16T10:30:00.000Z",
  "message": "Job execution started"
}
```

---

### 5. Obtener Estadisticas

**Endpoint:** `GET /scheduler/statistics`

**Response (200 OK):**
```json
{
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
      "nextRunAt": "2026-01-16T11:00:00.000Z"
    },
    {
      "id": "job-uuid-2",
      "name": "Session Cleanup",
      "nextRunAt": "2026-01-16T12:00:00.000Z"
    }
  ]
}
```

---

## Expresiones Cron

### Formato
```
* * * * *
│ │ │ │ │
│ │ │ │ └── Dia de la semana (0-6, Dom=0)
│ │ │ └──── Mes (1-12)
│ │ └────── Dia del mes (1-31)
│ └──────── Hora (0-23)
└────────── Minuto (0-59)
```

### Ejemplos Comunes

| Expresion | Descripcion |
|-----------|-------------|
| `0 * * * *` | Cada hora |
| `0 0 * * *` | Cada dia a medianoche |
| `0 0 * * 0` | Cada domingo a medianoche |
| `0 0 1 * *` | Primer dia de cada mes |
| `*/15 * * * *` | Cada 15 minutos |
| `0 9-17 * * 1-5` | Cada hora de 9am a 5pm, Lun-Vie |

---

## Ejemplos de Integracion

### Servicio de Scheduler en React

```typescript
import axios from 'axios';

const schedulerApi = axios.create({
  baseURL: 'http://localhost:4000/api/scheduler'
});

schedulerApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class SchedulerService {
  async getAllJobs(params = {}) {
    const response = await schedulerApi.get('/jobs', { params });
    return response.data;
  }

  async createCronJob(data: CreateCronJobDto) {
    const response = await schedulerApi.post('/jobs/cron', data);
    return response.data;
  }

  async runJobNow(id: string, options = {}) {
    const response = await schedulerApi.post(`/jobs/${id}/run`, options);
    return response.data;
  }

  async pauseJob(id: string, reason?: string) {
    const response = await schedulerApi.patch(`/jobs/${id}/pause`, { reason });
    return response.data;
  }

  async resumeJob(id: string) {
    const response = await schedulerApi.patch(`/jobs/${id}/resume`);
    return response.data;
  }

  async getStatistics() {
    const response = await schedulerApi.get('/statistics');
    return response.data;
  }

  async deleteJob(id: string, permanent = false) {
    const url = permanent ? `/jobs/${id}/permanent` : `/jobs/${id}`;
    const response = await schedulerApi.delete(url);
    return response.data;
  }
}

export default new SchedulerService();
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Job creado |
| 400 | Bad Request - Expresion cron invalida |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Requiere rol admin |
| 404 | Not Found - Job no encontrado |
| 409 | Conflict - Job ya en ejecucion |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
