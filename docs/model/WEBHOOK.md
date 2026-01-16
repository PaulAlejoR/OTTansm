# Documentacion de Webhooks - Frontend Integration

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

#### WebhookEntity
```typescript
interface WebhookEntity {
  id: string;
  userId?: string | null;            // UUID del propietario
  name: string;
  description?: string | null;
  url: string;                       // Endpoint URL
  events: string[];                  // Eventos suscritos
  secret?: string | null;            // Secret para firma (masked)
  authType?: WebhookAuthType | null;
  isActive: boolean;
  status: WebhookStatus;
  retryEnabled: boolean;
  maxRetries: number;
  timeoutSeconds: number;
  totalDeliveries: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  lastDeliveryAt?: Date | null;
  lastDeliveryStatus?: string | null;
  lastError?: string | null;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
```

#### WebhookWithUserEntity
```typescript
interface WebhookWithUserEntity extends WebhookEntity {
  user?: {
    id: string;
    username: string;
    email: string;
  } | null;
}
```

#### WebhookDeliveryEntity
```typescript
interface WebhookDeliveryEntity {
  id: string;
  webhookId: string;
  eventType: string;
  payload: Record<string, any>;
  statusCode: number;
  response?: string | null;
  requestHeaders: Record<string, string>;
  responseHeaders?: Record<string, string> | null;
  durationMs: number;
  success: boolean;
  error?: string | null;
  attempt: number;
  deliveredAt: Date;
}
```

#### WebhookStatisticsEntity
```typescript
interface WebhookStatisticsEntity {
  total: number;
  active: number;
  paused: number;
  failed: number;
  totalDeliveries: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  successRate: number;
  avgResponseTime: number;
  byEventType: Record<string, number>;
  byStatus: Record<string, number>;
}
```

#### WebhookTestResultEntity
```typescript
interface WebhookTestResultEntity {
  success: boolean;
  statusCode: number;
  response?: string;
  durationMs: number;
  error?: string;
  request: {
    url: string;
    method: string;
    headers: Record<string, string>;
    body: Record<string, any>;
  };
}
```

#### SendResultEntity
```typescript
interface SendResultEntity {
  totalWebhooks: number;
  queued: number;
  skipped: number;
  eventType: string;
}
```

---

### Enums

```typescript
enum WebhookStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  FAILED = 'failed',
  DISABLED = 'disabled'
}

enum WebhookAuthType {
  NONE = 'none',
  BASIC = 'basic',
  BEARER = 'bearer',
  API_KEY = 'api_key',
  HMAC_SHA256 = 'hmac_sha256',
  HMAC_SHA512 = 'hmac_sha512'
}
```

---

### Eventos Disponibles

```typescript
// Eventos de Video
const VIDEO_EVENTS = [
  'video.created',
  'video.updated',
  'video.deleted',
  'video.published',
  'video.unpublished',
  'video.processing.started',
  'video.processing.completed',
  'video.processing.failed'
];

// Eventos de Usuario
const USER_EVENTS = [
  'user.created',
  'user.updated',
  'user.deleted',
  'user.verified',
  'user.suspended',
  'user.login',
  'user.logout'
];

// Eventos de Canal
const CHANNEL_EVENTS = [
  'channel.created',
  'channel.updated',
  'channel.deleted',
  'channel.subscribed',
  'channel.unsubscribed'
];

// Eventos de Comentario
const COMMENT_EVENTS = [
  'comment.created',
  'comment.updated',
  'comment.deleted',
  'comment.flagged'
];

// Eventos de Pago
const PAYMENT_EVENTS = [
  'payment.completed',
  'payment.failed',
  'payment.refunded',
  'subscription.created',
  'subscription.renewed',
  'subscription.cancelled',
  'subscription.expired'
];

// Eventos de Stream
const STREAM_EVENTS = [
  'stream.started',
  'stream.ended',
  'stream.viewer.joined',
  'stream.viewer.left'
];
```

---

