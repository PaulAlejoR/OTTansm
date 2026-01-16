# Documentacion de Transcoding - Frontend Integration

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
  outputQuality: VideoQuality;
  outputUrl?: string;
  outputSize?: bigint;
  settings: ITranscodingSettings;
  status: TranscodingStatus;
  progress: number;                  // 0-100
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

#### BatchTranscodingEntity
```typescript
interface BatchTranscodingEntity {
  id: string;
  videoId: string;
  inputUrl: string;
  qualities: VideoQuality[];
  settings?: ITranscodingSettings;
  status: TranscodingStatus;
  jobs: TranscodingJobEntity[];
  createdAt: Date;
  completedAt?: Date;
  completedCount: number;
  failedCount: number;
  processingCount: number;
  queuedCount: number;
  overallProgress: number;
}
```

#### TranscodingWorkerEntity
```typescript
interface TranscodingWorkerEntity {
  id: string;
  hostname: string;
  status: 'idle' | 'busy' | 'offline';
  currentJob?: string;
  capabilities: IWorkerCapabilities;
  metrics: IWorkerMetrics;
  lastHeartbeat: Date;
  registeredAt: Date;
}

interface IWorkerCapabilities {
  maxConcurrentJobs: number;
  supportedCodecs: VideoCodec[];
  hardwareAcceleration: HardwareAcceleration[];
  maxResolution: VideoQuality;
}

interface IWorkerMetrics {
  cpuUsage: number;
  memoryUsage: number;
  networkBandwidth: number;
  diskIo: number;
  jobsCompleted: number;
  jobsFailed: number;
  averageProcessingTime: number;
}
```

#### MediaInfoEntity
```typescript
interface MediaInfoEntity {
  format: {
    filename: string;
    formatName: string;
    formatLongName: string;
    duration: number;
    size: bigint;
    bitrate: number;
    probeScore?: number;
    tags?: Record<string, string>;
  };
  videoStreams: VideoStreamInfo[];
  audioStreams: AudioStreamInfo[];
  subtitleStreams: SubtitleStreamInfo[];
}

interface VideoStreamInfo {
  index: number;
  codec: string;
  codecLongName: string;
  profile?: string;
  level?: number;
  width: number;
  height: number;
  displayAspectRatio?: string;
  pixelFormat?: string;
  frameRate: number;
  bitrate?: number;
  isHdr?: boolean;
  isInterlaced?: boolean;
  rotation?: number;
  isDefault: boolean;
  language?: string;
}

interface AudioStreamInfo {
  index: number;
  codec: string;
  codecLongName: string;
  sampleRate: number;
  channels: number;
  channelLayout?: string;
  bitrate?: number;
  isDefault: boolean;
  language?: string;
  title?: string;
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

enum VideoQuality {
  FOURK = '4k',           // 3840x2160
  TWOK = '2k',            // 2560x1440
  P1080 = '1080p',        // 1920x1080
  P720 = '720p',          // 1280x720
  P480 = '480p',          // 854x480
  P360 = '360p',          // 640x360
  P240 = '240p',          // 426x240
  AUTO = 'auto'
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

enum HardwareAcceleration {
  NONE = 'none',
  NVENC = 'nvenc',
  VAAPI = 'vaapi',
  QSV = 'qsv',
  VIDEOTOOLBOX = 'videotoolbox'
}
```

---

### Interfaces de Configuracion

```typescript
interface ITranscodingSettings {
  // Video
  videoCodec?: VideoCodec;
  videoBitrate?: number;             // kbps
  maxBitrate?: number;               // kbps
  bufferSize?: number;               // kbps
  crf?: number;                      // 0-51 (menor = mejor)
  preset?: EncodingPreset;
  profile?: string;                  // baseline, main, high
  level?: string;                    // 3.0, 4.0, 4.1, etc.
  width?: number;
  height?: number;
  frameRate?: number;
  keyframeInterval?: number;
  pixelFormat?: string;
  maintainAspectRatio?: boolean;

  // Audio
  audioCodec?: AudioCodec;
  audioBitrate?: number;             // kbps
  audioSampleRate?: number;          // Hz
  audioChannels?: number;
  normalizeAudio?: boolean;

  // Container
  container?: VideoContainer;
  fastStart?: boolean;               // moov atom al inicio

  // Hardware
  hardwareAcceleration?: HardwareAcceleration;
}

interface ITranscodingProgress {
  jobId: string;
  videoId: string;
  quality: VideoQuality;
  status: TranscodingStatus;
  progress: number;
  currentFrame?: number;
  totalFrames?: number;
  fps?: number;
  speed?: number;
  eta?: number;                      // segundos restantes
  bitrate?: number;
  size?: bigint;
  updatedAt: Date;
}

interface ITranscodingResult {
  jobId: string;
  videoId: string;
  quality: VideoQuality;
  success: boolean;
  outputUrl?: string;
  outputSize?: bigint;
  processingTime: number;
  compressionRatio?: number;
  error?: ITranscodingError;
}

interface ITranscodingError {
  code: string;
  message: string;
  timestamp: Date;
  retryable: boolean;
  details?: Record<string, any>;
}
```

