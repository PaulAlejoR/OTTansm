# Stream Module

Módulo de streaming en vivo para la plataforma OTT. Proporciona funcionalidades completas para transmisiones en vivo, incluyendo gestión de streams, claves RTMP, WebSocket para interacciones en tiempo real, chat en vivo, estadísticas de audiencia y callbacks para servidores RTMP.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [WebSocket Events](#websocket-events)
- [Callbacks RTMP](#callbacks-rtmp)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### IStream

```typescript
interface IStream {
  id: string;
  channelId: string;
  userId: string;
  categoryId?: string | null;
  title: string;
  description?: string | null;
  thumbnailUrl?: string | null;
  streamKey?: string | null;
  rtmpUrl?: string | null;
  hlsUrl?: string | null;
  dashUrl?: string | null;
  streamType: StreamType;
  streamQuality: StreamQuality;
  status: StreamStatus;
  scheduledStartAt?: Date | null;
  actualStartAt?: Date | null;
  endedAt?: Date | null;
  isAdult: boolean;
  ageRestriction: number;
  requiresPremium: boolean;
  allowComments: boolean;
  allowReactions: boolean;
  currentViewers: number;
  peakViewers: number;
  totalViews: number;
  uniqueViewers: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  tags: string[];
  language: string;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
```

### IStreamWithRelations

```typescript
interface IStreamWithRelations extends IStream {
  channel?: {
    id: string;
    name: string;
    handle: string;
    avatarUrl?: string | null;
  };
  user?: {
    id: string;
    username: string;
    displayName?: string | null;
    avatarUrl?: string | null;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  } | null;
}
```

### IStreamKey

```typescript
interface IStreamKey {
  streamKey: string;
  rtmpUrl: string;
  createdAt: Date;
  expiresAt?: Date;
}
```

### IStreamStats

```typescript
interface IStreamStats {
  currentViewers: number;
  peakViewers: number;
  totalViews: number;
  uniqueViewers: number;
  likesCount: number;
  dislikesCount: number;
  commentsCount: number;
  averageWatchTime?: number;
  chatMessagesCount?: number;
}
```

### IStreamAnalytics

```typescript
interface IStreamAnalytics {
  streamId: string;
  viewerHistory: IViewerDataPoint[];
  geographicDistribution: IGeographicData[];
  deviceBreakdown: IDeviceData[];
  qualityMetrics: IQualityMetrics;
}

interface IViewerDataPoint {
  timestamp: Date;
  viewers: number;
}

interface IGeographicData {
  country: string;
  region?: string;
  viewers: number;
  percentage: number;
}

interface IDeviceData {
  deviceType: string;
  count: number;
  percentage: number;
}

interface IQualityMetrics {
  averageBitrate: number;
  bufferingRate: number;
  startupTime: number;
  errorRate: number;
}
```

### IStreamViewer

```typescript
interface IStreamViewer {
  odId: string;
  streamId: string;
  userId?: string;
  sessionId: string;
  ipAddress: string;
  userAgent: string;
  quality: StreamQuality;
  joinedAt: Date;
  lastHeartbeat: Date;
}
```

### IStreamChatMessage

```typescript
interface IStreamChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  message: string;
  type: 'message' | 'emote' | 'system' | 'subscription' | 'donation';
  metadata?: Record<string, unknown>;
  createdAt: Date;
}
```

### IStreamConfig

```typescript
interface IStreamConfig {
  maxBitrate: number;
  maxResolution: string;
  maxDuration: number;
  allowedCodecs: string[];
  transcoding: ITranscodingConfig;
  recording: IRecordingConfig;
}

interface ITranscodingConfig {
  enabled: boolean;
  qualities: StreamQuality[];
  preset: 'ultrafast' | 'fast' | 'medium' | 'slow';
  codec: 'h264' | 'h265' | 'vp9';
}

interface IRecordingConfig {
  enabled: boolean;
  format: 'mp4' | 'mkv' | 'ts';
  storagePath: string;
  maxStorageSize?: number;
}
```

### IStreamHealth

```typescript
interface IStreamHealth {
  isHealthy: boolean;
  bitrate: number;
  fps: number;
  resolution: string;
  codec: string;
  uptime: number;
  droppedFrames: number;
  errors: string[];
}
```

### IPaginatedStreams

```typescript
interface IPaginatedStreams {
  data: IStreamWithRelations[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
```

---

## Enums

### StreamType

| Valor | Descripción |
|-------|-------------|
| `LIVE` | Transmisión en vivo |
| `VOD` | Video bajo demanda |
| `DVR` | Digital Video Recording |

### StreamStatus

| Valor | Descripción |
|-------|-------------|
| `IDLE` | Inactivo/preparado |
| `STARTING` | Iniciando |
| `LIVE` | En vivo |
| `PAUSED` | Pausado |
| `ENDING` | Finalizando |
| `ENDED` | Finalizado |
| `ERROR` | Error |

### StreamQuality

| Valor | Descripción |
|-------|-------------|
| `AUTO` | Automático |
| `FOURK` | 4K (2160p) |
| `TWOK` | 2K (1440p) |
| `P1080` | Full HD (1080p) |
| `P720` | HD (720p) |
| `P480` | SD (480p) |
| `P360` | Low (360p) |

### StreamEventType

| Valor | Descripción |
|-------|-------------|
| `stream:started` | Stream iniciado |
| `stream:ended` | Stream finalizado |
| `stream:paused` | Stream pausado |
| `stream:resumed` | Stream reanudado |
| `viewer:joined` | Espectador unido |
| `viewer:left` | Espectador salió |
| `chat:message` | Mensaje de chat |
| `chat:cleared` | Chat limpiado |
| `stats:updated` | Estadísticas actualizadas |
| `quality:changed` | Calidad cambiada |
| `error:occurred` | Error ocurrido |

### StreamSortField

| Valor | Descripción |
|-------|-------------|
| `createdAt` | Fecha de creación |
| `currentViewers` | Espectadores actuales |
| `totalViews` | Vistas totales |
| `likesCount` | Número de likes |
| `scheduledStartAt` | Fecha programada |
| `actualStartAt` | Inicio real |

---

## DTOs

### CreateStreamDto

```typescript
class CreateStreamDto {
  @IsUUID()
  channelId: string;                   // ID del canal

  @IsString()
  @MinLength(3)
  @MaxLength(255)
  title: string;                       // Título del stream

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;                // Descripción

  @IsOptional()
  @IsUUID()
  categoryId?: string;                 // ID de categoría

  @IsOptional()
  @IsString()
  @MaxLength(500)
  thumbnailUrl?: string;               // URL del thumbnail

  @IsOptional()
  @IsEnum(StreamType)
  streamType?: StreamType;             // Tipo (default: LIVE)

  @IsOptional()
  @IsEnum(StreamQuality)
  streamQuality?: StreamQuality;       // Calidad (default: P720)

  @IsOptional()
  @IsDateString()
  scheduledStartAt?: string;           // Inicio programado

  @IsOptional()
  @IsBoolean()
  isAdult?: boolean;                   // Contenido adulto (default: false)

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(21)
  ageRestriction?: number;             // Restricción de edad (default: 0)

  @IsOptional()
  @IsBoolean()
  requiresPremium?: boolean;           // Requiere premium (default: false)

  @IsOptional()
  @IsBoolean()
  allowComments?: boolean;             // Permitir comentarios (default: true)

  @IsOptional()
  @IsBoolean()
  allowReactions?: boolean;            // Permitir reacciones (default: true)

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];                     // Tags

  @IsOptional()
  @IsString()
  @Matches(/^[a-z]{2}$/)
  language?: string;                   // Idioma ISO 639-1 (default: 'en')

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadata adicional
}
```

### ScheduleStreamDto

```typescript
class ScheduleStreamDto extends CreateStreamDto {
  @IsDateString()
  scheduledStartAt: string;            // Inicio programado (requerido)

  @IsOptional()
  @IsBoolean()
  notifySubscribers?: boolean;         // Notificar suscriptores (default: true)

  @IsOptional()
  @IsInt()
  @Min(5)
  @Max(1440)
  notifyMinutesBefore?: number;        // Minutos antes para notificar (default: 15)
}
```

### UpdateStreamDto

```typescript
class UpdateStreamDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  title?: string;                      // Título

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string;                // Descripción

  @IsOptional()
  @IsUUID()
  categoryId?: string;                 // Categoría

  @IsOptional()
  @IsString()
  @MaxLength(500)
  thumbnailUrl?: string;               // Thumbnail

  @IsOptional()
  @IsEnum(StreamQuality)
  streamQuality?: StreamQuality;       // Calidad

  @IsOptional()
  @IsDateString()
  scheduledStartAt?: string;           // Inicio programado

  @IsOptional()
  @IsBoolean()
  isAdult?: boolean;                   // Contenido adulto

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(21)
  ageRestriction?: number;             // Restricción de edad

  @IsOptional()
  @IsBoolean()
  requiresPremium?: boolean;           // Premium requerido

  @IsOptional()
  @IsBoolean()
  allowComments?: boolean;             // Comentarios

  @IsOptional()
  @IsBoolean()
  allowReactions?: boolean;            // Reacciones

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];                     // Tags

  @IsOptional()
  @IsString()
  @Matches(/^[a-z]{2}$/)
  language?: string;                   // Idioma

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadata
}
```

### UpdateStreamStatusDto

```typescript
class UpdateStreamStatusDto {
  @IsEnum(StreamStatus)
  status: StreamStatus;                // Nuevo estado

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;                     // Razón del cambio
}
```

### StreamQueryDto

```typescript
class StreamQueryDto {
  @IsOptional()
  @IsUUID()
  channelId?: string;                  // Filtrar por canal

  @IsOptional()
  @IsUUID()
  userId?: string;                     // Filtrar por usuario

  @IsOptional()
  @IsUUID()
  categoryId?: string;                 // Filtrar por categoría

  @IsOptional()
  @IsEnum(StreamStatus)
  status?: StreamStatus;               // Filtrar por estado

  @IsOptional()
  @IsArray()
  @IsEnum(StreamStatus, { each: true })
  statuses?: StreamStatus[];           // Múltiples estados

  @IsOptional()
  @IsEnum(StreamType)
  streamType?: StreamType;             // Tipo de stream

  @IsOptional()
  @IsBoolean()
  isLive?: boolean;                    // Solo en vivo

  @IsOptional()
  @IsBoolean()
  isAdult?: boolean;                   // Contenido adulto

  @IsOptional()
  @IsBoolean()
  requiresPremium?: boolean;           // Premium requerido

  @IsOptional()
  @IsString()
  language?: string;                   // Idioma

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];                     // Tags

  @IsOptional()
  @IsString()
  search?: string;                     // Buscar en título/descripción

  @IsOptional()
  @IsInt()
  @Min(0)
  minViewers?: number;                 // Mínimo de espectadores

  @IsOptional()
  @IsInt()
  @Min(0)
  maxViewers?: number;                 // Máximo de espectadores

  @IsOptional()
  @IsDateString()
  startDateFrom?: string;              // Desde fecha

  @IsOptional()
  @IsDateString()
  startDateTo?: string;                // Hasta fecha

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
  sortBy?: StreamSortField;            // Ordenar por

  @IsOptional()
  sortOrder?: 'asc' | 'desc';          // Orden
}
```

---

## Endpoints REST

### Public Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/streams` | Obtener streams con filtros | No |
| `GET` | `/streams/live` | Obtener streams en vivo | No |
| `GET` | `/streams/scheduled` | Obtener streams programados | No |
| `GET` | `/streams/stats/platform` | Estadísticas de la plataforma | No |
| `GET` | `/streams/:id` | Obtener stream por ID | No |
| `GET` | `/streams/:id/stats` | Estadísticas del stream | No |
| `GET` | `/streams/channel/:channelId` | Streams de un canal | No |

### Authenticated Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/streams` | Crear stream | User |
| `POST` | `/streams/schedule` | Programar stream | User |
| `GET` | `/streams/user/me` | Mis streams | User |
| `PUT` | `/streams/:id` | Actualizar stream | Owner |
| `DELETE` | `/streams/:id` | Eliminar stream | Owner |

### Stream Key Management

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/streams/:id/key/generate` | Generar stream key | Owner |
| `GET` | `/streams/:id/key` | Obtener stream key | Owner |
| `DELETE` | `/streams/:id/key` | Revocar stream key | Owner |

### Stream Lifecycle

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/streams/:id/start` | Iniciar stream | Owner |
| `POST` | `/streams/:id/end` | Finalizar stream | Owner |
| `POST` | `/streams/:id/pause` | Pausar stream | Owner |
| `POST` | `/streams/:id/resume` | Reanudar stream | Owner |

### Interactions

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/streams/:id/like` | Dar like | User |
| `DELETE` | `/streams/:id/like` | Quitar like | User |
| `POST` | `/streams/:id/dislike` | Dar dislike | User |
| `DELETE` | `/streams/:id/dislike` | Quitar dislike | User |

### Admin Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `PATCH` | `/streams/:id/status` | Actualizar estado | Admin, Moderator |
| `DELETE` | `/streams/:id/permanent` | Eliminar permanentemente | Admin |
| `POST` | `/streams/:id/restore` | Restaurar stream eliminado | Admin |

### RTMP Callbacks

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/streams/rtmp/validate` | Validar stream key | Internal |
| `POST` | `/streams/rtmp/on-publish` | Callback de inicio RTMP | Internal |
| `POST` | `/streams/rtmp/on-unpublish` | Callback de fin RTMP | Internal |

---

## WebSocket Events

### Namespace

```
/stream
```

### Conexión

```typescript
const socket = io('http://localhost:3000/stream', {
  transports: ['websocket', 'polling']
});
```

### Client → Server Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `stream:join` | `{ streamId: string, userId?: string, quality?: StreamQuality }` | Unirse a un stream |
| `stream:leave` | `{ streamId: string }` | Salir de un stream |
| `stream:chat` | `{ streamId: string, message: string }` | Enviar mensaje de chat |
| `stream:quality` | `{ streamId: string, quality: StreamQuality }` | Cambiar calidad |
| `stream:heartbeat` | `{ streamId: string }` | Mantener conexión activa |
| `stream:info` | `{ streamId: string }` | Obtener información del stream |

### Server → Client Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `stream:started` | `{ streamId, startTime }` | Stream iniciado |
| `stream:ended` | `{ streamId, endTime, reason, duration }` | Stream finalizado |
| `stream:paused` | `{ streamId, timestamp }` | Stream pausado |
| `stream:resumed` | `{ streamId, timestamp }` | Stream reanudado |
| `stream:status` | `{ streamId, previousStatus, newStatus, timestamp }` | Cambio de estado |
| `stream:viewers` | `{ streamId, viewerCount, timestamp }` | Actualización de espectadores |
| `chat:message` | `{ id, userId, username, message, timestamp }` | Nuevo mensaje de chat |
| `chat:cleared` | `{ streamId, timestamp }` | Chat limpiado |
| `stream:kicked` | `{ streamId, reason }` | Expulsado del stream |

---

## Callbacks RTMP

### Validar Stream Key

El servidor RTMP llama a este endpoint para validar la clave antes de aceptar la transmisión.

```bash
curl -X POST http://localhost:3000/streams/rtmp/validate \
  -H "Content-Type: application/json" \
  -d '{
    "streamKey": "sk_live_abc123xyz"
  }'
```

**Respuesta:**
```json
{
  "valid": true,
  "streamId": "stream-uuid"
}
```

### On Publish (Inicio de transmisión)

```bash
curl -X POST http://localhost:3000/streams/rtmp/on-publish \
  -H "Content-Type: application/json" \
  -d '{
    "streamKey": "sk_live_abc123xyz",
    "app": "live",
    "name": "stream_name"
  }'
```

### On Unpublish (Fin de transmisión)

```bash
curl -X POST http://localhost:3000/streams/rtmp/on-unpublish \
  -H "Content-Type: application/json" \
  -d '{
    "streamKey": "sk_live_abc123xyz",
    "app": "live",
    "name": "stream_name"
  }'
```

---

## Ejemplos de Uso

### REST API

#### Crear Stream

```bash
curl -X POST http://localhost:3000/streams \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "channelId": "channel-uuid",
    "title": "Mi Primera Transmisión en Vivo",
    "description": "¡Únete a mi stream de gaming!",
    "categoryId": "category-uuid",
    "streamType": "live",
    "streamQuality": "p1080",
    "isAdult": false,
    "allowComments": true,
    "allowReactions": true,
    "tags": ["gaming", "fps", "live"],
    "language": "es",
    "metadata": {
      "game": "Fortnite",
      "platform": "PC"
    }
  }'
```

**Respuesta:**
```json
{
  "id": "stream-uuid",
  "channelId": "channel-uuid",
  "userId": "user-uuid",
  "title": "Mi Primera Transmisión en Vivo",
  "description": "¡Únete a mi stream de gaming!",
  "streamType": "live",
  "streamQuality": "p1080",
  "status": "idle",
  "currentViewers": 0,
  "peakViewers": 0,
  "totalViews": 0,
  "likesCount": 0,
  "tags": ["gaming", "fps", "live"],
  "language": "es",
  "createdAt": "2026-01-15T10:00:00Z",
  "channel": {
    "id": "channel-uuid",
    "name": "Mi Canal Gaming",
    "handle": "migaming",
    "avatarUrl": "https://cdn.example.com/avatar.jpg"
  },
  "category": {
    "id": "category-uuid",
    "name": "Gaming",
    "slug": "gaming"
  }
}
```

#### Programar Stream

```bash
curl -X POST http://localhost:3000/streams/schedule \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "channelId": "channel-uuid",
    "title": "Torneo de Fin de Semana",
    "description": "Gran torneo con premios",
    "scheduledStartAt": "2026-01-20T18:00:00Z",
    "notifySubscribers": true,
    "notifyMinutesBefore": 30,
    "tags": ["torneo", "premios"],
    "language": "es"
  }'
```

**Respuesta:**
```json
{
  "id": "stream-uuid",
  "title": "Torneo de Fin de Semana",
  "status": "idle",
  "scheduledStartAt": "2026-01-20T18:00:00Z",
  "createdAt": "2026-01-15T10:00:00Z"
}
```

#### Obtener Streams en Vivo

```bash
curl -X GET "http://localhost:3000/streams/live?categoryId=gaming-uuid&language=es&page=1&limit=20&sortBy=currentViewers&sortOrder=desc" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "data": [
    {
      "id": "stream-uuid-1",
      "title": "Jugando Fortnite en directo!",
      "status": "live",
      "currentViewers": 1520,
      "peakViewers": 2100,
      "actualStartAt": "2026-01-15T08:00:00Z",
      "channel": {
        "id": "channel-uuid",
        "name": "ProGamer",
        "handle": "progamer"
      },
      "category": {
        "id": "gaming-uuid",
        "name": "Gaming",
        "slug": "gaming"
      }
    }
  ],
  "meta": {
    "total": 45,
    "page": 1,
    "limit": 20,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

#### Generar Stream Key

```bash
curl -X POST http://localhost:3000/streams/{streamId}/key/generate \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "streamKey": "sk_live_abc123xyz789",
  "rtmpUrl": "rtmp://stream.example.com/live",
  "createdAt": "2026-01-15T10:00:00Z",
  "expiresAt": "2026-01-16T10:00:00Z"
}
```

#### Iniciar Stream

```bash
curl -X POST http://localhost:3000/streams/{streamId}/start \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Stream started successfully",
  "stream": {
    "id": "stream-uuid",
    "status": "live",
    "actualStartAt": "2026-01-15T10:30:00Z",
    "hlsUrl": "https://cdn.example.com/live/stream-uuid/master.m3u8",
    "dashUrl": "https://cdn.example.com/live/stream-uuid/manifest.mpd"
  }
}
```

#### Finalizar Stream

```bash
curl -X POST http://localhost:3000/streams/{streamId}/end \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "reason": "Fin de la transmisión programada"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Stream ended successfully",
  "stream": {
    "id": "stream-uuid",
    "status": "ended",
    "actualStartAt": "2026-01-15T10:30:00Z",
    "endedAt": "2026-01-15T14:30:00Z",
    "peakViewers": 2500,
    "totalViews": 15000,
    "uniqueViewers": 8500
  }
}
```

#### Obtener Estadísticas del Stream

```bash
curl -X GET http://localhost:3000/streams/{streamId}/stats \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "currentViewers": 1520,
  "peakViewers": 2100,
  "totalViews": 8500,
  "uniqueViewers": 4200,
  "likesCount": 850,
  "dislikesCount": 12,
  "commentsCount": 340,
  "averageWatchTime": 1800,
  "chatMessagesCount": 2500
}
```

#### Estadísticas de la Plataforma

```bash
curl -X GET http://localhost:3000/streams/stats/platform
```

**Respuesta:**
```json
{
  "liveStreamsCount": 125,
  "totalLiveViewers": 45000,
  "scheduledStreamsCount": 42
}
```

### WebSocket

#### Conexión y Unirse a un Stream

```typescript
import { io } from 'socket.io-client';

