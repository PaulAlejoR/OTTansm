# Content & EPG Module

Módulo de programación de contenido y EPG (Electronic Program Guide - Guía Electrónica de Programas) para la plataforma OTT. Proporciona funcionalidades completas para la creación y gestión de calendarios de contenido, programación de canales en vivo, gestión editorial y guía electrónica de programación.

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

### IContentSchedule

```typescript
interface IContentSchedule {
  id: string;
  channelId: string;
  name: string;
  description?: string | null;
  timezone: string;
  isActive: boolean;
  startDate: Date;
  endDate?: Date | null;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
```

### IScheduledContent

```typescript
interface IScheduledContent {
  id: string;
  scheduleId: string;
  contentId: string;
  contentType: ContentType;
  title: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  startTime: Date;
  endTime: Date;
  duration: number;                    // en segundos
  status: ScheduleStatus;
  priority: SchedulePriority;
  recurrence?: IRecurrenceConfig | null;
  broadcastStatus: BroadcastStatus;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy?: string | null;
}
```

### IEPGEntry

```typescript
interface IEPGEntry {
  id: string;
  channelId: string;
  channelName: string;
  channelLogo?: string | null;
  programId: string;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  longDescription?: string | null;
  thumbnailUrl?: string | null;
  posterUrl?: string | null;
  startTime: Date;
  endTime: Date;
  duration: number;
  entryType: EPGEntryType;
  category?: string | null;
  subcategory?: string | null;
  genres: string[];
  rating?: string | null;
  ageRestriction?: number | null;
  isLive: boolean;
  isNew: boolean;
  isPremiere: boolean;
  isRepeat: boolean;
  season?: number | null;
  episode?: number | null;
  episodeTitle?: string | null;
  productionYear?: number | null;
  country?: string | null;
  language: string;
  audioLanguages: string[];
  subtitleLanguages: string[];
  directors: string[];
  actors: string[];
  credits: ICredit[];
  parentalGuidance?: string | null;
  metadata: Record<string, unknown>;
}
```

### IRecurrenceConfig

```typescript
interface IRecurrenceConfig {
  type: RecurrenceType;
  interval: number;
  daysOfWeek?: DayOfWeek[];
  dayOfMonth?: number;
  endDate?: Date | null;
  endAfterOccurrences?: number | null;
  exceptions?: Date[];
}
```

### IProgramSlot

```typescript
interface IProgramSlot {
  id: string;
  scheduleId: string;
  name: string;
  startTime: string;                   // Formato HH:mm
  endTime: string;                     // Formato HH:mm
  duration: number;                    // en minutos
  daysOfWeek: DayOfWeek[];
  defaultContentType: ContentType;
  priority: SchedulePriority;
  isFlexible: boolean;                 // ¿Se puede ajustar duración?
  minDuration?: number;
  maxDuration?: number;
  allowOverlap: boolean;
  metadata: Record<string, unknown>;
}
```

### ITimeBlock

```typescript
interface ITimeBlock {
  id: string;
  scheduleId: string;
  name: string;
  startHour: number;
  endHour: number;
  targetAudience: string;
  contentRestrictions?: IContentRestrictions;
  adSlots: number;
  metadata: Record<string, unknown>;
}
```

### IContentRestrictions

```typescript
interface IContentRestrictions {
  maxAgeRating?: number;
  allowedContentTypes?: ContentType[];
  excludedContentTypes?: ContentType[];
  requiresParentalControl?: boolean;
  allowedGenres?: string[];
  excludedGenres?: string[];
}
```

### IEditorialCalendarEntry

```typescript
interface IEditorialCalendarEntry {
  id: string;
  contentId: string;
  contentType: ContentType;
  title: string;
  description?: string | null;
  targetDate: Date;
  publishDate?: Date | null;
  status: EditorialStatus;
  assignedTo?: string | null;
  reviewedBy?: string | null;
  priority: SchedulePriority;
  tags: string[];
  notes?: string | null;
  attachments: IAttachment[];
  workflow: IWorkflowStep[];
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}
```

### IWorkflowStep

```typescript
interface IWorkflowStep {
  id: string;
  name: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  assignedTo?: string | null;
  completedAt?: Date | null;
  completedBy?: string | null;
  notes?: string | null;
  order: number;
}
```

### IBroadcastSession

```typescript
interface IBroadcastSession {
  id: string;
  scheduledContentId: string;
  channelId: string;
  status: BroadcastStatus;
  startedAt?: Date | null;
  endedAt?: Date | null;
  actualDuration?: number | null;
  viewerCount: number;
  peakViewers: number;
  errors: IBroadcastError[];
  logs: IBroadcastLog[];
}
```

### IScheduleAnalytics