---

### DTOs

#### StartTranscodingDto
```typescript
interface StartTranscodingDto {
  videoId: string;
  inputUrl: string;
  qualities: VideoQuality[];
  settings?: ITranscodingSettings;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  generateHls?: boolean;
  generateDash?: boolean;
}
```

#### CreateTranscodingJobDto
```typescript
interface CreateTranscodingJobDto {
  videoId: string;
  inputUrl: string;
  outputQuality: VideoQuality;
  settings?: ITranscodingSettings;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
}
```

#### TranscodingQueryDto
```typescript
interface TranscodingQueryDto {
  page?: number;
  limit?: number;
  videoId?: string;
  status?: TranscodingStatus;
  quality?: VideoQuality;
  workerId?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'createdAt' | 'status' | 'progress';
  sortOrder?: 'asc' | 'desc';
}
```

---

## Quality Presets

| Calidad | Resolucion | Video Bitrate | Audio Bitrate | CRF |
|---------|------------|---------------|---------------|-----|
| 4K | 3840x2160 | 20000 kbps | 192 kbps | 18 |
| 2K | 2560x1440 | 12000 kbps | 192 kbps | 20 |
| 1080p | 1920x1080 | 6000 kbps | 128 kbps | 22 |
| 720p | 1280x720 | 3000 kbps | 128 kbps | 23 |
| 480p | 854x480 | 1500 kbps | 96 kbps | 25 |
| 360p | 640x360 | 800 kbps | 96 kbps | 27 |
| 240p | 426x240 | 400 kbps | 64 kbps | 28 |

---

## Mapa de Rutas

### Rutas de Jobs

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/transcoding/start` | Iniciar transcodificacion |
| POST | `/transcoding/jobs` | Crear job individual |
| GET | `/transcoding/jobs` | Listar jobs |
| GET | `/transcoding/jobs/:id` | Obtener job |
| GET | `/transcoding/jobs/:id/progress` | Progreso en tiempo real |
| PATCH | `/transcoding/jobs/:id/cancel` | Cancelar job |
| PATCH | `/transcoding/jobs/:id/retry` | Reintentar job |
| DELETE | `/transcoding/jobs/:id` | Eliminar job |

### Rutas por Video

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/transcoding/video/:videoId` | Jobs de un video |
| GET | `/transcoding/video/:videoId/status` | Estado de transcodificacion |
| POST | `/transcoding/video/:videoId/cancel-all` | Cancelar todos los jobs |

### Rutas de Analisis

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| POST | `/transcoding/analyze` | Analizar archivo media |
| GET | `/transcoding/analyze/:videoId` | Info de media |

### Rutas de Workers

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/transcoding/workers` | Listar workers | admin |
| GET | `/transcoding/workers/:id` | Obtener worker | admin |
| POST | `/transcoding/workers/:id/drain` | Drenar worker | admin |

### Rutas de Colas

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/transcoding/queue/stats` | Estadisticas de cola | admin |
| POST | `/transcoding/queue/pause` | Pausar cola | admin |
| POST | `/transcoding/queue/resume` | Reanudar cola | admin |
| POST | `/transcoding/queue/clear` | Limpiar cola | admin |

---

## Endpoints Detallados

### 1. Iniciar Transcodificacion