// Conectar al namespace de streams
const socket = io('http://localhost:3000/stream', {
  transports: ['websocket', 'polling']
});

// Evento de conexión
socket.on('connect', () => {
  console.log('Conectado al servidor de streams');
});

// Unirse a un stream
socket.emit('stream:join', {
  streamId: 'stream-uuid',
  userId: 'user-uuid',
  quality: 'p720'
}, (response) => {
  if (response.success) {
    console.log(`Unido al stream. Espectadores: ${response.viewerCount}`);
  }
});
```

#### Recibir Actualizaciones en Tiempo Real

```typescript
// Actualización de espectadores
socket.on('stream:viewers', (data) => {
  console.log(`Espectadores actuales: ${data.viewerCount}`);
  updateViewerCounter(data.viewerCount);
});

// Stream iniciado
socket.on('stream:started', (data) => {
  console.log(`Stream iniciado: ${data.streamId}`);
  showStreamPlayer();
});

// Stream finalizado
socket.on('stream:ended', (data) => {
  console.log(`Stream finalizado. Duración: ${data.duration}s`);
  showEndScreen(data);
});

// Stream pausado
socket.on('stream:paused', (data) => {
  console.log('Stream pausado');
  showPausedOverlay();
});

// Stream reanudado
socket.on('stream:resumed', (data) => {
  console.log('Stream reanudado');
  hidePausedOverlay();
});