```typescript
interface IScheduleAnalytics {
  scheduleId: string;
  period: {
    start: Date;
    end: Date;
  };
  totalSlots: number;
  filledSlots: number;
  emptySlots: number;
  fillRate: number;
  contentTypeDistribution: Record<ContentType, number>;
  statusDistribution: Record<ScheduleStatus, number>;
  averageDuration: number;
  peakViewingTimes: IPeakTime[];
}
```

### IScheduleGap

```typescript
interface IScheduleGap {
  scheduleId: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  suggestedContent?: ISuggestedContent[];
}
```

---

## Enums

### ContentType

| Valor | Descripción |
|-------|-------------|
| `VIDEO` | Video on demand |
| `LIVE_STREAM` | Transmisión en vivo |
| `MOVIE` | Película |
| `SERIES_EPISODE` | Episodio de serie |
| `DOCUMENTARY` | Documental |
| `NEWS` | Noticias |
| `SPORTS` | Deportes |
| `MUSIC` | Música |
| `KIDS` | Contenido infantil |
| `PROMO` | Promocional |
| `AD_BLOCK` | Bloque publicitario |
| `FILLER` | Contenido de relleno |

### ScheduleStatus

| Valor | Descripción |
|-------|-------------|
| `DRAFT` | Borrador sin publicar |
| `SCHEDULED` | Programado |
| `APPROVED` | Aprobado por editorial |
| `LIVE` | En transmisión |
| `COMPLETED` | Completado |
| `CANCELLED` | Cancelado |
| `SKIPPED` | Omitido |
| `ERROR` | Error en transmisión |

### RecurrenceType

| Valor | Descripción |
|-------|-------------|
| `NONE` | Sin recurrencia |
| `DAILY` | Diario |
| `WEEKLY` | Semanal |
| `BIWEEKLY` | Quincenal |
| `MONTHLY` | Mensual |
| `CUSTOM` | Personalizado |

### SchedulePriority

| Valor | Descripción |
|-------|-------------|
| `LOW` | Baja prioridad |
| `NORMAL` | Prioridad normal |
| `HIGH` | Alta prioridad |
| `CRITICAL` | Prioridad crítica |

### DayOfWeek

| Valor | Descripción |
|-------|-------------|
| `SUNDAY` (0) | Domingo |
| `MONDAY` (1) | Lunes |
| `TUESDAY` (2) | Martes |
| `WEDNESDAY` (3) | Miércoles |
| `THURSDAY` (4) | Jueves |
| `FRIDAY` (5) | Viernes |
| `SATURDAY` (6) | Sábado |

### BroadcastStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING` | Pendiente de inicio |
| `BUFFERING` | Buffering |
| `BROADCASTING` | Transmitiendo |
| `PAUSED` | Pausado |
| `COMPLETED` | Completado |
| `FAILED` | Fallo en transmisión |

### EPGEntryType

| Valor | Descripción |
|-------|-------------|
| `PROGRAM` | Programa regular |
| `COMMERCIAL` | Comercial |
| `STATION_ID` | Identificación de estación |
| `FILLER` | Contenido de relleno |
| `LIVE_EVENT` | Evento en vivo |

### EditorialStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING_REVIEW` | Pendiente de revisión |
| `IN_REVIEW` | En revisión |
| `APPROVED` | Aprobado |
| `REJECTED` | Rechazado |
| `NEEDS_REVISION` | Necesita revisión |
| `PUBLISHED` | Publicado |
| `ARCHIVED` | Archivado |

---

## DTOs

### Create DTOs

#### CreateContentScheduleDto

```typescript
class CreateContentScheduleDto {
  @IsUUID()
  channelId: string;                   // ID del canal

  @IsString()
  name: string;                        // Nombre del calendario

  @IsOptional()
  @IsString()
  description?: string;                // Descripción

  @IsOptional()
  @IsString()
  timezone?: string;                   // Zona horaria (default: UTC)

  @IsDateString()
  startDate: string;                   // Fecha de inicio

  @IsOptional()
  @IsDateString()
  endDate?: string;                    // Fecha de fin

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadatos adicionales
}
```

#### CreateScheduledContentDto

```typescript
class CreateScheduledContentDto {
  @IsUUID()
  scheduleId: string;                  // ID del calendario

  @IsUUID()
  contentId: string;                   // ID del contenido

  @IsEnum(ContentType)
  contentType: ContentType;            // Tipo de contenido

  @IsString()
  title: string;                       // Título para mostrar

  @IsOptional()
  @IsString()
  description?: string;                // Descripción

  @IsOptional()
  @IsString()
  thumbnailUrl?: string;               // URL de miniatura

  @IsDateString()
  startTime: string;                   // Hora de inicio

  @IsDateString()
  endTime: string;                     // Hora de fin

  @IsOptional()
  @IsEnum(SchedulePriority)
  priority?: SchedulePriority;         // Prioridad (default: NORMAL)

  @IsOptional()
  @ValidateNested()
  @Type(() => RecurrenceConfigDto)
  recurrence?: RecurrenceConfigDto;    // Configuración de recurrencia

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadatos adicionales
}
```