### DTOs

#### CreateWebhookDto
```typescript
interface CreateWebhookDto {
  name: string;                      // Nombre (max 100 chars)
  description?: string;              // Descripcion (max 500 chars)
  url: string;                       // URL del endpoint
  events: string[];                  // Eventos a suscribir
  secret?: string;                   // Secret para firma
  authType?: WebhookAuthType;        // Tipo de autenticacion
  authCredentials?: {
    username?: string;               // Para BASIC
    password?: string;               // Para BASIC
    token?: string;                  // Para BEARER
    apiKey?: string;                 // Para API_KEY
    headerName?: string;             // Header para API_KEY
  };
  retryEnabled?: boolean;            // Habilitar reintentos
  maxRetries?: number;               // Max reintentos (default: 3)
  timeoutSeconds?: number;           // Timeout (default: 30)
  metadata?: Record<string, any>;
}
```

#### UpdateWebhookDto
```typescript
interface UpdateWebhookDto {
  name?: string;
  description?: string;
  url?: string;
  events?: string[];
  secret?: string;
  authType?: WebhookAuthType;
  authCredentials?: Record<string, string>;
  retryEnabled?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
  isActive?: boolean;
  metadata?: Record<string, any>;
}
```

#### TestWebhookDto
```typescript
interface TestWebhookDto {
  eventType?: string;                // Evento de prueba
  payload?: Record<string, any>;     // Payload personalizado
}
```

#### WebhookQueryDto
```typescript
interface WebhookQueryDto {
  page?: number;
  limit?: number;
  status?: WebhookStatus;
  event?: string;
  isActive?: boolean;
  search?: string;
  sortBy?: 'createdAt' | 'name' | 'lastDeliveryAt';
  sortOrder?: 'asc' | 'desc';
}
```

#### DeliveryQueryDto
```typescript
interface DeliveryQueryDto {
  page?: number;
  limit?: number;
  webhookId?: string;
  eventType?: string;
  success?: boolean;
  fromDate?: string;
  toDate?: string;
}
```

---

## Mapa de Rutas

### Rutas de Webhooks

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/webhooks` | Listar mis webhooks |
| POST | `/webhooks` | Crear webhook |
| GET | `/webhooks/:id` | Obtener webhook |
| PUT | `/webhooks/:id` | Actualizar webhook |
| DELETE | `/webhooks/:id` | Eliminar webhook |
| PATCH | `/webhooks/:id/toggle` | Activar/desactivar |
| POST | `/webhooks/:id/test` | Probar webhook |
| POST | `/webhooks/:id/rotate-secret` | Rotar secret |

### Rutas de Entregas

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/webhooks/:id/deliveries` | Historial de entregas |
| GET | `/webhooks/deliveries/:deliveryId` | Detalle de entrega |
| POST | `/webhooks/deliveries/:deliveryId/retry` | Reintentar entrega |

### Rutas de Eventos

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/webhooks/events` | Listar eventos disponibles |
| GET | `/webhooks/events/:eventType/schema` | Schema de evento |

### Rutas Admin

| Metodo | Ruta | Descripcion | Roles |
|--------|------|-------------|-------|
| GET | `/webhooks/admin/all` | Todos los webhooks | admin |
| GET | `/webhooks/admin/statistics` | Estadisticas globales | admin |
| POST | `/webhooks/admin/send` | Disparar evento manual | admin |
| DELETE | `/webhooks/admin/cleanup` | Limpiar entregas antiguas | admin |

---

## Endpoints Detallados

### 1. Crear Webhook

**Endpoint:** `POST /webhooks`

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
  "name": "Video Processing Notifications",
  "description": "Notificaciones de procesamiento de videos",
  "url": "https://myapp.com/webhooks/video-processing",
  "events": [
    "video.processing.started",
    "video.processing.completed",
    "video.processing.failed"
  ],
  "secret": "my-super-secret-key",
  "authType": "hmac_sha256",
  "retryEnabled": true,
  "maxRetries": 5,
  "timeoutSeconds": 30
}
```