// Cambio de estado
socket.on('stream:status', (data) => {
  console.log(`Estado: ${data.previousStatus} → ${data.newStatus}`);
  updateStreamStatus(data.newStatus);
});
```

#### Chat en Vivo

```typescript
// Enviar mensaje de chat
function sendChatMessage(message: string) {
  socket.emit('stream:chat', {
    streamId: 'stream-uuid',
    message: message
  }, (response) => {
    if (!response.success) {
      console.error('Error:', response.message);
    }
  });
}

// Recibir mensajes de chat
socket.on('chat:message', (data) => {
  displayChatMessage({
    id: data.id,
    username: data.username,
    message: data.message,
    timestamp: data.timestamp
  });
});

// Chat limpiado (por moderador)
socket.on('chat:cleared', (data) => {
  console.log('Chat limpiado por moderador');
  clearChatDisplay();
});
```

#### Cambiar Calidad de Video

```typescript
// Cambiar calidad
function changeQuality(quality: string) {
  socket.emit('stream:quality', {
    streamId: 'stream-uuid',
    quality: quality
  }, (response) => {
    if (response.success) {
      console.log(`Calidad cambiada a: ${response.quality}`);
      updateQualitySelector(response.quality);
    }
  });
}
```

#### Heartbeat (Mantener conexión)

```typescript
// Enviar heartbeat cada 30 segundos
setInterval(() => {
  socket.emit('stream:heartbeat', {
    streamId: 'stream-uuid'
  }, (response) => {
    console.log(`Heartbeat: ${response.timestamp}`);
  });
}, 30000);
```

#### Salir del Stream

```typescript
// Salir del stream
function leaveStream() {
  socket.emit('stream:leave', {
    streamId: 'stream-uuid'
  }, (response) => {
    if (response.success) {
      console.log('Salió del stream');
    }
  });
}