#### RecurrenceConfigDto

```typescript
class RecurrenceConfigDto {
  @IsEnum(RecurrenceType)
  type: RecurrenceType;                // Tipo de recurrencia

  @IsInt()
  @Min(1)
  interval: number;                    // Intervalo (cada N días/semanas/meses)

  @IsOptional()
  @IsArray()
  @IsEnum(DayOfWeek, { each: true })
  daysOfWeek?: DayOfWeek[];            // Días de la semana (para WEEKLY)

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(31)
  dayOfMonth?: number;                 // Día del mes (para MONTHLY)

  @IsOptional()
  @IsDateString()
  endDate?: string;                    // Fecha de fin de recurrencia

  @IsOptional()
  @IsInt()
  @Min(1)
  endAfterOccurrences?: number;        // Fin después de N ocurrencias

  @IsOptional()
  @IsArray()
  @IsDateString({}, { each: true })
  exceptions?: string[];               // Fechas excluidas
}
```

#### CreateProgramSlotDto

```typescript
class CreateProgramSlotDto {
  @IsUUID()
  scheduleId: string;                  // ID del calendario

  @IsString()
  name: string;                        // Nombre del slot

  @IsString()
  startTime: string;                   // Hora inicio (formato HH:mm)

  @IsString()
  endTime: string;                     // Hora fin (formato HH:mm)

  @IsInt()
  @Min(1)
  duration: number;                    // Duración en minutos

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(DayOfWeek, { each: true })
  daysOfWeek: DayOfWeek[];             // Días de la semana

  @IsOptional()
  @IsEnum(ContentType)
  defaultContentType?: ContentType;    // Tipo de contenido por defecto

  @IsOptional()
  @IsEnum(SchedulePriority)
  priority?: SchedulePriority;         // Prioridad

  @IsOptional()
  @IsBoolean()
  isFlexible?: boolean;                // ¿Duración flexible?

  @IsOptional()
  @IsInt()
  @Min(1)
  minDuration?: number;                // Duración mínima (si flexible)

  @IsOptional()
  @IsInt()
  @Min(1)
  maxDuration?: number;                // Duración máxima (si flexible)

  @IsOptional()
  @IsBoolean()
  allowOverlap?: boolean;              // ¿Permitir solapamiento?
}
```

#### CreateTimeBlockDto

```typescript
class CreateTimeBlockDto {
  @IsUUID()
  scheduleId: string;                  // ID del calendario

  @IsString()
  name: string;                        // Nombre del bloque

  @IsInt()
  @Min(0)
  @Max(23)
  startHour: number;                   // Hora inicio (0-23)

  @IsInt()
  @Min(0)
  @Max(23)
  endHour: number;                     // Hora fin (0-23)

  @IsString()
  targetAudience: string;              // Audiencia objetivo

  @IsOptional()
  @ValidateNested()
  @Type(() => ContentRestrictionsDto)
  contentRestrictions?: ContentRestrictionsDto; // Restricciones

  @IsOptional()
  @IsInt()
  @Min(0)
  adSlots?: number;                    // Espacios publicitarios por hora
}
```

#### ContentRestrictionsDto

```typescript
class ContentRestrictionsDto {
  @IsOptional()
  @IsInt()
  @Min(0)
  maxAgeRating?: number;               // Clasificación máxima de edad

  @IsOptional()
  @IsArray()
  @IsEnum(ContentType, { each: true })
  allowedContentTypes?: ContentType[]; // Tipos permitidos

  @IsOptional()
  @IsArray()
  @IsEnum(ContentType, { each: true })
  excludedContentTypes?: ContentType[]; // Tipos excluidos

  @IsOptional()
  @IsBoolean()
  requiresParentalControl?: boolean;   // Requiere control parental

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allowedGenres?: string[];            // Géneros permitidos

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  excludedGenres?: string[];           // Géneros excluidos
}
```

#### CreateEditorialEntryDto

```typescript
class CreateEditorialEntryDto {
  @IsUUID()
  contentId: string;                   // ID del contenido

  @IsEnum(ContentType)
  contentType: ContentType;            // Tipo de contenido

  @IsString()
  title: string;                       // Título

  @IsOptional()
  @IsString()
  description?: string;                // Descripción

  @IsDateString()
  targetDate: string;                  // Fecha objetivo de publicación

  @IsOptional()
  @IsUUID()
  assignedTo?: string;                 // Asignado a (user ID)

  @IsOptional()
  @IsEnum(SchedulePriority)
  priority?: SchedulePriority;         // Prioridad

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];                     // Etiquetas

  @IsOptional()
  @IsString()
  notes?: string;                      // Notas editoriales

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WorkflowStepDto)
  workflow?: WorkflowStepDto[];        // Pasos del workflow
}
```