**Response (201 Created):**
```json
{
  "id": "webhook-uuid",
  "name": "Video Processing Notifications",
  "url": "https://myapp.com/webhooks/video-processing",
  "events": [
    "video.processing.started",
    "video.processing.completed",
    "video.processing.failed"
  ],
  "authType": "hmac_sha256",
  "isActive": true,
  "status": "active",
  "secret": "wh_sk_**********************",
  "createdAt": "2026-01-16T10:00:00.000Z"
}
```

---

### 2. Probar Webhook

**Endpoint:** `POST /webhooks/:id/test`

**Request Body:**
```json
{
  "eventType": "video.processing.completed",
  "payload": {
    "videoId": "test-video-123",
    "status": "completed",
    "qualities": ["1080p", "720p", "480p"]
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "response": "{\"received\": true}",
  "durationMs": 245,
  "request": {
    "url": "https://myapp.com/webhooks/video-processing",
    "method": "POST",
    "headers": {
      "Content-Type": "application/json",
      "X-Webhook-Event": "video.processing.completed",
      "X-Webhook-Signature": "sha256=abc123...",
      "X-Webhook-Timestamp": "1705402800"
    },
    "body": {
      "event": "video.processing.completed",
      "timestamp": "2026-01-16T10:00:00.000Z",
      "data": {
        "videoId": "test-video-123",
        "status": "completed",
        "qualities": ["1080p", "720p", "480p"]
      }
    }
  }
}
```

---

### 3. Listar Entregas

**Endpoint:** `GET /webhooks/:id/deliveries`

**Query Parameters:**
```typescript
{
  page?: number;
  limit?: number;
  success?: boolean;
  eventType?: string;
}
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "delivery-uuid-1",
      "webhookId": "webhook-uuid",
      "eventType": "video.processing.completed",
      "payload": {
        "event": "video.processing.completed",
        "data": { "videoId": "video-123" }
      },
      "statusCode": 200,
      "response": "{\"ok\": true}",
      "durationMs": 180,
      "success": true,
      "attempt": 1,
      "deliveredAt": "2026-01-16T10:30:00.000Z"
    },
    {
      "id": "delivery-uuid-2",
      "webhookId": "webhook-uuid",
      "eventType": "video.processing.failed",
      "payload": {
        "event": "video.processing.failed",
        "data": { "videoId": "video-456", "error": "Codec not supported" }
      },
      "statusCode": 500,
      "error": "Connection timeout",
      "durationMs": 30000,
      "success": false,
      "attempt": 3,
      "deliveredAt": "2026-01-16T09:15:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 125,
    "totalPages": 7
  }
}
```

---

### 4. Obtener Eventos Disponibles

**Endpoint:** `GET /webhooks/events`

**Response (200 OK):**
```json
{
  "events": [
    {
      "name": "video.created",
      "description": "Se dispara cuando se crea un nuevo video",
      "category": "video"
    },
    {
      "name": "video.processing.completed",
      "description": "Se dispara cuando termina el procesamiento de video",
      "category": "video"
    },
    {
      "name": "user.created",
      "description": "Se dispara cuando se registra un nuevo usuario",
      "category": "user"
    },
    {
      "name": "payment.completed",
      "description": "Se dispara cuando se completa un pago",
      "category": "payment"
    }
  ],
  "categories": ["video", "user", "channel", "comment", "payment", "stream"]
}
```

---

### 5. Obtener Schema de Evento

**Endpoint:** `GET /webhooks/events/video.processing.completed/schema`