// Manejar expulsión
socket.on('stream:kicked', (data) => {
  console.log(`Expulsado: ${data.reason}`);
  showKickedMessage(data.reason);
  redirectToHome();
});
```

---

## Diagrama de Flujo

### Ciclo de Vida del Stream

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CICLO DE VIDA DEL STREAM                                │
└─────────────────────────────────────────────────────────────────────────────┘

                            ┌─────────────┐
                            │   CREATE    │
                            │   STREAM    │
                            └──────┬──────┘
                                   │
                                   ▼
                            ┌─────────────┐
                            │    IDLE     │◄──────────────────┐
                            │  (Prepared) │                   │
                            └──────┬──────┘                   │
                                   │                          │
                    ┌──────────────┴──────────────┐           │
                    │                             │           │
                    ▼                             ▼           │
          ┌─────────────────┐          ┌─────────────────┐    │
          │    GENERATE     │          │    SCHEDULE     │    │
          │   STREAM KEY    │          │    (Future)     │    │
          └────────┬────────┘          └────────┬────────┘    │
                   │                            │             │
                   ▼                            │             │
          ┌─────────────────┐                   │             │
          │  RTMP CONNECT   │◄──────────────────┘             │
          │  /on-publish    │                                 │
          └────────┬────────┘                                 │
                   │                                          │
                   ▼                                          │
          ┌─────────────────┐                                 │
          │    STARTING     │                                 │
          │  (Initializing) │                                 │
          └────────┬────────┘                                 │
                   │                                          │
                   ▼                                          │
          ┌─────────────────┐                                 │
          │      LIVE       │◄────────────┐                   │
          │  (Broadcasting) │             │                   │
          └────────┬────────┘             │                   │
                   │                      │                   │
          ┌────────┼────────┐             │                   │
          │        │        │             │                   │
          ▼        ▼        ▼             │                   │
    ┌──────────┐ ┌────┐ ┌──────────┐      │                   │
    │  PAUSE   │ │END │ │  ERROR   │      │                   │
    └────┬─────┘ └─┬──┘ └────┬─────┘      │                   │
         │        │          │            │                   │
         │        │          │            │                   │
         ▼        │          ▼            │                   │
    ┌──────────┐  │   ┌──────────┐        │                   │
    │  PAUSED  │──┼──►│  ENDING  │        │                   │
    │          │  │   └────┬─────┘        │                   │
    └────┬─────┘  │        │              │                   │
         │        │        ▼              │                   │
         │        │   ┌──────────┐        │                   │
         │        └──►│  ENDED   │        │                   │
         │            │          │        │                   │
         │            └────┬─────┘        │                   │
         │                 │              │                   │
         └─────────────────┼──────────────┘                   │
                 RESUME    │                                  │
                           ▼                                  │
                    ┌─────────────┐                           │
                    │   ARCHIVE   │───────────────────────────┘
                    │   (VOD)     │        (Optional restart)
                    └─────────────┘
```