#### BulkScheduleDto

```typescript
class BulkScheduleDto {
  @IsUUID()
  scheduleId: string;                  // ID del calendario

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateScheduledContentDto)
  @ArrayMinSize(1)
  items: CreateScheduledContentDto[];  // Ítems a programar

  @IsString()
  conflictResolution: 'skip' | 'override' | 'adjust'; // Resolución de conflictos
}
```

### Query DTOs

#### EPGQueryDto

```typescript
class EPGQueryDto {
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  channelIds?: string[];               // Filtrar por canales

  @IsOptional()
  @IsDateString()
  startTime?: string;                  // Hora de inicio

  @IsOptional()
  @IsDateString()
  endTime?: string;                    // Hora de fin

  @IsOptional()
  @IsDateString()
  date?: string;                       // Fecha específica

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  genres?: string[];                   // Filtrar por géneros

  @IsOptional()
  @IsArray()
  @IsEnum(ContentType, { each: true })
  contentTypes?: ContentType[];        // Filtrar por tipo

  @IsOptional()
  @IsBoolean()
  isLive?: boolean;                    // Solo contenido en vivo

  @IsOptional()
  @IsInt()
  @Min(0)
  ageRestriction?: number;             // Restricción de edad máxima

  @IsOptional()
  @IsString()
  language?: string;                   // Filtrar por idioma

  @IsOptional()
  @IsString()
  searchQuery?: string;                // Búsqueda de texto

  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;                       // Página (default: 1)

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;                      // Límite (default: 20)
}
```

### Update DTOs

#### UpdateContentScheduleDto

```typescript
class UpdateContentScheduleDto extends PartialType(CreateContentScheduleDto) {
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;                  // Activar/desactivar calendario
}
```

#### UpdateScheduledContentDto

```typescript
class UpdateScheduledContentDto {
  @IsOptional()
  @IsString()
  title?: string;                      // Nuevo título

  @IsOptional()
  @IsString()
  description?: string;                // Nueva descripción

  @IsOptional()
  @IsString()
  thumbnailUrl?: string;               // Nueva miniatura

  @IsOptional()
  @IsDateString()
  startTime?: string;                  // Nueva hora inicio

  @IsOptional()
  @IsDateString()
  endTime?: string;                    // Nueva hora fin

  @IsOptional()
  @IsEnum(ScheduleStatus)
  status?: ScheduleStatus;             // Nuevo estado

  @IsOptional()
  @IsEnum(SchedulePriority)
  priority?: SchedulePriority;         // Nueva prioridad

  @IsOptional()
  @ValidateNested()
  @Type(() => RecurrenceConfigDto)
  recurrence?: RecurrenceConfigDto | null; // Actualizar recurrencia
}
```

#### RescheduleContentDto

```typescript
class RescheduleContentDto {
  @IsDateString()
  newStartTime: string;                // Nueva hora de inicio

  @IsDateString()
  newEndTime: string;                  // Nueva hora de fin

  @IsOptional()
  @IsString()
  reason?: string;                     // Razón del cambio
}
```

#### UpdateBroadcastStatusDto

```typescript
class UpdateBroadcastStatusDto {
  @IsEnum(BroadcastStatus)
  status: BroadcastStatus;             // Nuevo estado

  @IsOptional()
  @IsInt()
  @Min(0)
  viewerCount?: number;                // Conteo de espectadores

  @IsOptional()
  @IsString()
  errorMessage?: string;               // Mensaje de error (si FAILED)
}
```

---

## Endpoints REST

### Calendarios de Contenido

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/content/schedules` | Crear calendario | Admin, Moderator |
| `GET` | `/content/schedules/:scheduleId` | Obtener calendario | Todos |
| `GET` | `/content/channels/:channelId/schedules` | Calendarios de un canal | Todos |
| `PUT` | `/content/schedules/:scheduleId` | Actualizar calendario | Admin, Moderator |
| `DELETE` | `/content/schedules/:scheduleId` | Eliminar calendario | Admin |

### Contenido Programado

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/content/scheduled` | Programar contenido | Admin, Moderator, Creator |
| `POST` | `/content/scheduled/bulk` | Programación masiva | Admin, Moderator |
| `GET` | `/content/scheduled/:id` | Obtener programación | Todos |
| `GET` | `/content/schedules/:scheduleId/content` | Contenido programado | Todos |
| `PUT` | `/content/scheduled/:id` | Actualizar programación | Admin, Moderator, Creator |
| `PATCH` | `/content/scheduled/:id/reschedule` | Reprogramar contenido | Admin, Moderator |
| `PATCH` | `/content/scheduled/:id/cancel` | Cancelar programación | Admin, Moderator |
| `DELETE` | `/content/scheduled/:id` | Eliminar programación | Admin |

