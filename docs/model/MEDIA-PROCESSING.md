# Documentacion de Media Processing - Frontend Integration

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

#### TranscodingJobEntity
```typescript
interface TranscodingJobEntity {
  id: string;
  videoId: string;
  inputUrl: string;
  inputFormat?: string;
  inputSize?: bigint;
  outputFormat: string;
  outputQuality: string;
  outputUrl?: string;
  outputSize?: bigint;
  settings: ITranscodingSettings;
  status: TranscodingStatus;
  progressPercentage: number;
  errorMessage?: string;
  retryCount: number;
  maxRetries: number;
  startedAt?: Date;
  completedAt?: Date;
  processingTimeSeconds?: number;
  workerId?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### VideoFileEntity
```typescript
interface VideoFileEntity {
  id: string;
  videoId: string;
  quality: VideoQuality;
  resolution?: string;
  bitrate?: number;
  codec?: string;
  container?: string;
  url: string;
  fileSize?: bigint;
  status: VideoQualityStatus;
  isReady: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

#### ThumbnailEntity
```typescript
interface ThumbnailEntity {
  id: string;
  videoId: string;
  url: string;
  type: ThumbnailType;
  width?: number;
  height?: number;
  fileSize?: number;
  isDefault: boolean;
  isActive: boolean;
  timestampSeconds?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

#### ProcessingJobEntity
```typescript
interface ProcessingJobEntity {
  id: string;
  type: ProcessingJobType;
  videoId: string;
  status: TranscodingStatus;
  priority: JobPriority;
  progress: number;
  input: IJobInput;
  output?: IJobOutput;
  config: Record<string, any>;
  error?: IJobError;
  attempts: number;
  maxAttempts: number;
  workerId?: string;
  scheduledAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

#### PipelineEntity
```typescript
interface PipelineEntity {
  id: string;
  name: string;
  description?: string;
  steps: IPipelineStep[];
  isActive: boolean;
  isDefault: boolean;
  config?: IPipelineConfig;
  createdAt: Date;
  updatedAt: Date;
}
```

#### MediaInfoEntity
```typescript
interface MediaInfoEntity {
  format: IMediaFormat;
  videoStreams: IVideoStream[];
  audioStreams: IAudioStream[];
  subtitleStreams: ISubtitleStream[];
  metadata?: Record<string, any>;
}
```

#### WorkerInfoEntity
```typescript
interface WorkerInfoEntity {
  id: string;
  hostname: string;
  pid: number;
  isActive: boolean;
  currentJob?: string;
  jobsProcessed: number;
  lastActivity: Date;
  startedAt: Date;
}
```

#### QueueInfoEntity
```typescript
interface QueueInfoEntity {
  name: string;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  paused: boolean;
}
```

---

### Enums

```typescript
enum TranscodingStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

enum VideoQualityStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed'
}

enum VideoQuality {
  AUTO = 'auto',
  FOURK = '4k',
  TWOK = '2k',
  P1080 = '1080p',
  P720 = '720p',
  P480 = '480p',
  P360 = '360p',
  P240 = '240p'
}

enum ThumbnailType {
  AUTO = 'auto',
  MANUAL = 'manual',
  CUSTOM = 'custom',
  CHAPTER = 'chapter'
}

enum ProcessingJobType {
  TRANSCODE = 'transcode',
  THUMBNAIL = 'thumbnail',
  PREVIEW = 'preview',
  ANALYSIS = 'analysis',
  SUBTITLE = 'subtitle'
}

enum JobPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent'
}

enum VideoCodec {
  H264 = 'h264',
  H265 = 'h265',
  VP9 = 'vp9',
  AV1 = 'av1'
}

enum AudioCodec {
  AAC = 'aac',
  MP3 = 'mp3',
  OPUS = 'opus',
  FLAC = 'flac',
  AC3 = 'ac3',
  EAC3 = 'eac3'
}

enum VideoContainer {
  MP4 = 'mp4',
  WEBM = 'webm',
  MKV = 'mkv',
  HLS = 'hls',
  DASH = 'dash'
}

enum EncodingPreset {
  ULTRAFAST = 'ultrafast',
  SUPERFAST = 'superfast',
  VERYFAST = 'veryfast',
  FASTER = 'faster',
  FAST = 'fast',
  MEDIUM = 'medium',
  SLOW = 'slow',
  SLOWER = 'slower',
  VERYSLOW = 'veryslow'
}
```

---

### Interfaces Auxiliares

```typescript
interface ITranscodingSettings {
  videoCodec?: VideoCodec;
  videoBitrate?: number;
  maxBitrate?: number;
  bufferSize?: number;
  crf?: number;
  preset?: EncodingPreset;
  width?: number;
  height?: number;
  frameRate?: number;
  audioCodec?: AudioCodec;
  audioBitrate?: number;
  container?: VideoContainer;
  fastStart?: boolean;
}

interface IJobInput {
  url: string;
  format?: string;
  size?: bigint;
}

interface IJobOutput {
  url: string;
  format?: string;
  size?: bigint;
  metadata?: Record<string, any>;
}

interface IJobError {
  code: string;
  message: string;
  timestamp: Date;
  retryable: boolean;
}

interface IPipelineStep {
  id: string;
  name: string;
  type: ProcessingJobType;
  order: number;
  config: Record<string, any>;
  dependsOn?: string[];
  isRequired: boolean;
}

interface IProcessingProgress {
  jobId: string;
  videoId: string;
  quality: VideoQuality;
  status: TranscodingStatus;
  progress: number;
  currentStep?: string;
  eta?: number;
  speed?: number;
  fps?: number;
  bytesProcessed?: bigint;
  totalBytes?: bigint;
  updatedAt: Date;
}

interface IVideoStream {
  index: number;
  codec: string;
  width: number;
  height: number;
  frameRate: number;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
}

interface IAudioStream {
  index: number;
  codec: string;
  sampleRate: number;
  channels: number;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
}

interface ISubtitleStream {
  index: number;
  codec: string;
  isDefault: boolean;
  language?: string;
}

interface IMediaFormat {
  filename: string;
  formatName: string;
  duration: number;
  size: bigint;
  bitrate: number;
}
```

---

## Mapa de Rutas

### Rutas de Jobs de Procesamiento

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/media-processing/jobs` | Obtener todos los jobs de procesamiento |
| GET | `/media-processing/jobs/:id` | Obtener job por ID |
| POST | `/media-processing/jobs` | Crear nuevo job de procesamiento |
| PATCH | `/media-processing/jobs/:id/cancel` | Cancelar job |
| PATCH | `/media-processing/jobs/:id/retry` | Reintentar job fallido |
| DELETE | `/media-processing/jobs/:id` | Eliminar job |

### Rutas de Transcoding

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/media-processing/transcode` | Iniciar transcodificacion |
| GET | `/media-processing/transcode/:videoId/status` | Estado de transcodificacion |
| GET | `/media-processing/transcode/:videoId/progress` | Progreso en tiempo real |

### Rutas de Pipelines

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/media-processing/pipelines` | Listar pipelines |
| GET | `/media-processing/pipelines/:id` | Obtener pipeline por ID |
| POST | `/media-processing/pipelines` | Crear pipeline |
| PUT | `/media-processing/pipelines/:id` | Actualizar pipeline |
| DELETE | `/media-processing/pipelines/:id` | Eliminar pipeline |

### Rutas de Workers

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/media-processing/workers` | Listar workers activos |
| GET | `/media-processing/workers/:id` | Obtener worker por ID |

### Rutas de Colas

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/media-processing/queues` | Estado de las colas |
| POST | `/media-processing/queues/:name/pause` | Pausar cola |
| POST | `/media-processing/queues/:name/resume` | Reanudar cola |

### Rutas de Media Info

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/media-processing/analyze/:videoId` | Analizar archivo de video |
| POST | `/media-processing/validate` | Validar archivo de media |

---

## Ejemplos de Uso

### Iniciar Transcodificacion

**Endpoint:** `POST /media-processing/transcode`

**Request Body:**
```json
{
  "videoId": "550e8400-e29b-41d4-a716-446655440000",
  "inputUrl": "https://storage.example.com/uploads/video.mp4",
  "qualities": ["1080p", "720p", "480p"],
  "settings": {
    "videoCodec": "h264",
    "preset": "medium",
    "crf": 23,
    "audioCodec": "aac",
    "audioBitrate": 128
  },
  "priority": "normal"
}
```

**Response (201 Created):**
```json
{
  "batchId": "batch-uuid",
  "videoId": "video-uuid",
  "jobs": [
    {
      "id": "job-uuid-1",
      "quality": "1080p",
      "status": "queued"
    },
    {
      "id": "job-uuid-2",
      "quality": "720p",
      "status": "queued"
    }
  ],
  "message": "Transcoding jobs created"
}
```

### Obtener Progreso

**Endpoint:** `GET /media-processing/transcode/:videoId/progress`

**Response (200 OK):**
```json
{
  "videoId": "video-uuid",
  "overallProgress": 45,
  "jobs": [
    {
      "id": "job-uuid-1",
      "quality": "1080p",
      "status": "processing",
      "progress": 67,
      "eta": 120,
      "fps": 45.5
    },
    {
      "id": "job-uuid-2",
      "quality": "720p",
      "status": "queued",
      "progress": 0
    }
  ]
}
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Job creado exitosamente |
| 400 | Bad Request - Datos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Job no encontrado |
| 409 | Conflict - Job ya en progreso |
| 422 | Unprocessable Entity - Archivo no soportado |
| 500 | Internal Server Error - Error del servidor |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Transcoding: `/docs/models/TRANSCODING.md`