### Flujo de WebSocket

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FLUJO WEBSOCKET STREAM                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐                                          ┌─────────────────┐
│   Viewer    │                                          │  StreamGateway  │
└──────┬──────┘                                          └────────┬────────┘
       │                                                          │
       │  1. Connect to /stream namespace                         │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  2. stream:join { streamId, userId, quality }            │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ - Validate stream   │
       │                                               │ - Join room         │
       │                                               │ - Track viewer      │
       │                                               │ - Record view       │
       │                                               │ - Update count      │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  3. Response { success, viewerCount }                    │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  4. stream:viewers { viewerCount } (broadcast)           │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │                                                          │
       │  ═══════════ Durante el Stream ═══════════               │
       │                                                          │
       │  5. stream:chat { message }                              │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  6. chat:message { id, username, message } (broadcast)   │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  7. stream:heartbeat                                     │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  8. Response { timestamp }                               │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  9. stream:quality { quality: 'p1080' }                  │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                                          │
       │  ═══════════ Eventos del Streamer ═══════════            │
       │                                                          │
       │  10. stream:paused (broadcast)                           │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  11. stream:resumed (broadcast)                          │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  12. stream:ended { reason, duration } (broadcast)       │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
```

### Integración RTMP

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       INTEGRACIÓN SERVIDOR RTMP                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Streamer   │     │ RTMP Server │     │   Backend   │     │     CDN     │
│   (OBS)     │     │  (nginx)    │     │  (NestJS)   │     │             │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │                   │
       │  1. RTMP Connect  │                   │                   │
       │  rtmp://server/   │                   │                   │
       │  live/streamKey   │                   │                   │
       ├──────────────────►│                   │                   │
       │                   │                   │                   │
       │                   │  2. POST /rtmp/   │                   │
       │                   │     validate      │                   │
       │                   ├──────────────────►│                   │
       │                   │                   │                   │
       │                   │  3. { valid: true │                   │
       │                   │     streamId }    │                   │
       │                   │◄──────────────────┤                   │
       │                   │                   │                   │
       │                   │  4. POST /rtmp/   │                   │
       │                   │     on-publish    │                   │
       │                   ├──────────────────►│                   │
       │                   │                   │                   │
       │                   │                   │  Stream Status    │
       │                   │                   │  → LIVE           │
       │                   │                   │  WebSocket Event  │
       │                   │                   │                   │
       │  5. Stream Data   │                   │                   │
       │  (RTMP packets)   │                   │                   │
       ├──────────────────►│                   │                   │
       │                   │                   │                   │
       │                   │  6. Transcode &   │                   │
       │                   │     Package       │                   │
       │                   │     (HLS/DASH)    │                   │
       │                   │                   │                   │
       │                   │  7. Push to CDN   │                   │
       │                   ├───────────────────┼──────────────────►│
       │                   │                   │                   │
       │                   │                   │                   │
       │  8. Disconnect    │                   │                   │
       ├──────────────────►│                   │                   │
       │                   │                   │                   │
       │                   │  9. POST /rtmp/   │                   │
       │                   │     on-unpublish  │                   │
       │                   ├──────────────────►│                   │
       │                   │                   │                   │
       │                   │                   │  Stream Status    │
       │                   │                   │  → ENDED          │
       │                   │                   │  WebSocket Event  │
       │                   │                   │                   │
```