### EPG (Guía Electrónica de Programación)

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/content/epg` | Obtener EPG completo | Todos |
| `GET` | `/content/epg/now` | Qué está en vivo ahora | Todos |
| `GET` | `/content/channels/:channelId/upcoming` | Próximas transmisiones | Todos |
| `GET` | `/content/channels/:channelId/now` | En transmisión actual | Todos |

### Análisis de Programación

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `GET` | `/content/schedules/:scheduleId/gaps` | Encontrar huecos | Admin, Moderator |
| `GET` | `/content/schedules/:scheduleId/analytics` | Analíticas del calendario | Admin, Moderator |

### Control de Transmisión

| Método | Endpoint | Descripción | Roles |
|--------|----------|-------------|-------|
| `POST` | `/content/scheduled/:id/broadcast/start` | Iniciar transmisión | Admin, Moderator |
| `POST` | `/content/scheduled/:id/broadcast/end` | Finalizar transmisión | Admin, Moderator |
| `PATCH` | `/content/scheduled/:id/broadcast/status` | Actualizar estado | Admin, Moderator |

---

## Ejemplos de Uso

### Calendarios

#### Crear Calendario de Contenido

```bash
curl -X POST http://localhost:3000/content/schedules \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "channelId": "channel-uuid",
    "name": "Q1 2024 Prime Time Schedule",
    "description": "Evening programming for Q1 2024",
    "timezone": "America/New_York",
    "startDate": "2024-01-01T00:00:00Z",
    "endDate": "2024-03-31T23:59:59Z",
    "metadata": {
      "season": "winter-2024"
    }
  }'
```

#### Obtener Calendarios de un Canal

```bash
curl -X GET http://localhost:3000/content/channels/{channelId}/schedules
```

### Programación de Contenido

#### Programar Contenido Simple

```bash
curl -X POST http://localhost:3000/content/scheduled \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "scheduleId": "schedule-uuid",
    "contentId": "video-uuid",
    "contentType": "movie",
    "title": "Movie Night: The Great Adventure",
    "description": "Epic adventure movie",
    "thumbnailUrl": "https://cdn.example.com/movie.jpg",
    "startTime": "2024-01-15T20:00:00Z",
    "endTime": "2024-01-15T22:00:00Z",
    "priority": "high"
  }'
```

#### Programar con Recurrencia Semanal

```bash
curl -X POST http://localhost:3000/content/scheduled \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "scheduleId": "schedule-uuid",
    "contentId": "series-episode-uuid",
    "contentType": "series_episode",
    "title": "Weekly Drama Series S01E01",
    "startTime": "2024-01-15T21:00:00Z",
    "endTime": "2024-01-15T22:00:00Z",
    "priority": "normal",
    "recurrence": {
      "type": "weekly",
      "interval": 1,
      "daysOfWeek": [1, 3, 5],
      "endDate": "2024-03-31T23:59:59Z",
      "exceptions": ["2024-02-14T21:00:00Z", "2024-03-17T21:00:00Z"]
    }
  }'
```

#### Programación Masiva

```bash
curl -X POST http://localhost:3000/content/scheduled/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "scheduleId": "schedule-uuid",
    "conflictResolution": "skip",
    "items": [
      {
        "contentId": "video-1",
        "contentType": "video",
        "title": "Morning Show",
        "startTime": "2024-01-16T06:00:00Z",
        "endTime": "2024-01-16T08:00:00Z"
      },
      {
        "contentId": "video-2",
        "contentType": "news",
        "title": "News at Noon",
        "startTime": "2024-01-16T12:00:00Z",
        "endTime": "2024-01-16T13:00:00Z"
      },
      {
        "contentId": "video-3",
        "contentType": "movie",
        "title": "Evening Movie",
        "startTime": "2024-01-16T20:00:00Z",
        "endTime": "2024-01-16T22:00:00Z"
      }
    ]
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "success": [...],
    "failed": [],
    "skipped": []
  },
  "summary": {
    "total": 3,
    "successful": 3,
    "failed": 0,
    "skipped": 0
  }
}
```

#### Reprogramar Contenido

```bash
curl -X PATCH http://localhost:3000/content/scheduled/{id}/reschedule \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "newStartTime": "2024-01-15T21:00:00Z",
    "newEndTime": "2024-01-15T23:00:00Z",
    "reason": "Adjusted for live sports overrun"
  }'
```

#### Cancelar Contenido Programado

```bash
curl -X PATCH http://localhost:3000/content/scheduled/{id}/cancel \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "reason": "Technical difficulties with source material"
  }'
