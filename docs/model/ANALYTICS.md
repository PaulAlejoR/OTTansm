# Módulo de Analytics

Este documento describe el sistema completo de analytics de la plataforma OTT, incluyendo tracking de eventos, métricas de video, audiencia, retención, dashboards y reportes.

## Índice

- [Modelos de Datos](#modelos-de-datos)
- [Endpoints de Tracking](#endpoints-de-tracking)
- [Endpoints de Consultas](#endpoints-de-consultas)
- [Endpoints de Video Stats](#endpoints-de-video-stats)
- [Endpoints de Watch History](#endpoints-de-watch-history)
- [Endpoints de Métricas Avanzadas](#endpoints-de-métricas-avanzadas)
- [DTOs](#dtos)
- [Enums](#enums)
- [Ejemplos de Uso](#ejemplos-de-uso)

---

## Modelos de Datos

### AnalyticsEvent (Evento de Analytics)

| Campo          | Tipo      | Descripción                              |
| -------------- | --------- | ---------------------------------------- |
| id             | UUID      | Identificador único del evento           |
| userId         | UUID?     | ID del usuario (null para anónimos)      |
| videoId        | UUID?     | ID del video relacionado                 |
| eventType      | String    | Tipo de evento (max 50 chars)            |
| eventName      | String    | Nombre del evento (max 100 chars)        |
| properties     | Json      | Propiedades del evento (JSONB)           |
| sessionId      | UUID?     | ID de sesión                             |
| deviceId       | String?   | ID del dispositivo                       |
| deviceType     | String?   | Tipo de dispositivo                      |
| os             | String?   | Sistema operativo                        |
| browser        | String?   | Navegador                                |
| ipAddress      | Inet?     | Dirección IP                             |
| userAgent      | Text?     | User agent completo                      |
| country        | String?   | País (ISO 3166-1 alpha-2)                |
| region         | String?   | Región/Estado                            |
| city           | String?   | Ciudad                                   |
| latitude       | Decimal?  | Latitud                                  |
| longitude      | Decimal?  | Longitud                                 |
| referrerUrl    | String?   | URL del referrer                         |
| referrerDomain | String?   | Dominio del referrer                     |
| createdAt      | DateTime  | Fecha de creación                        |

**Índices optimizados:**
- `userId + createdAt DESC`
- `videoId + createdAt DESC`
- `eventType + createdAt DESC`
- `sessionId + createdAt DESC`
- `country + createdAt DESC`

---

## Endpoints de Tracking

**Base URL:** `/analytics`

### Tracking de Eventos

| Método | Endpoint               | Descripción                       | Autenticación |
| ------ | ---------------------- | --------------------------------- | ------------- |
| POST   | `/events`              | Registrar evento individual       | Pública       |
| POST   | `/events/batch`        | Registrar lote de eventos (1-100) | Pública       |
| POST   | `/events/video`        | Registrar evento de video         | Pública       |
| POST   | `/events/engagement`   | Registrar evento de engagement    | Usuario       |
| POST   | `/events/page-view`    | Registrar page view               | Pública       |
| POST   | `/events/search`       | Registrar búsqueda                | Pública       |

---

## Endpoints de Consultas

**Roles:** ADMIN

| Método | Endpoint              | Descripción                          |
| ------ | --------------------- | ------------------------------------ |
| GET    | `/events`             | Obtener eventos con filtros          |
| GET    | `/events/:id`         | Obtener evento por ID                |
| GET    | `/events/count/by-type` | Contar eventos agrupados por tipo  |

### Parámetros de Query para `/events`

| Parámetro  | Tipo                | Descripción                         |
| ---------- | ------------------- | ----------------------------------- |
| eventType  | AnalyticsEventType  | Filtrar por tipo de evento          |
| userId     | UUID                | Filtrar por usuario                 |
| videoId    | UUID                | Filtrar por video                   |
| sessionId  | UUID                | Filtrar por sesión                  |
| deviceType | DeviceType          | Filtrar por dispositivo             |
| country    | String              | Filtrar por país                    |
| startDate  | Date                | Fecha de inicio                     |
| endDate    | Date                | Fecha de fin                        |
| page       | Number              | Número de página (default: 1)       |
| limit      | Number              | Items por página (1-100, default: 20) |

---

## Endpoints de Video Stats

**Roles:** ADMIN

| Método | Endpoint                           | Descripción                       |
| ------ | ---------------------------------- | --------------------------------- |
| GET    | `/videos/:videoId/stats`           | Estadísticas de un video          |
| PUT    | `/videos/:videoId/stats/increment` | Incrementar stats manualmente     |
| GET    | `/videos/top`                      | Top videos por vistas             |
| GET    | `/videos/:videoId/time-series`     | Series temporales de un video     |

### Parámetros para Video Stats

| Parámetro   | Tipo            | Descripción                          |
| ----------- | --------------- | ------------------------------------ |
| startDate   | Date            | Fecha de inicio (requerido)          |
| endDate     | Date            | Fecha de fin (requerido)             |
| granularity | TimeGranularity | Granularidad temporal                |
| metric      | String          | Métrica: views, watchTime, likes, comments |
| limit       | Number          | Límite de resultados (default: 10)   |

---

## Endpoints de Watch History

**Base URL:** `/analytics/watch-history`

| Método | Endpoint             | Descripción                        | Autenticación |
| ------ | -------------------- | ---------------------------------- | ------------- |
| GET    | `/watch-history`     | Obtener historial del usuario      | Usuario       |
| PUT    | `/watch-history`     | Actualizar progreso de video       | Usuario       |
| GET    | `/watch-history/continue` | Lista "Continuar viendo"      | Usuario       |
| GET    | `/watch-history/:videoId` | Progreso de un video específico | Usuario     |
| DELETE | `/watch-history/:videoId` | Eliminar video del historial  | Usuario       |
| DELETE | `/watch-history`     | Limpiar todo el historial          | Usuario       |

### Parámetros de Watch History

| Parámetro | Tipo    | Descripción                          |
| --------- | ------- | ------------------------------------ |
| page      | Number  | Número de página (default: 1)        |
| limit     | Number  | Items por página (default: 20)       |
| completed | Boolean | Filtrar por videos completados       |

---

## Endpoints de Métricas Avanzadas

**Roles:** ADMIN

### Real-Time

| Método | Endpoint       | Descripción                |
| ------ | -------------- | -------------------------- |
| GET    | `/real-time`   | Métricas en tiempo real    |

**Respuesta:**
```json
{
  "activeUsers": 1250,
  "activeViewers": 890,
  "viewsLastMinute": 45,
  "viewsLastHour": 2340
}
```

### Audience Analytics

| Método | Endpoint    | Descripción              |
| ------ | ----------- | ------------------------ |
| GET    | `/audience` | Analytics de audiencia   |

| Parámetro        | Tipo    | Descripción                    |
| ---------------- | ------- | ------------------------------ |
| startDate        | Date    | Fecha de inicio (requerido)    |
| endDate          | Date    | Fecha de fin (requerido)       |
| includeGeography | Boolean | Incluir datos geográficos      |
| includeDevices   | Boolean | Incluir datos de dispositivos  |

### Retention Analytics

| Método | Endpoint      | Descripción               |
| ------ | ------------- | ------------------------- |
| GET    | `/retention`  | Análisis de retención     |

| Parámetro         | Tipo            | Descripción                    |
| ----------------- | --------------- | ------------------------------ |
| startDate         | Date            | Fecha de inicio (requerido)    |
| endDate           | Date            | Fecha de fin (requerido)       |
| cohortGranularity | TimeGranularity | Granularidad de cohortes       |
| retentionPeriods  | Number          | Períodos de retención (default: 7) |

### KPIs Dashboard

| Método | Endpoint | Descripción          |
| ------ | -------- | -------------------- |
| GET    | `/kpis`  | Dashboard de KPIs    |

| Parámetro           | Tipo | Descripción                         |
| ------------------- | ---- | ----------------------------------- |
| startDate           | Date | Fecha de inicio (requerido)         |
| endDate             | Date | Fecha de fin (requerido)            |
| comparisonStartDate | Date | Inicio del período de comparación   |
| comparisonEndDate   | Date | Fin del período de comparación      |

### Data Management

| Método | Endpoint   | Descripción                        | Roles |
| ------ | ---------- | ---------------------------------- | ----- |
| DELETE | `/cleanup` | Limpiar datos antiguos             | ADMIN |

| Parámetro     | Tipo   | Descripción                         |
| ------------- | ------ | ----------------------------------- |
| retentionDays | Number | Días a retener (elimina más viejos) |

---

## DTOs

### CreateAnalyticsEventDto

```typescript
{
  userId?: string;            // UUID del usuario (opcional)
  videoId?: string;           // UUID del video (opcional)
  eventType: string;          // Tipo de evento (requerido, max 50)
  eventName: string;          // Nombre del evento (requerido, max 100)
  properties?: object;        // Propiedades adicionales (JSON)
  sessionId?: string;         // ID de sesión
  deviceId?: string;          // ID del dispositivo
  deviceType?: DeviceType;    // mobile, desktop, tablet, tv
  os?: string;                // Sistema operativo
  browser?: string;           // Navegador
  ipAddress?: string;         // Dirección IP
  userAgent?: string;         // User agent completo
  country?: string;           // País (2 caracteres)
  region?: string;            // Región/Estado
  city?: string;              // Ciudad
  latitude?: number;          // -90 a 90
  longitude?: number;         // -180 a 180
  referrerUrl?: string;       // URL del referrer
  referrerDomain?: string;    // Dominio del referrer
}
```

### TrackVideoEventDto

```typescript
{
  videoId: string;            // UUID del video (requerido)
  eventType: AnalyticsEventType; // Tipo de evento (requerido)
  currentTime?: number;       // Tiempo actual en segundos
  duration?: number;          // Duración del video en segundos
  percentage?: number;        // Porcentaje visto (0-100)
  quality?: string;           // Calidad de video (1080p, 720p, etc.)
  playbackRate?: number;      // Velocidad de reproducción (0.25-4)
  volume?: number;            // Volumen (0-1)
  isMuted?: boolean;          // Está silenciado
  isFullscreen?: boolean;     // Está en pantalla completa
  errorCode?: string;         // Código de error (si aplica)
  errorMessage?: string;      // Mensaje de error (si aplica)
}
```

### TrackEngagementEventDto

```typescript
{
  targetId: string;           // UUID del objetivo (requerido)
  targetType: string;         // video, channel, playlist, etc.
  eventType: AnalyticsEventType; // like, comment, share, etc.
  value?: number;             // Valor numérico asociado
  commentId?: string;         // ID del comentario (si aplica)
  shareMethod?: string;       // Método de compartir
  sharePlatform?: string;     // twitter, facebook, whatsapp, etc.
}
```

### TrackPageViewDto

```typescript
{
  pageUrl: string;            // URL de la página (requerido)
  pagePath?: string;          // Path de la página
  pageTitle?: string;         // Título de la página
  previousPage?: string;      // Página anterior
  timeOnPreviousPage?: number; // Tiempo en la página anterior (ms)
}
```

### TrackSearchEventDto

```typescript
{
  searchQuery: string;        // Query de búsqueda (requerido)
  resultsCount?: number;      // Número de resultados
  filters?: object;           // Filtros aplicados
  clickedPosition?: number;   // Posición del resultado clicado
  clickedResultId?: string;   // ID del resultado clicado
}
```

### TrackEventBatchDto

```typescript
{
  events: CreateAnalyticsEventDto[]; // Lista de eventos (1-100)
  batchId?: string;           // ID del lote
  clientTimestamp?: Date;     // Timestamp del cliente
}
```

### UpdateWatchHistoryDto

```typescript
{
  videoId: string;            // UUID del video (requerido)
  progressSeconds: number;    // Progreso en segundos (requerido)
  durationSeconds?: number;   // Duración total del video
  watchTimeSeconds?: number;  // Tiempo visto en esta sesión
  completed?: boolean;        // Video completado
  sessionId?: string;         // ID de sesión
  deviceType?: DeviceType;    // Tipo de dispositivo
}
```

### QueryEventsDto

```typescript
{
  userId?: string;            // Filtrar por usuario
  videoId?: string;           // Filtrar por video
  channelId?: string;         // Filtrar por canal
  eventType?: string;         // Tipo de evento
  eventTypes?: string[];      // Múltiples tipos de evento
  sessionId?: string;         // Filtrar por sesión
  deviceType?: DeviceType;    // Filtrar por dispositivo
  country?: string;           // Filtrar por país
  countries?: string[];       // Múltiples países
  startDate?: Date;           // Fecha de inicio
  endDate?: Date;             // Fecha de fin
  page?: number;              // Página (default: 1)
  limit?: number;             // Límite (1-100, default: 20)
}
```

### TimeSeriesQueryDto

```typescript
{
  metric: string;             // Nombre de la métrica (requerido)
  startTime: Date;            // Fecha/hora de inicio (requerido)
  endTime: Date;              // Fecha/hora de fin (requerido)
  granularity: TimeGranularity; // Granularidad temporal (requerido)
  filters?: object;           // Filtros adicionales
  groupBy?: string[];         // Campos para agrupar
  fillGaps?: boolean;         // Rellenar huecos (default: true)
  fillValue?: number;         // Valor para rellenar (default: 0)
}
```

### CreateDashboardDto

```typescript
{
  name: string;               // Nombre (requerido, max 100)
  description?: string;       // Descripción (max 500)
  type: DashboardType;        // admin, creator, executive, etc.
  isPublic?: boolean;         // Dashboard público (default: false)
  widgets?: CreateWidgetDto[]; // Widgets del dashboard
  refreshInterval?: number;   // Intervalo de refresh (30-3600 segundos)
}
```

### CreateWidgetDto

```typescript
{
  type: WidgetType;           // metric, chart_line, table, etc.
  title: string;              // Título (max 100)
  description?: string;       // Descripción (max 500)
  config: object;             // Configuración del widget
  position: {                 // Posición en el grid
    x: number;
    y: number;
    width: number;
    height: number;
  };
  refreshInterval?: number;   // Intervalo de refresh (10-3600 segundos)
}
```

### CreateReportDto

```typescript
{
  name: string;               // Nombre (requerido, max 100)
  description?: string;       // Descripción (max 500)
  type: ReportType;           // overview, engagement, audience, etc.
  sections: ReportSectionDto[]; // Secciones (mín 1)
  filters?: MetricFilterDto[]; // Filtros del reporte
  schedule?: ReportScheduleDto; // Programación
  format: ExportFormat;       // json, csv, xlsx, pdf
  recipients?: string[];      // Emails para notificación
}
```

### CreateFunnelDto

```typescript
{
  name: string;               // Nombre (max 100)
  description?: string;       // Descripción (max 500)
  steps: FunnelStepDto[];     // Pasos del funnel (2-10)
  timeWindow?: number;        // Ventana de tiempo en minutos (1-43200)
}
```

---

## Enums

### AnalyticsEventType

```typescript
enum AnalyticsEventType {
  // Eventos de video
  VIDEO_VIEW = 'video_view',
  VIDEO_START = 'video_start',
  VIDEO_PAUSE = 'video_pause',
  VIDEO_RESUME = 'video_resume',
  VIDEO_SEEK = 'video_seek',
  VIDEO_COMPLETE = 'video_complete',
  VIDEO_BUFFER = 'video_buffer',
  VIDEO_ERROR = 'video_error',
  VIDEO_QUALITY_CHANGE = 'video_quality_change',

  // Eventos de engagement
  LIKE = 'like',
  UNLIKE = 'unlike',
  DISLIKE = 'dislike',
  COMMENT = 'comment',
  SHARE = 'share',
  FAVORITE = 'favorite',
  UNFAVORITE = 'unfavorite',
  SUBSCRIBE = 'subscribe',
  UNSUBSCRIBE = 'unsubscribe',

  // Eventos de navegación
  PAGE_VIEW = 'page_view',
  SEARCH = 'search',
  CLICK = 'click',
  SCROLL = 'scroll',
  NAVIGATION = 'navigation',

  // Eventos de usuario
  USER_SIGNUP = 'user_signup',
  USER_LOGIN = 'user_login',
  USER_LOGOUT = 'user_logout',
  USER_PROFILE_UPDATE = 'user_profile_update',
  USER_SETTINGS_CHANGE = 'user_settings_change',

  // Eventos de monetización
  SUBSCRIPTION_START = 'subscription_start',
  SUBSCRIPTION_CANCEL = 'subscription_cancel',
  SUBSCRIPTION_RENEW = 'subscription_renew',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILURE = 'payment_failure',
  AD_IMPRESSION = 'ad_impression',
  AD_CLICK = 'ad_click',
  AD_SKIP = 'ad_skip',
  AD_COMPLETE = 'ad_complete',

  // Eventos de sistema
  ERROR = 'error',
  PERFORMANCE = 'performance',
  CUSTOM = 'custom',
}
```

### DeviceType

```typescript
enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TABLET = 'tablet',
  TV = 'tv',
  UNKNOWN = 'unknown',
}
```

### TimeGranularity

```typescript
enum TimeGranularity {
  MINUTE = 'minute',
  HOUR = 'hour',
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  QUARTER = 'quarter',
  YEAR = 'year',
}
```

### MetricType

```typescript
enum MetricType {
  COUNT = 'count',
  SUM = 'sum',
  AVERAGE = 'average',
  MIN = 'min',
  MAX = 'max',
  PERCENTILE = 'percentile',
  UNIQUE = 'unique',
  RATE = 'rate',
}
```

### ReportType

```typescript
enum ReportType {
  OVERVIEW = 'overview',
  ENGAGEMENT = 'engagement',
  AUDIENCE = 'audience',
  REVENUE = 'revenue',
  CONTENT = 'content',
  RETENTION = 'retention',
  ACQUISITION = 'acquisition',
  REAL_TIME = 'real_time',
  CUSTOM = 'custom',
}
```

### ReportStatus

```typescript
enum ReportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}
```

### ExportFormat

```typescript
enum ExportFormat {
  JSON = 'json',
  CSV = 'csv',
  XLSX = 'xlsx',
  PDF = 'pdf',
}
```

### DashboardType

```typescript
enum DashboardType {
  ADMIN = 'admin',
  CREATOR = 'creator',
  EXECUTIVE = 'executive',
  MARKETING = 'marketing',
  CONTENT = 'content',
  CUSTOM = 'custom',
}
```

### WidgetType

```typescript
enum WidgetType {
  METRIC = 'metric',
  CHART_LINE = 'chart_line',
  CHART_BAR = 'chart_bar',
  CHART_PIE = 'chart_pie',
  CHART_AREA = 'chart_area',
  TABLE = 'table',
  MAP = 'map',
  HEATMAP = 'heatmap',
  FUNNEL = 'funnel',
  GAUGE = 'gauge',
  LEADERBOARD = 'leaderboard',
  REAL_TIME = 'real_time',
}
```

### FilterOperator

```typescript
enum FilterOperator {
  EQUALS = 'eq',
  NOT_EQUALS = 'neq',
  GREATER_THAN = 'gt',
  GREATER_THAN_OR_EQUALS = 'gte',
  LESS_THAN = 'lt',
  LESS_THAN_OR_EQUALS = 'lte',
  IN = 'in',
  NOT_IN = 'nin',
  CONTAINS = 'contains',
  STARTS_WITH = 'starts_with',
  ENDS_WITH = 'ends_with',
  BETWEEN = 'between',
  IS_NULL = 'is_null',
  IS_NOT_NULL = 'is_not_null',
}
```

---

## Ejemplos de Uso

### Registrar Evento de Video

```bash
curl -X POST http://localhost:3000/analytics/events/video \
  -H "Content-Type: application/json" \
  -d '{
    "videoId": "123e4567-e89b-12d3-a456-426614174000",
    "eventType": "video_start",
    "currentTime": 0,
    "duration": 3600,
    "quality": "1080p",
    "isFullscreen": false
  }'
```

### Registrar Lote de Eventos

```bash
curl -X POST http://localhost:3000/analytics/events/batch \
  -H "Content-Type: application/json" \
  -d '{
    "batchId": "batch-123",
    "events": [
      {
        "eventType": "video_view",
        "eventName": "Video Viewed",
        "videoId": "video-uuid-1",
        "properties": { "source": "homepage" }
      },
      {
        "eventType": "video_start",
        "eventName": "Video Started",
        "videoId": "video-uuid-1",
        "properties": { "autoplay": true }
      }
    ]
  }'
```

### Registrar Evento de Engagement

```bash
curl -X POST http://localhost:3000/analytics/events/engagement \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "targetId": "video-uuid-here",
    "targetType": "video",
    "eventType": "share",
    "shareMethod": "copy_link",
    "sharePlatform": "twitter"
  }'
```

### Actualizar Progreso de Video

```bash
curl -X PUT http://localhost:3000/analytics/watch-history \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "videoId": "video-uuid-here",
    "progressSeconds": 1250,
    "durationSeconds": 3600,
    "watchTimeSeconds": 300,
    "completed": false
  }'
```

### Obtener Historial de Reproducción

```bash
curl "http://localhost:3000/analytics/watch-history?page=1&limit=20&completed=false" \
  -H "Authorization: Bearer <token>"
```

### Obtener Lista "Continuar Viendo"

```bash
curl "http://localhost:3000/analytics/watch-history/continue?limit=10" \
  -H "Authorization: Bearer <token>"
```

### Consultar Eventos (Admin)

```bash
curl "http://localhost:3000/analytics/events?eventType=video_view&startDate=2024-01-01&endDate=2024-01-31&limit=50" \
  -H "Authorization: Bearer <admin-token>"
```

### Obtener Estadísticas de Video (Admin)

```bash
curl "http://localhost:3000/analytics/videos/video-uuid/stats?startDate=2024-01-01&endDate=2024-01-31&granularity=day" \
  -H "Authorization: Bearer <admin-token>"
```

### Obtener Top Videos (Admin)

```bash
curl "http://localhost:3000/analytics/videos/top?startDate=2024-01-01&endDate=2024-01-31&limit=10" \
  -H "Authorization: Bearer <admin-token>"
```

### Obtener Series Temporales de Video (Admin)

```bash
curl "http://localhost:3000/analytics/videos/video-uuid/time-series?metric=views&startDate=2024-01-01&endDate=2024-01-31&granularity=day" \
  -H "Authorization: Bearer <admin-token>"
```

### Métricas en Tiempo Real (Admin)

```bash
curl http://localhost:3000/analytics/real-time \
  -H "Authorization: Bearer <admin-token>"
```

**Respuesta:**
```json
{
  "activeUsers": 1250,
  "activeViewers": 890,
  "viewsLastMinute": 45,
  "viewsLastHour": 2340
}
```

### Analytics de Audiencia (Admin)

```bash
curl "http://localhost:3000/analytics/audience?startDate=2024-01-01&endDate=2024-01-31&includeGeography=true&includeDevices=true" \
  -H "Authorization: Bearer <admin-token>"
```

### Análisis de Retención (Admin)

```bash
curl "http://localhost:3000/analytics/retention?startDate=2024-01-01&endDate=2024-01-31&cohortGranularity=week&retentionPeriods=8" \
  -H "Authorization: Bearer <admin-token>"
```

### Dashboard de KPIs (Admin)

```bash
curl "http://localhost:3000/analytics/kpis?startDate=2024-01-01&endDate=2024-01-31&comparisonStartDate=2023-12-01&comparisonEndDate=2023-12-31" \
  -H "Authorization: Bearer <admin-token>"
```

### Limpiar Datos Antiguos (Admin)

```bash
curl -X DELETE "http://localhost:3000/analytics/cleanup?retentionDays=90" \
  -H "Authorization: Bearer <admin-token>"
```

**Respuesta:**
```json
{
  "eventsDeleted": 150000,
  "statsDeleted": 5000
}
```

---

## Flujo de Analytics

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE ANALYTICS                                │
└─────────────────────────────────────────────────────────────────────────┘

1. CAPTURA DE EVENTOS
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Usuario    │ -> │   Tracking   │ -> │  Almacenar   │
   │   Acción     │    │   Endpoint   │    │   Evento     │
   └──────────────┘    └──────────────┘    └──────────────┘

2. PROCESAMIENTO
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Evento     │ -> │  Enriquecer  │ -> │   Agregar    │
   │    Raw       │    │   Datos      │    │   Métricas   │
   └──────────────┘    └──────────────┘    └──────────────┘

3. ANÁLISIS
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │   Métricas   │ -> │   Calcular   │ -> │   Generar    │
   │  Agregadas   │    │    KPIs      │    │   Reportes   │
   └──────────────┘    └──────────────┘    └──────────────┘

4. VISUALIZACIÓN
   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
   │  Dashboards  │ <- │   Widgets    │ <- │    APIs      │
   │              │    │   Charts     │    │   Consulta   │
   └──────────────┘    └──────────────┘    └──────────────┘
```

---

## Métricas Clave

### Engagement

| Métrica         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| Watch Time      | Tiempo total de reproducción                   |
| Avg. View Duration | Duración promedio de visualización          |
| Completion Rate | Porcentaje de videos completados               |
| Engagement Rate | (likes + comments + shares) / views            |

### Audiencia

| Métrica         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| DAU             | Daily Active Users                             |
| WAU             | Weekly Active Users                            |
| MAU             | Monthly Active Users                           |
| New Users       | Usuarios nuevos en el período                  |
| Returning Users | Usuarios que regresan                          |

### Retención

| Métrica         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| D1 Retention    | Retención al día 1                             |
| D7 Retention    | Retención a los 7 días                         |
| D30 Retention   | Retención a los 30 días                        |
| Churn Rate      | Tasa de abandono                               |

### Contenido

| Métrica         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| Total Views     | Vistas totales                                 |
| Unique Viewers  | Espectadores únicos                            |
| Avg. Views/User | Vistas promedio por usuario                    |
| Top Content     | Contenido más visto                            |

---

## Notas Importantes

1. **Eventos Anónimos**: Los eventos públicos pueden registrarse sin autenticación (userId será null)
2. **Batching**: Se recomienda usar batch para registrar múltiples eventos (max 100 por lote)
3. **Retención de Datos**: Configurar política de limpieza para evitar crecimiento excesivo
4. **Índices**: El modelo tiene índices optimizados para consultas por tiempo, usuario, video y sesión
5. **Time Zones**: Todas las fechas deben enviarse en formato ISO 8601 con timezone
6. **Granularidad**: Para reportes largos, usar granularidad mayor (day, week, month)
7. **Real-Time**: Las métricas en tiempo real se calculan sobre los últimos 60 minutos