**Endpoint:** `POST /transcoding/start`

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
  "videoId": "video-uuid",
  "inputUrl": "https://storage.example.com/uploads/original.mp4",
  "qualities": ["1080p", "720p", "480p", "360p"],
  "settings": {
    "videoCodec": "h264",
    "preset": "medium",
    "crf": 23,
    "audioCodec": "aac",
    "audioBitrate": 128
  },
  "priority": "normal",
  "generateHls": true,
  "generateDash": false
}
```

**Response (201 Created):**
```json
{
  "batchId": "batch-uuid",
  "videoId": "video-uuid",
  "status": "queued",
  "jobs": [
    {
      "id": "job-uuid-1",
      "quality": "1080p",
      "status": "queued",
      "priority": "normal"
    },
    {
      "id": "job-uuid-2",
      "quality": "720p",
      "status": "queued",
      "priority": "normal"
    },
    {
      "id": "job-uuid-3",
      "quality": "480p",
      "status": "queued",
      "priority": "normal"
    },
    {
      "id": "job-uuid-4",
      "quality": "360p",
      "status": "queued",
      "priority": "normal"
    }
  ],
  "hlsEnabled": true,
  "dashEnabled": false,
  "message": "Transcoding started"
}
```

---

### 2. Obtener Progreso en Tiempo Real

**Endpoint:** `GET /transcoding/jobs/:id/progress`

**Response (200 OK):**
```json
{
  "jobId": "job-uuid",
  "videoId": "video-uuid",
  "quality": "1080p",
  "status": "processing",
  "progress": 45.5,
  "currentFrame": 6825,
  "totalFrames": 15000,
  "fps": 32.5,
  "speed": 1.3,
  "eta": 280,
  "bitrate": 5800,
  "size": 125000000,
  "updatedAt": "2026-01-16T10:15:30.000Z"
}
```

---

### 3. Estado de Video

**Endpoint:** `GET /transcoding/video/:videoId/status`

**Response (200 OK):**
```json
{
  "videoId": "video-uuid",
  "status": "processing",
  "overallProgress": 62,
  "qualities": {
    "1080p": {
      "status": "completed",
      "progress": 100,
      "outputUrl": "https://cdn.example.com/video-uuid/1080p.mp4",
      "fileSize": 450000000
    },
    "720p": {
      "status": "processing",
      "progress": 78,
      "workerId": "worker-1"
    },
    "480p": {
      "status": "processing",
      "progress": 45,
      "workerId": "worker-2"
    },
    "360p": {
      "status": "queued",
      "progress": 0
    }
  },
  "hls": {
    "status": "pending",
    "manifestUrl": null
  },
  "estimatedCompletion": "2026-01-16T10:25:00.000Z"
}
```

---

### 4. Analizar Media

**Endpoint:** `POST /transcoding/analyze`

**Request Body:**
```json
{
  "url": "https://storage.example.com/uploads/video.mp4"
}
```

**Response (200 OK):**
```json
{
  "format": {
    "filename": "video.mp4",
    "formatName": "mov,mp4,m4a,3gp,3g2,mj2",
    "formatLongName": "QuickTime / MOV",
    "duration": 600.5,
    "size": 850000000,
    "bitrate": 11320000
  },
  "videoStreams": [
    {
      "index": 0,
      "codec": "h264",
      "codecLongName": "H.264 / AVC",
      "profile": "High",
      "level": 41,
      "width": 1920,
      "height": 1080,
      "displayAspectRatio": "16:9",
      "pixelFormat": "yuv420p",
      "frameRate": 30,
      "bitrate": 10000000,
      "isHdr": false,
      "isInterlaced": false,
      "rotation": 0,
      "isDefault": true
    }
  ],
  "audioStreams": [
    {
      "index": 1,
      "codec": "aac",
      "codecLongName": "AAC",
      "sampleRate": 48000,
      "channels": 2,
      "channelLayout": "stereo",
      "bitrate": 320000,
      "isDefault": true,
      "language": "eng"
    }
  ],
  "subtitleStreams": [],
  "recommendedQualities": ["1080p", "720p", "480p", "360p"],
  "estimatedOutputSizes": {
    "1080p": 450000000,
    "720p": 225000000,
    "480p": 112000000,
    "360p": 56000000
  }
}
```

---

## Ejemplos de Integracion

### Servicio de Transcoding en React

```typescript
import axios from 'axios';

const transcodingApi = axios.create({
  baseURL: 'http://localhost:4000/api/transcoding'
});

transcodingApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class TranscodingService {
  async startTranscoding(data: StartTranscodingDto) {
    return (await transcodingApi.post('/start', data)).data;
  }

  async getJobProgress(jobId: string) {
    return (await transcodingApi.get(`/jobs/${jobId}/progress`)).data;
  }

  async getVideoStatus(videoId: string) {
    return (await transcodingApi.get(`/video/${videoId}/status`)).data;
  }

  async cancelJob(jobId: string) {
    return (await transcodingApi.patch(`/jobs/${jobId}/cancel`)).data;
  }

  async retryJob(jobId: string) {
    return (await transcodingApi.patch(`/jobs/${jobId}/retry`)).data;
  }

  async analyzeMedia(url: string) {
    return (await transcodingApi.post('/analyze', { url })).data;
  }

  async getAllJobs(params = {}) {
    return (await transcodingApi.get('/jobs', { params })).data;
  }

  // Polling para progreso
  pollProgress(jobId: string, onProgress: (data: any) => void, interval = 2000) {
    const poll = async () => {
      try {
        const progress = await this.getJobProgress(jobId);
        onProgress(progress);
        if (progress.status === 'processing' || progress.status === 'queued') {
          setTimeout(poll, interval);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    };
    poll();
  }
}

export default new TranscodingService();
```

### Hook de Progreso de Transcoding

```typescript
import { useState, useEffect, useCallback } from 'react';
import TranscodingService from './TranscodingService';

const useTranscodingProgress = (videoId: string) => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStatus = useCallback(async () => {
    try {
      const data = await TranscodingService.getVideoStatus(videoId);
      setStatus(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [videoId]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const startPolling = async () => {
      const data = await fetchStatus();
      if (data.status === 'processing') {
        intervalId = setInterval(fetchStatus, 3000);
      }
    };

    startPolling();

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [fetchStatus]);

  return { status, loading, error, refresh: fetchStatus };
};

export default useTranscodingProgress;
```

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Job creado |
| 202 | Accepted - Transcodificacion iniciada |
| 400 | Bad Request - Configuracion invalida |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Job no encontrado |
| 409 | Conflict - Job ya en proceso |
| 413 | Payload Too Large - Video muy grande |
| 415 | Unsupported Media Type - Formato no soportado |
| 500 | Internal Server Error |
| 503 | Service Unavailable - Workers no disponibles |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
- Documentacion de Video: `/docs/models/VIDEO.md`
- Documentacion de Media Processing: `/docs/models/MEDIA-PROCESSING.md`