```

### EPG (Guía Electrónica de Programación)

#### Obtener EPG Completo

```bash
curl -X GET "http://localhost:3000/content/epg?channelIds[]=channel-1&channelIds[]=channel-2&startTime=2024-01-15T00:00:00Z&endTime=2024-01-15T23:59:59Z&page=1&limit=50"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "epg-entry-uuid",
      "channelId": "channel-1",
      "channelName": "Premium Movies",
      "channelLogo": "https://cdn.example.com/logo.png",
      "programId": "program-uuid",
      "title": "The Great Adventure",
      "subtitle": "Director's Cut",
      "description": "An epic journey...",
      "startTime": "2024-01-15T20:00:00Z",
      "endTime": "2024-01-15T22:00:00Z",
      "duration": 7200,
      "entryType": "program",
      "genres": ["Adventure", "Drama"],
      "rating": "PG-13",
      "ageRestriction": 13,
      "isLive": false,
      "isNew": true,
      "isPremiere": true,
      "language": "en",
      "audioLanguages": ["en", "es"],
      "subtitleLanguages": ["en", "es", "fr"]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 120,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

#### Qué Está Transmitiendo Ahora

```bash
curl -X GET "http://localhost:3000/content/epg/now?channelIds[]=channel-1&channelIds[]=channel-2"
```

#### Contenido Próximo de un Canal

```bash
curl -X GET "http://localhost:3000/content/channels/{channelId}/upcoming?limit=10"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "scheduled-uuid-1",
      "title": "Late Night Talk Show",
      "startTime": "2024-01-15T23:00:00Z",
      "endTime": "2024-01-16T00:00:00Z",
      "contentType": "live_stream"
    },
    {
      "id": "scheduled-uuid-2",
      "title": "Morning News",
      "startTime": "2024-01-16T06:00:00Z",
      "endTime": "2024-01-16T08:00:00Z",
      "contentType": "news"
    }
  ],
  "total": 10
}
```

#### Contenido Actualmente en Transmisión

```bash
curl -X GET http://localhost:3000/content/channels/{channelId}/now
```

### Análisis de Programación

#### Encontrar Huecos en la Programación

```bash
curl -X GET "http://localhost:3000/content/schedules/{scheduleId}/gaps?startDate=2024-01-15T00:00:00Z&endDate=2024-01-16T00:00:00Z&minGapMinutes=30" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "scheduleId": "schedule-uuid",
      "startTime": "2024-01-15T14:00:00Z",
      "endTime": "2024-01-15T16:00:00Z",
      "duration": 120,
      "suggestedContent": [
        {
          "contentId": "filler-1",
          "contentType": "filler",
          "title": "Best of Highlights",
          "duration": 120,
          "relevanceScore": 0.85
        }
      ]
    }
  ],
  "total": 1,
  "totalGapMinutes": 120
}
```

#### Obtener Analíticas del Calendario

```bash
curl -X GET "http://localhost:3000/content/schedules/{scheduleId}/analytics?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "scheduleId": "schedule-uuid",
    "period": {
      "start": "2024-01-01T00:00:00Z",
      "end": "2024-01-31T23:59:59Z"
    },
    "totalSlots": 744,
    "filledSlots": 720,
    "emptySlots": 24,
    "fillRate": 0.968,
    "contentTypeDistribution": {
      "movie": 150,
      "series_episode": 200,
      "news": 120,
      "sports": 80,
      "documentary": 50,
      "kids": 90,
      "filler": 30
    },
    "statusDistribution": {
      "completed": 700,
      "scheduled": 20,
      "cancelled": 0
    },
    "averageDuration": 3600,
    "peakViewingTimes": [
      {
        "dayOfWeek": 5,
        "hour": 20,
        "averageViewers": 50000
      }
    ]
  }
}
```

### Control de Transmisión

#### Iniciar Transmisión

```bash
curl -X POST http://localhost:3000/content/scheduled/{id}/broadcast/start \
  -H "Authorization: Bearer {admin_token}"
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "scheduled-uuid",
    "status": "live",
    "broadcastStatus": "broadcasting",
    "startedAt": "2024-01-15T20:00:15Z"
  },
  "message": "Broadcast started successfully"
}
```

#### Finalizar Transmisión

```bash
curl -X POST http://localhost:3000/content/scheduled/{id}/broadcast/end \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "peakViewers": 75000,
    "totalViewers": 150000
  }'
```

#### Actualizar Estado de Transmisión

```bash
curl -X PATCH http://localhost:3000/content/scheduled/{id}/broadcast/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "status": "paused",
    "viewerCount": 45000
  }'
```

---

## Diagrama de Flujo

