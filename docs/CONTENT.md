# CONTENT/EPG - Guía Electrónica de Programas

## Índice

1. [Resumen](#resumen)
2. [Arquitectura](#arquitectura)
3. [Tipos y Enums](#tipos-y-enums)
4. [API Endpoints](#api-endpoints)
5. [Servicios](#servicios)
6. [Hooks de React](#hooks-de-react)
7. [Páginas de Administración](#páginas-de-administración)
8. [Flujos de Trabajo](#flujos-de-trabajo)
9. [Ejemplos de Uso](#ejemplos-de-uso)
10. [Configuración](#configuración)

---

## Resumen

El módulo **Content/EPG (Electronic Program Guide)** gestiona toda la programación de contenido, incluyendo:

- **Calendarios de contenido**: Gestión de schedules por canal
- **Contenido programado**: Eventos específicos en el tiempo
- **EPG**: Guía electrónica de programas para visualización
- **Slots de programa**: Bloques reutilizables de tiempo
- **Bloques horarios**: Franjas de programación
- **Calendario editorial**: Planificación a largo plazo
- **Control de transmisión**: Gestión de broadcast en vivo

### Características principales

- ✅ Programación de contenido por canal
- ✅ Recurrencia flexible (diaria, semanal, mensual)
- ✅ Detección de huecos en programación
- ✅ Analíticas de fill rate
- ✅ Control de broadcast en tiempo real
- ✅ Calendario editorial para planificación
- ✅ Soporte multi-idioma
- ✅ Cache inteligente

---

## Arquitectura

```
src/
├── types/
│   └── epg.types.ts           # Tipos, enums, interfaces, DTOs
├── services/
│   └── epg/
│       ├── epg.api.ts         # Cliente API
│       ├── epg.service.ts     # Servicio con cache y utilidades
│       └── index.ts           # Exports del módulo
├── hooks/
│   └── useEPG.ts              # React Query hooks
└── app/
    └── [locale]/(admin)/admin/
        └── epg/
            └── page.tsx       # Panel de administración EPG
```

---

## Tipos y Enums

### Enums

#### `EPGContentType`
Tipos de contenido programable:

```typescript
enum EPGContentType {
  VIDEO = 'video',
  LIVE_STREAM = 'live_stream',
  MOVIE = 'movie',
  SERIES_EPISODE = 'series_episode',
  NEWS = 'news',
  SPORTS = 'sports',
  DOCUMENTARY = 'documentary',
  MUSIC = 'music',
  ENTERTAINMENT = 'entertainment',
  KIDS = 'kids',
  RELIGIOUS = 'religious',
  OTHER = 'other',
}
```

#### `EPGScheduleStatus`
Estados del schedule:

```typescript
enum EPGScheduleStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  ARCHIVED = 'archived',
  ERROR = 'error',
}
```

#### `EPGRecurrenceType`
Tipos de recurrencia:

```typescript
enum EPGRecurrenceType {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}
```

#### `EPGSchedulePriority`
```typescript
enum EPGSchedulePriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}
```

#### `EPGBroadcastStatus`
```typescript
enum EPGBroadcastStatus {
  IDLE = 'idle',
  STARTING = 'starting',
  LIVE = 'live',
  PAUSED = 'paused',
  ENDING = 'ending',
  ENDED = 'ended',
  ERROR = 'error',
}
```

### Interfaces principales

#### `IEPGContentSchedule`
Calendario de contenido para un canal:

```typescript
interface IEPGContentSchedule {
  id: string;
  channelId: string;
  channelName: string;
  name: string;
  description?: string;
  timezone: string;
  defaultDuration: number;
  status: EPGScheduleStatus;
  validFrom: string;
  validUntil?: string;
  recurrence?: IEPGRecurrenceConfig;
  allowedContentTypes: EPGContentType[];
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}
```

#### `IEPGScheduledContent`
Contenido programado específico:

```typescript
interface IEPGScheduledContent {
  id: string;
  scheduleId: string;
  contentId: string;
  contentType: EPGContentType;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  startTime: string;
  endTime: string;
  duration: number;
  priority: EPGSchedulePriority;
  status: EPGScheduleStatus;
  recurrence?: IEPGRecurrenceConfig;
  broadcastStatus?: EPGBroadcastStatus;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}
```

#### `IEPGEntry`
Entrada completa de EPG para visualización:

```typescript
interface IEPGEntry {
  id: string;
  programId: string;
  channelId: string;
  channelName: string;
  channelLogo?: string | null;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  category: string;
  genres: string[];
  startTime: string;
  endTime: string;
  duration: number;
  isLive: boolean;
  isPremiere: boolean;
  isRepeat: boolean;
  hasSubtitles: boolean;
  audioLanguages: string[];
  subtitleLanguages: string[];
  ageRestriction?: number | null;
  rating?: number | null;
  thumbnailUrl?: string | null;
  posterUrl?: string | null;
  credits?: {
    directors: string[];
    actors: string[];
    producers: string[];
    writers: string[];
  };
  seasonNumber?: number | null;
  episodeNumber?: number | null;
  productionYear?: number | null;
  country?: string | null;
}
```

#### `IEPGRecurrenceConfig`
Configuración de recurrencia:

```typescript
interface IEPGRecurrenceConfig {
  type: EPGRecurrenceType;
  interval?: number;
  daysOfWeek?: EPGDayOfWeek[];
  endDate?: string;
  occurrences?: number;
  exceptions?: string[];
}
```

---

## API Endpoints

### Base URL: `/content`

### Content Schedules

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/schedules` | Crear nuevo schedule |
| GET | `/schedules/:id` | Obtener schedule por ID |
| GET | `/schedules/channel/:channelId` | Obtener schedules de un canal |
| PUT | `/schedules/:id` | Actualizar schedule |
| DELETE | `/schedules/:id` | Eliminar schedule |

### Scheduled Content

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/scheduled` | Crear contenido programado |
| POST | `/scheduled/bulk` | Crear múltiple contenido |
| GET | `/scheduled/:id` | Obtener contenido programado |
| GET | `/scheduled` | Listar contenido programado |
| PUT | `/scheduled/:id` | Actualizar contenido |
| PUT | `/scheduled/:id/reschedule` | Reprogramar contenido |
| PUT | `/scheduled/:id/cancel` | Cancelar contenido |
| DELETE | `/scheduled/:id` | Eliminar contenido |

### EPG

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/epg` | Obtener guía EPG |
| GET | `/epg/now` | Obtener "ahora en vivo" |
| GET | `/epg/channel/:channelId/upcoming` | Próximos en canal |
| GET | `/epg/channel/:channelId/now` | Actual en canal |

### Program Slots

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/program-slots` | Crear slot |
| GET | `/program-slots` | Listar slots |
| PUT | `/program-slots/:id` | Actualizar slot |
| DELETE | `/program-slots/:id` | Eliminar slot |

### Time Blocks

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/time-blocks` | Crear bloque |
| GET | `/time-blocks` | Listar bloques |
| PUT | `/time-blocks/:id` | Actualizar bloque |
| DELETE | `/time-blocks/:id` | Eliminar bloque |

### Editorial Calendar

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/editorial` | Crear entrada editorial |
| GET | `/editorial` | Listar entradas |
| PUT | `/editorial/:id` | Actualizar entrada |
| DELETE | `/editorial/:id` | Eliminar entrada |

### Analytics

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/schedules/:id/gaps` | Detectar huecos |
| GET | `/schedules/:id/analytics` | Analíticas del schedule |
| GET | `/epg/stats` | Estadísticas generales EPG |

### Broadcast Control

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/scheduled/:id/broadcast/start` | Iniciar transmisión |
| POST | `/scheduled/:id/broadcast/end` | Finalizar transmisión |
| PUT | `/scheduled/:id/broadcast/status` | Actualizar estado |
| GET | `/scheduled/:id/broadcast` | Obtener sesión actual |

---

## Servicios

### `epgApi`

Cliente API para todas las operaciones:

```typescript
import { epgApi } from '@/services/epg';

// Crear schedule
const schedule = await epgApi.createContentSchedule({
  channelId: 'channel-1',
  name: 'Programación Canal 1',
  timezone: 'America/New_York',
  defaultDuration: 3600,
  status: EPGScheduleStatus.ACTIVE,
  validFrom: '2024-01-01',
  allowedContentTypes: [EPGContentType.MOVIE, EPGContentType.SERIES_EPISODE],
});

// Programar contenido
const content = await epgApi.createScheduledContent({
  scheduleId: schedule.data.id,
  contentId: 'content-123',
  contentType: EPGContentType.MOVIE,
  title: 'Película de prueba',
  startTime: '2024-01-15T20:00:00Z',
  endTime: '2024-01-15T22:00:00Z',
  duration: 7200,
  priority: EPGSchedulePriority.HIGH,
});

// Obtener EPG
const epg = await epgApi.getEPG({
  date: '2024-01-15',
  channelIds: ['channel-1', 'channel-2'],
});

// Iniciar transmisión
await epgApi.startBroadcast('scheduled-content-id');
```

### `epgService`

Servicio con cache y utilidades:

```typescript
import { epgService } from '@/services/epg';

// Operaciones con cache
const schedule = await epgService.getContentSchedule('schedule-id');
const epgData = await epgService.getEPG({ date: '2024-01-15' });
const nowPlaying = await epgService.getNowPlaying();

// Formatters
const { label, icon, color } = epgService.formatContentType(EPGContentType.MOVIE);
const statusInfo = epgService.formatScheduleStatus(EPGScheduleStatus.ACTIVE);
const priorityInfo = epgService.formatPriority(EPGSchedulePriority.HIGH);

// Utilities
const durationStr = epgService.formatDuration(7200); // "2h 0min"
const timeStr = epgService.formatTime('2024-01-15T20:00:00Z'); // "20:00"
const progress = epgService.calculateProgress(startTime, endTime); // 0-100
const isLive = epgService.isLiveNow(startTime, endTime);
const fillRate = epgService.calculateFillRate(filledMinutes, totalMinutes);
const fillRateColor = epgService.getFillRateColor(96.5); // "text-green-400"

// Grouping
const byChannel = epgService.groupByChannel(entries);
const byDate = epgService.groupByDate(entries);
```

---

## Hooks de React

### Query Hooks

```typescript
import {
  useContentSchedule,
  useChannelSchedules,
  useScheduledContent,
  useScheduleContent,
  useEPG,
  useInfiniteEPG,
  useNowPlaying,
  useChannelUpcoming,
  useChannelNow,
  useProgramSlots,
  useTimeBlocks,
  useEditorialEntries,
  useEPGStats,
  useScheduleGaps,
  useScheduleAnalytics,
  useBroadcastSession,
} from '@/hooks/useEPG';

// Ejemplos de uso
function EPGComponent() {
  // Obtener EPG para hoy
  const { data: epg, isLoading } = useEPG({ 
    date: '2024-01-15',
    channelIds: ['channel-1', 'channel-2'],
  });

  // Obtener lo que está en vivo ahora
  const { data: nowPlaying } = useNowPlaying();

  // EPG con scroll infinito
  const { 
    data: infiniteEPG,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteEPG({ date: '2024-01-15' });

  // Estadísticas
  const { data: stats } = useEPGStats();
}
```

### Mutation Hooks

```typescript
import {
  useCreateContentSchedule,
  useUpdateContentSchedule,
  useDeleteContentSchedule,
  useCreateScheduledContent,
  useBulkScheduleContent,
  useUpdateScheduledContent,
  useRescheduleContent,
  useCancelScheduledContent,
  useCreateProgramSlot,
  useCreateTimeBlock,
  useCreateEditorialEntry,
  useUpdateEditorialEntry,
  useStartBroadcast,
  useEndBroadcast,
  useUpdateBroadcastStatus,
} from '@/hooks/useEPG';

// Ejemplos de uso
function ScheduleManager() {
  const createSchedule = useCreateContentSchedule();
  const scheduleContent = useCreateScheduledContent();
  const bulkSchedule = useBulkScheduleContent();
  const startBroadcast = useStartBroadcast();

  const handleCreateSchedule = async () => {
    await createSchedule.mutateAsync({
      channelId: 'channel-1',
      name: 'Nuevo Schedule',
      // ...
    });
  };

  const handleBulkSchedule = async () => {
    await bulkSchedule.mutateAsync({
      scheduleId: 'schedule-1',
      items: [
        { contentId: 'content-1', startTime: '...', endTime: '...', duration: 3600 },
        { contentId: 'content-2', startTime: '...', endTime: '...', duration: 3600 },
      ],
    });
  };

  const handleStartBroadcast = async (scheduledContentId: string) => {
    await startBroadcast.mutateAsync(scheduledContentId);
  };
}
```

### Utility Hooks

```typescript
import { useEPGFormatters } from '@/hooks/useEPG';

function EPGDisplay() {
  const {
    formatContentType,
    formatScheduleStatus,
    formatPriority,
    formatBroadcastStatus,
    formatRecurrenceType,
    formatDuration,
    formatDurationMinutes,
    formatTime,
    formatDateTime,
    calculateProgress,
    isLiveNow,
    isUpcoming,
    calculateFillRate,
    getFillRateColor,
    groupByChannel,
    groupByDate,
  } = useEPGFormatters();

  const contentInfo = formatContentType(EPGContentType.MOVIE);
  // { label: 'Película', icon: '🎬', color: 'text-purple-400' }

  const progress = calculateProgress(startTime, endTime);
  // 45.5 (percentage)

  const isNowLive = isLiveNow(startTime, endTime);
  // true/false
}
```

---

## Páginas de Administración

### `/admin/epg`

Panel completo de administración EPG con 4 tabs:

1. **Resumen (Overview)**
   - Estadísticas generales (en vivo, hoy, semana, activos)
   - Tasa de llenado con barra de progreso
   - Contenido "ahora en vivo" por canal
   - Distribución por tipo de contenido
   - Distribución por estado

2. **Guía EPG**
   - Vista de programación por canal
   - Filtros por tipo de contenido
   - Filtro "solo en vivo"
   - Indicadores de programa en vivo
   - Barras de progreso para programas actuales
   - Paginación

3. **Transmisión (Broadcast)**
   - Canales transmitiendo en vivo
   - Próximas transmisiones
   - Controles de broadcast (iniciar, pausar, terminar)
   - Centro de control de transmisión

4. **Analíticas**
   - Métricas de slots y fill rate
   - Distribución por tipo de contenido
   - Horarios pico de audiencia
   - Calidad de programación por franja

---

## Flujos de Trabajo

### 1. Crear programación para un canal

```typescript
// 1. Crear el schedule
const schedule = await createSchedule.mutateAsync({
  channelId: 'channel-1',
  name: 'Programación Canal 1 - Q1 2024',
  timezone: 'America/New_York',
  defaultDuration: 3600,
  status: EPGScheduleStatus.DRAFT,
  validFrom: '2024-01-01',
  validUntil: '2024-03-31',
  allowedContentTypes: [
    EPGContentType.MOVIE,
    EPGContentType.SERIES_EPISODE,
    EPGContentType.NEWS,
  ],
});

// 2. Programar contenido en bulk
await bulkSchedule.mutateAsync({
  scheduleId: schedule.id,
  items: programItems.map(item => ({
    contentId: item.contentId,
    startTime: item.startTime,
    endTime: item.endTime,
    duration: item.duration,
    priority: EPGSchedulePriority.NORMAL,
  })),
});

// 3. Activar el schedule
await updateSchedule.mutateAsync({
  id: schedule.id,
  status: EPGScheduleStatus.ACTIVE,
});
```

### 2. Gestión de transmisión en vivo

```typescript
// Obtener lo que está en vivo
const { data: nowPlaying } = useNowPlaying();

// Iniciar transmisión manualmente
await startBroadcast.mutateAsync(scheduledContentId);

// Actualizar estado de transmisión
await updateBroadcastStatus.mutateAsync({
  scheduledContentId,
  status: EPGBroadcastStatus.PAUSED,
  notes: 'Pausa comercial',
});

// Finalizar transmisión
await endBroadcast.mutateAsync({ scheduledContentId });
```

### 3. Detectar y llenar huecos

```typescript
// 1. Detectar huecos en la programación
const { data: gaps } = useScheduleGaps('schedule-id', {
  startDate: '2024-01-15',
  endDate: '2024-01-21',
});

// 2. Analizar huecos
gaps.forEach(gap => {
  console.log(`Hueco: ${gap.startTime} - ${gap.endTime} (${gap.durationMinutes}min)`);
  console.log(`Sugerencias: ${gap.suggestedContent?.length || 0}`);
});

// 3. Llenar con contenido sugerido
const fillContent = gaps.filter(g => g.suggestedContent?.length > 0);
```

---

## Ejemplos de Uso

### Componente de Now Playing

```tsx
function NowPlayingWidget() {
  const { data: nowPlaying, isLoading } = useNowPlaying();
  const { formatTime, calculateProgress, formatDuration } = useEPGFormatters();

  if (isLoading) return <Spinner />;

  return (
    <div className="grid grid-cols-3 gap-4">
      {nowPlaying?.map(({ channelId, channelName, current, next }) => (
        <div key={channelId} className="bg-gray-800 rounded-xl p-4">
          <h3 className="font-bold">{channelName}</h3>
          
          {current && (
            <div className="mt-4">
              <span className="badge badge-live">EN VIVO</span>
              <h4>{current.title}</h4>
              <p>{formatTime(current.startTime)} - {formatTime(current.endTime)}</p>
              <ProgressBar value={calculateProgress(current.startTime, current.endTime)} />
            </div>
          )}
          
          {next && (
            <div className="mt-4 opacity-60">
              <p className="text-xs">SIGUIENTE</p>
              <p>{next.title} - {formatTime(next.startTime)}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

### Componente de EPG Grid

```tsx
function EPGGrid({ date }: { date: string }) {
  const { data, isLoading } = useEPG({ date });
  const { groupByChannel, formatTime, isLiveNow } = useEPGFormatters();

  if (isLoading) return <Spinner />;

  const channelGroups = groupByChannel(data?.data || []);

  return (
    <div className="space-y-6">
      {Object.entries(channelGroups).map(([channelId, entries]) => (
        <div key={channelId}>
          <h3>{entries[0]?.channelName}</h3>
          <div className="flex gap-1 overflow-x-auto">
            {entries.map(entry => (
              <div
                key={entry.id}
                className={`program-slot ${isLiveNow(entry.startTime, entry.endTime) ? 'live' : ''}`}
                style={{ width: `${entry.duration / 60}px` }}
              >
                <p className="font-medium truncate">{entry.title}</p>
                <p className="text-xs">{formatTime(entry.startTime)}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

## Configuración

### Constantes por defecto

```typescript
// Configuración default de schedule
const DEFAULT_EPG_SCHEDULE_CONFIG = {
  timezone: 'UTC',
  defaultDuration: 3600,
  maxItemsPerDay: 100,
  minGapMinutes: 5,
  maxGapMinutes: 60,
  allowOverlap: false,
};

// Bloques horarios default
const DEFAULT_EPG_TIME_BLOCKS = [
  { name: 'Madrugada', startHour: 0, endHour: 6 },
  { name: 'Mañana', startHour: 6, endHour: 12 },
  { name: 'Tarde', startHour: 12, endHour: 18 },
  { name: 'Prime Time', startHour: 18, endHour: 23 },
  { name: 'Late Night', startHour: 23, endHour: 24 },
];
```

### TTL de cache

```typescript
const CACHE_TTL = {
  SCHEDULE: 5 * 60 * 1000,      // 5 minutos
  SCHEDULED_CONTENT: 2 * 60 * 1000,  // 2 minutos
  EPG: 1 * 60 * 1000,           // 1 minuto
  NOW_PLAYING: 30 * 1000,       // 30 segundos
  STATS: 5 * 60 * 1000,         // 5 minutos
};
```

---

## Archivos del módulo

| Archivo | Descripción | Líneas |
|---------|-------------|--------|
| `src/types/epg.types.ts` | Tipos, enums, interfaces, DTOs | ~600 |
| `src/services/epg/epg.api.ts` | Cliente API | ~450 |
| `src/services/epg/epg.service.ts` | Servicio con cache | ~500 |
| `src/services/epg/index.ts` | Exports | ~50 |
| `src/hooks/useEPG.ts` | React Query hooks | ~500 |
| `src/app/[locale]/(admin)/admin/epg/page.tsx` | Panel admin | ~850 |

**Total aproximado: ~2,950 líneas de código**

---

## Próximos pasos

- [ ] Integrar con sistema de notificaciones para alertas de programación
- [ ] Añadir vista de calendario visual (drag & drop)
- [ ] Implementar templates de programación reutilizables
- [ ] Integrar con sistema de analytics de audiencia
- [ ] Añadir exportación/importación de EPG en formatos estándar (XMLTV)