**Response (200 OK):**
```json
{
  "event": "video.processing.completed",
  "description": "Disparado cuando el procesamiento de video se completa",
  "schema": {
    "type": "object",
    "properties": {
      "event": {
        "type": "string",
        "description": "Nombre del evento"
      },
      "timestamp": {
        "type": "string",
        "format": "date-time",
        "description": "Timestamp del evento"
      },
      "data": {
        "type": "object",
        "properties": {
          "videoId": { "type": "string", "format": "uuid" },
          "title": { "type": "string" },
          "status": { "type": "string", "enum": ["completed"] },
          "qualities": {
            "type": "array",
            "items": { "type": "string" }
          },
          "duration": { "type": "number" },
          "processingTime": { "type": "number" }
        }
      }
    }
  },
  "example": {
    "event": "video.processing.completed",
    "timestamp": "2026-01-16T10:00:00.000Z",
    "data": {
      "videoId": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Mi Video",
      "status": "completed",
      "qualities": ["1080p", "720p", "480p"],
      "duration": 600,
      "processingTime": 120
    }
  }
}
```

---

## Verificacion de Firma

### HMAC-SHA256

```typescript
import crypto from 'crypto';

function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string,
  timestamp: string
): boolean {
  const signedPayload = `${timestamp}.${payload}`;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(`sha256=${expectedSignature}`)
  );
}

// Uso en Express
app.post('/webhooks/handler', (req, res) => {
  const signature = req.headers['x-webhook-signature'];
  const timestamp = req.headers['x-webhook-timestamp'];
  const payload = JSON.stringify(req.body);

  if (!verifyWebhookSignature(payload, signature, SECRET, timestamp)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Procesar evento...
  res.json({ received: true });
});
```

---

## Ejemplos de Integracion

### Servicio de Webhooks en React

```typescript
import axios from 'axios';

const webhookApi = axios.create({
  baseURL: 'http://localhost:4000/api/webhooks'
});

webhookApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

class WebhookService {
  async getWebhooks(params = {}) {
    return (await webhookApi.get('/', { params })).data;
  }

  async createWebhook(data: CreateWebhookDto) {
    return (await webhookApi.post('/', data)).data;
  }

  async updateWebhook(id: string, data: UpdateWebhookDto) {
    return (await webhookApi.put(`/${id}`, data)).data;
  }

  async deleteWebhook(id: string) {
    return (await webhookApi.delete(`/${id}`)).data;
  }

  async toggleWebhook(id: string) {
    return (await webhookApi.patch(`/${id}/toggle`)).data;
  }

  async testWebhook(id: string, data?: TestWebhookDto) {
    return (await webhookApi.post(`/${id}/test`, data)).data;
  }

  async rotateSecret(id: string) {
    return (await webhookApi.post(`/${id}/rotate-secret`)).data;
  }

  async getDeliveries(webhookId: string, params = {}) {
    return (await webhookApi.get(`/${webhookId}/deliveries`, { params })).data;
  }

  async retryDelivery(deliveryId: string) {
    return (await webhookApi.post(`/deliveries/${deliveryId}/retry`)).data;
  }

  async getAvailableEvents() {
    return (await webhookApi.get('/events')).data;
  }
}

export default new WebhookService();
```

---

## Headers de Webhook

| Header | Descripcion |
|--------|-------------|
| `X-Webhook-Event` | Tipo de evento |
| `X-Webhook-Signature` | Firma HMAC del payload |
| `X-Webhook-Timestamp` | Unix timestamp |
| `X-Webhook-Delivery-Id` | ID unico de la entrega |
| `X-Webhook-Retry-Count` | Numero de reintento |
| `Content-Type` | application/json |

---

## Codigos de Error

| Codigo | Descripcion |
|--------|-------------|
| 200 | OK - Peticion exitosa |
| 201 | Created - Webhook creado |
| 400 | Bad Request - URL o eventos invalidos |
| 401 | Unauthorized - Token invalido |
| 403 | Forbidden - Sin permisos |
| 404 | Not Found - Webhook no encontrado |
| 409 | Conflict - Webhook duplicado |
| 422 | Unprocessable Entity - Validacion fallida |
| 500 | Internal Server Error |

---

## Soporte

Para mas informacion, consulta:
- Swagger UI: http://localhost:4000/api/docs