### Flujo de Programación de Contenido

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                   SISTEMA DE PROGRAMACIÓN DE CONTENIDO                       │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│  Programador │                            │ ContentService   │
│   (Admin)    │                            │                  │
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  1. Crear calendario para canal             │
       ├────────────────────────────────────────────►│
       │     POST /content/schedules                 │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Validar canal    │
       │                                    │ Crear schedule   │
       │                                    └────────┬─────────┘
       │                                             │
       │  2. Calendario creado                       │
       │◄────────────────────────────────────────────┤
       │                                             │
       │  3. Programar contenido                     │
       ├────────────────────────────────────────────►│
       │     POST /content/scheduled                 │
       │     { contentId, startTime,                 │
       │       endTime, recurrence }                 │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Validar horario  │
       │                                    │ Detectar         │
       │                                    │ conflictos       │
       │                                    └────────┬─────────┘
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌─────────────────┐          ┌─────────────────┐
       │                    │ Conflicto       │          │ Sin conflicto   │
       │                    │ detectado       │          │ → Crear slot    │
       │                    └─────────────────┘          └─────────────────┘
       │                              │                              │
       │  4. Error o programado       │                              │
       │◄────────────────────────────┴──────────────────────────────┤
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ ¿Recurrencia?    │
       │                                    └────────┬─────────┘
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌─────────────────┐          ┌─────────────────┐
       │                    │ SI: Generar     │          │ NO: Slot único  │
       │                    │ múltiples slots │          │                 │
       │                    │ según patrón    │          │                 │
       │                    └─────────────────┘          └─────────────────┘
       │                              │                              │
       │                              └──────────────┬───────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Actualizar EPG   │
       │                                    │ Notificar        │
       │                                    └──────────────────┘
       │                                             │
```

### Flujo de Transmisión en Vivo

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FLUJO DE TRANSMISIÓN EN VIVO                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐      ┌──────────────┐      ┌──────────────────┐
│  Scheduler   │      │  Operador    │      │  ContentService  │
│  (Cron Job)  │      │   (Admin)    │      │                  │
└──────┬───────┘      └──────┬───────┘      └────────┬─────────┘
       │                     │                       │
       │  [5 min antes]                              │
       │  Auto-check próximas transmisiones          │
       ├─────────────────────────────────────────────►
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Buscar contenido │
       │                                    │ status=scheduled │
       │                                    │ startTime < now  │
       │                                    │          + 5min  │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Preparar         │
       │                                    │ transmisión      │
       │                                    │ status=buffering │
       │                                    └────────┬─────────┘
       │                                             │
       │                     │  [A la hora exacta]   │
       │                     │  Iniciar manualmente  │
       │                     ├──────────────────────►│
       │                     │  POST .../start       │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Activar stream   │
       │                                    │ status=live      │
       │                                    │ broadcastStatus  │
       │                                    │  =broadcasting   │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Monitorear       │
       │                                    │ - Viewers count  │
       │                                    │ - Peak viewers   │
       │                                    │ - Errors         │
       │                                    └────────┬─────────┘
       │                                             │
       │                     │  [Al terminar]        │
       │                     │  Finalizar            │
       │                     ├──────────────────────►│
       │                     │  POST .../end         │
       │                     │  { stats }            │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Terminar stream  │
       │                                    │ status=completed │
       │                                    │ Guardar stats    │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Preparar         │
       │                                    │ siguiente slot   │
       │                                    └──────────────────┘
       │                                             │
```

### Estructura de Programación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    JERARQUÍA DE PROGRAMACIÓN                                 │
└─────────────────────────────────────────────────────────────────────────────┘

                        Channel (Canal)
                             │
                             │ 1:N
                             ▼
                     ContentSchedule
                     (Calendario)
                   ┌─────────────────┐
                   │ - name          │
                   │ - timezone      │
                   │ - startDate     │
                   │ - endDate       │
                   │ - isActive      │
                   └────────┬────────┘
                            │
                            │ 1:N
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                 ▼
   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
   │ TimeBlock   │  │ProgramSlot  │  │ Scheduled   │
   │             │  │             │  │  Content    │
   ├─────────────┤  ├─────────────┤  ├─────────────┤
   │ startHour:6 │  │ name        │  │ contentId   │
   │ endHour:12  │  │ startTime   │  │ startTime   │
   │ audience:   │  │ endTime     │  │ endTime     │
   │  "Kids"     │  │ daysOfWeek  │  │ status      │
   │             │  │ duration    │  │ recurrence  │
   │restrictions │  │ isFlexible  │  │ priority    │
   └─────────────┘  └─────────────┘  └──────┬──────┘
                                             │
                                    ┌────────┼────────┐
                                    ▼        ▼        ▼
                                 VIDEO   MOVIE   LIVE_STREAM