---

## Configuración

### Stream Configuration

```typescript
const STREAM_CONFIG = {
  // Límites
  maxStreamDuration: 43200,            // 12 horas máximo
  maxBitrate: 8000,                    // 8 Mbps
  maxResolution: '3840x2160',          // 4K
  
  // Stream Key
  streamKeyLength: 32,
  streamKeyPrefix: 'sk_live_',
  streamKeyExpiry: 86400,              // 24 horas
  
  // RTMP
  rtmpServerUrl: 'rtmp://ingest.example.com/live',
  
  // Transcoding
  transcoding: {
    enabled: true,
    qualities: ['p1080', 'p720', 'p480', 'p360'],
    preset: 'fast',
    codec: 'h264',
  },
  
  // Recording
  recording: {
    enabled: true,
    format: 'mp4',
    storagePath: '/recordings',
  },
  
  // CDN
  cdnBaseUrl: 'https://cdn.example.com/live',
  
  // WebSocket
  heartbeatInterval: 30000,            // 30 segundos
  heartbeatTimeout: 90000,             // 90 segundos sin heartbeat = desconectar
};
```

---

## Notas Técnicas

### Requisitos de Software de Streaming

El streamer puede usar cualquier software compatible con RTMP:
- **OBS Studio**: Más popular, gratuito y open source
- **Streamlabs**: Basado en OBS con funciones adicionales
- **XSplit**: Opción comercial
- **FFmpeg**: Para automatización

### Configuración OBS Example

```
Server: rtmp://ingest.example.com/live
Stream Key: sk_live_abc123xyz789
```

### Calidades de Transcoding

| Calidad | Resolución | Bitrate | FPS |
|---------|------------|---------|-----|
| 4K | 3840x2160 | 8000 kbps | 60 |
| 2K | 2560x1440 | 6000 kbps | 60 |
| 1080p | 1920x1080 | 4000 kbps | 60 |
| 720p | 1280x720 | 2500 kbps | 30 |
| 480p | 854x480 | 1000 kbps | 30 |
| 360p | 640x360 | 500 kbps | 30 |

### Integración con Otros Módulos

- **Channel Module**: Canal que hospeda el stream
- **Category Module**: Categorización de streams
- **User Module**: Propietario del stream
- **Notification Module**: Notificaciones a suscriptores
- **Analytics Module**: Métricas de audiencia
- **Moderation Module**: Moderación de chat y contenido
- **Chat Module**: Sistema de chat en vivo