Ejemplo de día:
┌──────────────────────────────────────────────────────────────┐
│ 06:00-09:00 │ Kids Block    │ Morning Cartoons            │
│ 09:00-12:00 │ General       │ Talk Shows                  │
│ 12:00-13:00 │ News Block    │ Midday News                 │
│ 13:00-17:00 │ General       │ Series Reruns               │
│ 17:00-19:00 │ Kids Block    │ Afternoon Cartoons          │
│ 19:00-20:00 │ News Block    │ Evening News                │
│ 20:00-22:00 │ Prime Time    │ Featured Movie (Priority H) │
│ 22:00-00:00 │ Late Night    │ Late Night Shows            │
│ 00:00-06:00 │ Overnight     │ Filler / Infomercials       │
└──────────────────────────────────────────────────────────────┘
```

### Recurrencia de Programación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        PATRONES DE RECURRENCIA                               │
└─────────────────────────────────────────────────────────────────────────────┘

DIARIA (interval=1):
┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐
│ L │ M │ X │ J │ V │ S │ D │ L │ M │ X │
├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
│ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │ ✓ │
└───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘

SEMANAL (interval=1, daysOfWeek=[1,3,5]):
┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐
│ L │ M │ X │ J │ V │ S │ D │ L │ M │ X │
├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
│ ✓ │   │ ✓ │   │ ✓ │   │   │ ✓ │   │ ✓ │
└───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘

MENSUAL (interval=1, dayOfMonth=15):
┌─────┬─────┬─────┬─────┬─────┬─────┐
│ Ene │ Feb │ Mar │ Abr │ May │ Jun │
├─────┼─────┼─────┼─────┼─────┼─────┤
│ 15✓ │ 15✓ │ 15✓ │ 15✓ │ 15✓ │ 15✓ │
└─────┴─────┴─────┴─────┴─────┴─────┘

EXCEPCIONES:
┌───┬───┬───┬───┬───┬───┬───┐
│ L │ M │ X │ J │ V │ S │ D │
├───┼───┼───┼───┼───┼───┼───┤
│ ✓ │ ✓ │ ✗ │ ✓ │ ✓ │   │   │  ← X: Día excluido (feriado, evento especial)
└───┴───┴───┴───┴───┴───┴───┘

FIN DE RECURRENCIA:
- Por fecha: endDate="2024-12-31"
- Por ocurrencias: endAfterOccurrences=10
- Indefinido: sin endDate ni endAfterOccurrences
```

### Detección de Conflictos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      DETECCIÓN DE CONFLICTOS                                 │
└─────────────────────────────────────────────────────────────────────────────┘

Línea de tiempo del canal:
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│  Contenido Existente A                                             │
│  ├──────────────────────┤                                          │
│  10:00               12:00                                         │
│                                                                    │
│                   Nuevo Contenido B (Conflicto!)                   │
│                   ├──────────────────────┤                         │
│                   11:00               13:00                        │
│                                                                    │
│                              Nuevo Contenido C (OK)                │
│                              ├──────────────────────┤              │
│                              12:00               14:00             │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘

Estrategias de resolución:

1. SKIP: Omitir contenido B, mantener A
   ├──────────────────────┤         ├──────────────────────┤
   A (10:00-12:00)                   C (12:00-14:00)

2. OVERRIDE: Reemplazar A con B
                 ├──────────────────────┤  ├──────────────────────┤
                 B (11:00-13:00)          C (12:00-14:00) ← Nuevo conflicto!

3. ADJUST: Ajustar tiempos automáticamente
   ├─────────┤  ├─────────┤  ├──────────────────────┤
   A (10-11)    B (11-13)     C (13:00-15:00)
```

---

## Configuración por Defecto

```typescript
const DEFAULT_SCHEDULE_CONFIG = {
  timezone: 'UTC',
  isActive: true,
  conflictResolution: 'skip',
  gapFillStrategy: 'filler',
  autoStartBroadcast: false,
  autoEndBroadcast: true,
  bufferMinutes: 5,
};

const DEFAULT_TIME_BLOCKS = {
  morning: { startHour: 6, endHour: 12, audience: 'General' },
  afternoon: { startHour: 12, endHour: 18, audience: 'Family' },
  primeTime: { startHour: 18, endHour: 23, audience: 'Adults' },
  lateNight: { startHour: 23, endHour: 2, audience: 'Adults' },
  overnight: { startHour: 2, endHour: 6, audience: 'Insomniacs' },
};
```

---

## Notas Técnicas

### Zonas Horarias

- Todos los calendarios tienen una zona horaria definida
- Las fechas se almacenan en UTC en la base de datos
- La conversión a zona horaria local se hace en el frontend o API
- Los schedules pueden tener diferentes zonas horarias

### Recurrencia

- Sistema flexible de patrones de recurrencia
- Soporta excepciones para días específicos
- Puede terminar por fecha o número de ocurrencias
- Genera automáticamente slots futuros

### Detección de Conflictos

- Se validan solapamientos antes de confirmar programación
- Estrategias configurables: skip, override, adjust
- Considera prioridad de contenido para resolución

### Control de Transmisión

- Estado de broadcast independiente del estado de schedule
- Transiciones: PENDING → BUFFERING → BROADCASTING → COMPLETED
- Registro de estadísticas: viewers, peak viewers, duración real
- Logs detallados para debugging

### Limitaciones

- Máximo 1000 slots por operación de bulk scheduling
- Recurrencia máxima: 2 años o 1000 ocurrencias
- EPG queries limitadas a 100 días de rango
- Análisis limitado a 1 año de datos históricos
