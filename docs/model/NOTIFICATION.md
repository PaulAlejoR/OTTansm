# Notification Module

Módulo de notificaciones multicanal para la plataforma OTT. Proporciona funcionalidades completas para notificaciones en tiempo real via WebSocket, push notifications, email, SMS e in-app, con sistema de configuración de preferencias por usuario.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [WebSocket Events](#websocket-events)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### INotification

```typescript
interface INotification {
  id: string;
  userId: string;
  type: NotificationType | string;
  title: string;
  message?: string | null;
  relatedType?: string | null;
  relatedId?: string | null;
  actionUrl?: string | null;
  isRead: boolean;
  readAt?: Date | null;
  priority: NotificationPriority;
  metadata: Record<string, unknown>;
  createdAt: Date;
}
```

### INotificationSettings

```typescript
interface INotificationSettings {
  id: string;
  userId: string;

  // Email notifications
  emailEnabled: boolean;
  emailVideoUploads: boolean;
  emailComments: boolean;
  emailLikes: boolean;
  emailSubscriptions: boolean;
  emailMarketing: boolean;

  // Push notifications
  pushEnabled: boolean;
  pushVideoUploads: boolean;
  pushComments: boolean;
  pushLikes: boolean;
  pushLiveStreams: boolean;

  // SMS notifications
  smsEnabled: boolean;
  sms2fa: boolean;
  smsSecurityAlerts: boolean;

  // In-app notifications
  inappEnabled: boolean;

  // Frequency settings
  emailFrequency: NotificationFrequency;
  pushFrequency: NotificationFrequency;

  createdAt: Date;
  updatedAt: Date;
}
```

### IPushToken

```typescript
interface IPushToken {
  id: string;
  userId: string;
  token: string;
  platform: 'ios' | 'android' | 'web';
  deviceInfo?: Record<string, unknown>;
  isActive: boolean;
  createdAt: Date;
  lastUsedAt: Date;
}
```

### IPaginatedNotifications

```typescript
interface IPaginatedNotifications {
  notifications: INotification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  unreadCount: number;
}
```

### INotificationPayload

```typescript
interface INotificationPayload {
  notification: INotification;
  channel: NotificationChannel;
  timestamp: Date;
}
```

### IPushNotificationPayload

```typescript
interface IPushNotificationPayload {
  to: string | string[];
  title: string;
  body: string;
  icon?: string;
  badge?: number;
  sound?: string;
  data?: Record<string, unknown>;
  clickAction?: string;
  priority?: 'high' | 'normal';
  ttl?: number;
}
```

---

## Enums

### NotificationType

| Valor | Descripción |
|-------|-------------|
| `VIDEO_UPLOADED` | Video subido |
| `VIDEO_PROCESSED` | Video procesado |
| `VIDEO_PUBLISHED` | Video publicado |
| `VIDEO_LIKED` | Video gustado |
| `VIDEO_COMMENTED` | Video comentado |
| `VIDEO_SHARED` | Video compartido |
| `CHANNEL_SUBSCRIBED` | Suscripción a canal |
| `CHANNEL_MILESTONE` | Hito de canal |
| `NEW_FOLLOWER` | Nuevo seguidor |
| `MENTION` | Mención |
| `REPLY` | Respuesta |
| `SYSTEM_ALERT` | Alerta del sistema |
| `SYSTEM_UPDATE` | Actualización del sistema |
| `SECURITY_ALERT` | Alerta de seguridad |
| `ACCOUNT_UPDATE` | Actualización de cuenta |
| `LIVE_STARTED` | Stream en vivo iniciado |
| `LIVE_SCHEDULED` | Stream programado |
| `LIVE_REMINDER` | Recordatorio de stream |
| `PAYMENT_SUCCESS` | Pago exitoso |
| `PAYMENT_FAILED` | Pago fallido |
| `SUBSCRIPTION_EXPIRING` | Suscripción por expirar |
| `SUBSCRIPTION_RENEWED` | Suscripción renovada |
| `CONTENT_FLAGGED` | Contenido marcado |
| `CONTENT_REMOVED` | Contenido eliminado |
| `STRIKE_RECEIVED` | Strike recibido |
| `CUSTOM` | Personalizado |

### NotificationPriority

| Valor | Descripción |
|-------|-------------|
| `LOW` | Baja prioridad |
| `NORMAL` | Prioridad normal |
| `HIGH` | Alta prioridad |
| `URGENT` | Urgente |

### NotificationFrequency

| Valor | Descripción |
|-------|-------------|
| `IMMEDIATE` | Inmediato |
| `HOURLY` | Cada hora |
| `DAILY` | Diario |
| `WEEKLY` | Semanal |
| `NEVER` | Nunca |

### NotificationChannel

| Valor | Descripción |
|-------|-------------|
| `PUSH` | Push notification |
| `EMAIL` | Correo electrónico |
| `SMS` | Mensaje de texto |
| `IN_APP` | Notificación in-app |
| `WEBSOCKET` | WebSocket en tiempo real |

### NotificationStatus

| Valor | Descripción |
|-------|-------------|
| `PENDING` | Pendiente |
| `SENT` | Enviado |
| `DELIVERED` | Entregado |
| `READ` | Leído |
| `FAILED` | Fallido |

---

## DTOs

### CreateNotificationDto

```typescript
class CreateNotificationDto {
  @IsUUID()
  userId: string;                      // ID del usuario destino

  @IsString()
  @MaxLength(50)
  type: NotificationType | string;     // Tipo de notificación

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string;                       // Título

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  message?: string;                    // Mensaje detallado

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;                // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;                  // ID de entidad relacionada

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  actionUrl?: string;                  // URL de acción

  @IsOptional()
  @IsEnum(NotificationPriority)
  priority?: NotificationPriority;     // Prioridad (default: NORMAL)

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadata adicional
}
```

### BulkCreateNotificationDto

```typescript
class BulkCreateNotificationDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(1000)
  @IsUUID('4', { each: true })
  userIds: string[];                   // IDs de usuarios destino

  @IsString()
  @MaxLength(50)
  type: NotificationType | string;     // Tipo de notificación

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string;                       // Título

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  message?: string;                    // Mensaje detallado

  @IsOptional()
  @IsString()
  @MaxLength(50)
  relatedType?: string;                // Tipo de entidad relacionada

  @IsOptional()
  @IsUUID()
  relatedId?: string;                  // ID de entidad relacionada

  @IsOptional()
  @IsUrl()
  @MaxLength(500)
  actionUrl?: string;                  // URL de acción

  @IsOptional()
  @IsEnum(NotificationPriority)
  priority?: NotificationPriority;     // Prioridad (default: NORMAL)

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;  // Metadata adicional
}
```

### NotificationQueryDto

```typescript
class NotificationQueryDto {
  @IsOptional()
  @IsString()
  type?: NotificationType | string;    // Filtrar por tipo

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  types?: Array<NotificationType | string>;  // Filtrar por múltiples tipos

  @IsOptional()
  @IsBoolean()
  isRead?: boolean;                    // Filtrar por estado de lectura

  @IsOptional()
  @IsEnum(NotificationPriority)
  priority?: NotificationPriority;     // Filtrar por prioridad

  @IsOptional()
  @IsArray()
  @IsEnum(NotificationPriority, { each: true })
  priorities?: NotificationPriority[]; // Filtrar por múltiples prioridades

  @IsOptional()
  @IsString()
  relatedType?: string;                // Filtrar por tipo relacionado

  @IsOptional()
  @IsUUID()
  relatedId?: string;                  // Filtrar por ID relacionado

  @IsOptional()
  startDate?: Date;                    // Fecha inicio

  @IsOptional()
  endDate?: Date;                      // Fecha fin

  @IsOptional()
  page?: number;                       // Página (default: 1)

  @IsOptional()
  limit?: number;                      // Límite (default: 20)

  @IsOptional()
  @IsString()
  sortBy?: 'createdAt' | 'priority' | 'type';  // Ordenar por

  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc';          // Orden (default: desc)
}
```

### MarkNotificationsReadDto

```typescript
class MarkNotificationsReadDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(100)
  @IsUUID('4', { each: true })
  notificationIds: string[];           // IDs de notificaciones
}
```

### RegisterPushTokenDto

```typescript
class RegisterPushTokenDto {
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  token: string;                       // Token de push

  @IsEnum(['ios', 'android', 'web'])
  platform: 'ios' | 'android' | 'web'; // Plataforma

  @IsOptional()
  @IsObject()
  deviceInfo?: Record<string, unknown>; // Info del dispositivo
}
```

### UpdateNotificationSettingsDto

```typescript
class UpdateNotificationSettingsDto {
  // Email notifications
  @IsOptional()
  @IsBoolean()
  emailEnabled?: boolean;              // Email habilitado

  @IsOptional()
  @IsBoolean()
  emailVideoUploads?: boolean;         // Notificar subida de videos

  @IsOptional()
  @IsBoolean()
  emailComments?: boolean;             // Notificar comentarios

  @IsOptional()
  @IsBoolean()
  emailLikes?: boolean;                // Notificar likes

  @IsOptional()
  @IsBoolean()
  emailSubscriptions?: boolean;        // Notificar suscripciones

  @IsOptional()
  @IsBoolean()
  emailMarketing?: boolean;            // Email marketing

  // Push notifications
  @IsOptional()
  @IsBoolean()
  pushEnabled?: boolean;               // Push habilitado

  @IsOptional()
  @IsBoolean()
  pushVideoUploads?: boolean;          // Push para videos

  @IsOptional()
  @IsBoolean()
  pushComments?: boolean;              // Push para comentarios

  @IsOptional()
  @IsBoolean()
  pushLikes?: boolean;                 // Push para likes

  @IsOptional()
  @IsBoolean()
  pushLiveStreams?: boolean;           // Push para streams

  // SMS notifications
  @IsOptional()
  @IsBoolean()
  smsEnabled?: boolean;                // SMS habilitado

  @IsOptional()
  @IsBoolean()
  sms2fa?: boolean;                    // SMS para 2FA

  @IsOptional()
  @IsBoolean()
  smsSecurityAlerts?: boolean;         // SMS para alertas de seguridad

  // In-app notifications
  @IsOptional()
  @IsBoolean()
  inappEnabled?: boolean;              // In-app habilitado

  // Frequency settings
  @IsOptional()
  @IsEnum(NotificationFrequency)
  emailFrequency?: NotificationFrequency;  // Frecuencia de email

  @IsOptional()
  @IsEnum(NotificationFrequency)
  pushFrequency?: NotificationFrequency;   // Frecuencia de push
}
```

---

## Endpoints REST

### Notification Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/notifications` | Crear notificación | Admin |
| `POST` | `/notifications/bulk` | Crear notificaciones en masa | Admin |
| `GET` | `/notifications/:id` | Obtener notificación por ID | User |
| `GET` | `/notifications/user/:userId` | Obtener notificaciones de usuario | User |
| `GET` | `/notifications/me/list` | Obtener mis notificaciones | User |
| `PUT` | `/notifications/:id/read` | Marcar como leída | User |
| `PUT` | `/notifications/read/multiple` | Marcar múltiples como leídas | User |
| `PUT` | `/notifications/read/all` | Marcar todas como leídas | User |
| `DELETE` | `/notifications/:id` | Eliminar notificación | User |
| `DELETE` | `/notifications/read/all` | Eliminar todas las leídas | User |

### Count Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/notifications/user/:userId/unread-count` | Obtener contador de no leídas | User |
| `GET` | `/notifications/user/:userId/count-by-type` | Obtener contador por tipo | User |

### Settings Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `GET` | `/notifications/settings/:userId` | Obtener configuración | User |
| `PUT` | `/notifications/settings/:userId` | Actualizar configuración | User |
| `POST` | `/notifications/settings/:userId/default` | Crear configuración por defecto | User |

### Push Token Endpoints

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| `POST` | `/notifications/push-tokens/:userId` | Registrar token de push | User |
| `DELETE` | `/notifications/push-tokens/:userId` | Eliminar token de push | User |

---

## WebSocket Events

### Namespace

```
/notifications
```

### Conexión

```typescript
const socket = io('http://localhost:3000/notifications', {
  auth: {
    userId: 'user-uuid',
    token: 'jwt-token'
  },
  transports: ['websocket', 'polling']
});
```

### Client → Server Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `authenticate` | `{ userId: string, token?: string }` | Autenticar conexión |
| `subscribe` | `{ types?: string[], priorities?: NotificationPriority[] }` | Suscribirse a tipos específicos |
| `unsubscribe` | `{}` | Cancelar suscripción a filtros |
| `mark_read` | `{ notificationId: string }` | Marcar notificación como leída |
| `mark_multiple_read` | `{ notificationIds: string[] }` | Marcar múltiples como leídas |
| `mark_all_read` | `{}` | Marcar todas como leídas |
| `get_unread_count` | `{}` | Obtener contador de no leídas |
| `ping` | `{}` | Keepalive |

### Server → Client Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `authenticated` | `{ success: boolean, unreadCount?: number }` | Resultado de autenticación |
| `subscribed` | `{ success: boolean }` | Suscripción confirmada |
| `unsubscribed` | `{ success: boolean }` | Desuscripción confirmada |
| `notification` | `{ notification: INotification, timestamp: Date }` | Nueva notificación |
| `marked_read` | `{ success: boolean, notificationId: string }` | Notificación marcada |
| `marked_multiple_read` | `{ success: boolean, count: number }` | Múltiples marcadas |
| `marked_all_read` | `{ success: boolean, count: number }` | Todas marcadas |
| `unread_count` | `{ count: number }` | Contador actualizado |
| `pong` | `{ pong: boolean, timestamp: Date }` | Respuesta keepalive |

---

## Ejemplos de Uso

### REST API

#### Crear Notificación

```bash
curl -X POST http://localhost:3000/notifications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userId": "user-uuid",
    "type": "video_commented",
    "title": "Nuevo comentario en tu video",
    "message": "Juan García comentó: \"¡Excelente contenido!\"",
    "relatedType": "video",
    "relatedId": "video-uuid",
    "actionUrl": "/watch/video-uuid#comments",
    "priority": "normal",
    "metadata": {
      "commentId": "comment-uuid",
      "commenterName": "Juan García",
      "commenterAvatar": "https://cdn.example.com/avatars/juan.jpg"
    }
  }'
```

**Respuesta:**
```json
{
  "id": "notification-uuid",
  "userId": "user-uuid",
  "type": "video_commented",
  "title": "Nuevo comentario en tu video",
  "message": "Juan García comentó: \"¡Excelente contenido!\"",
  "relatedType": "video",
  "relatedId": "video-uuid",
  "actionUrl": "/watch/video-uuid#comments",
  "isRead": false,
  "readAt": null,
  "priority": "normal",
  "metadata": {
    "commentId": "comment-uuid",
    "commenterName": "Juan García",
    "commenterAvatar": "https://cdn.example.com/avatars/juan.jpg"
  },
  "createdAt": "2026-01-15T10:00:00Z"
}
```

#### Crear Notificaciones en Masa

```bash
curl -X POST http://localhost:3000/notifications/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{
    "userIds": [
      "user-uuid-1",
      "user-uuid-2",
      "user-uuid-3"
    ],
    "type": "system_alert",
    "title": "Mantenimiento programado",
    "message": "El sistema estará en mantenimiento el 20 de enero de 2026 de 02:00 a 04:00 UTC",
    "priority": "high",
    "actionUrl": "/announcements/maintenance-jan-2026"
  }'
```

**Respuesta:**
```json
[
  {
    "id": "notification-uuid-1",
    "userId": "user-uuid-1",
    "type": "system_alert",
    "title": "Mantenimiento programado",
    "isRead": false,
    "priority": "high",
    "createdAt": "2026-01-15T10:00:00Z"
  },
  {
    "id": "notification-uuid-2",
    "userId": "user-uuid-2",
    "type": "system_alert",
    "title": "Mantenimiento programado",
    "isRead": false,
    "priority": "high",
    "createdAt": "2026-01-15T10:00:00Z"
  },
  {
    "id": "notification-uuid-3",
    "userId": "user-uuid-3",
    "type": "system_alert",
    "title": "Mantenimiento programado",
    "isRead": false,
    "priority": "high",
    "createdAt": "2026-01-15T10:00:00Z"
  }
]
```

#### Obtener Notificaciones de Usuario

```bash
curl -X GET "http://localhost:3000/notifications/user/{userId}?isRead=false&priority=high&page=1&limit=20&sortBy=createdAt&sortOrder=desc" \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "notifications": [
    {
      "id": "notification-uuid-1",
      "userId": "user-uuid",
      "type": "live_started",
      "title": "¡TechChannel está en vivo!",
      "message": "Tu canal favorito acaba de iniciar una transmisión",
      "relatedType": "stream",
      "relatedId": "stream-uuid",
      "actionUrl": "/live/stream-uuid",
      "isRead": false,
      "priority": "high",
      "metadata": {
        "channelName": "TechChannel",
        "streamTitle": "Desarrollando API en tiempo real"
      },
      "createdAt": "2026-01-15T10:30:00Z"
    }
  ],
  "total": 45,
  "page": 1,
  "limit": 20,
  "totalPages": 3,
  "hasNext": true,
  "hasPrev": false,
  "unreadCount": 12
}
```

#### Marcar Notificación como Leída

```bash
curl -X PUT http://localhost:3000/notifications/{notificationId}/read \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "userId": "user-uuid"
  }'
```

**Respuesta:**
```json
{
  "id": "notification-uuid",
  "userId": "user-uuid",
  "type": "video_commented",
  "title": "Nuevo comentario en tu video",
  "isRead": true,
  "readAt": "2026-01-15T10:35:00Z",
  "priority": "normal",
  "createdAt": "2026-01-15T10:00:00Z"
}
```

#### Marcar Múltiples como Leídas

```bash
curl -X PUT http://localhost:3000/notifications/read/multiple \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "notificationIds": [
      "notification-uuid-1",
      "notification-uuid-2",
      "notification-uuid-3"
    ],
    "userId": "user-uuid"
  }'
```

**Respuesta:**
```json
{
  "count": 3
}
```

#### Marcar Todas como Leídas

```bash
curl -X PUT http://localhost:3000/notifications/read/all \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "userId": "user-uuid"
  }'
```

**Respuesta:**
```json
{
  "count": 12
}
```

#### Obtener Contador de No Leídas

```bash
curl -X GET http://localhost:3000/notifications/user/{userId}/unread-count \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "count": 7
}
```

#### Obtener Contador por Tipo

```bash
curl -X GET http://localhost:3000/notifications/user/{userId}/count-by-type \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "video_commented": 15,
  "video_liked": 42,
  "channel_subscribed": 8,
  "new_follower": 23,
  "system_alert": 2,
  "payment_success": 3
}
```

### Configuración de Notificaciones

#### Obtener Configuración

```bash
curl -X GET http://localhost:3000/notifications/settings/{userId} \
  -H "Authorization: Bearer {token}"
```

**Respuesta:**
```json
{
  "id": "settings-uuid",
  "userId": "user-uuid",
  "emailEnabled": true,
  "emailVideoUploads": true,
  "emailComments": true,
  "emailLikes": false,
  "emailSubscriptions": true,
  "emailMarketing": false,
  "pushEnabled": true,
  "pushVideoUploads": true,
  "pushComments": true,
  "pushLikes": false,
  "pushLiveStreams": true,
  "smsEnabled": false,
  "sms2fa": true,
  "smsSecurityAlerts": true,
  "inappEnabled": true,
  "emailFrequency": "daily",
  "pushFrequency": "immediate",
  "createdAt": "2026-01-01T00:00:00Z",
  "updatedAt": "2026-01-10T15:30:00Z"
}
```

#### Actualizar Configuración

```bash
curl -X PUT http://localhost:3000/notifications/settings/{userId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "emailEnabled": true,
    "emailLikes": false,
    "emailMarketing": false,
    "pushEnabled": true,
    "pushLikes": false,
    "pushLiveStreams": true,
    "smsEnabled": true,
    "sms2fa": true,
    "emailFrequency": "daily",
    "pushFrequency": "immediate"
  }'
```

**Respuesta:**
```json
{
  "id": "settings-uuid",
  "userId": "user-uuid",
  "emailEnabled": true,
  "emailLikes": false,
  "emailMarketing": false,
  "pushEnabled": true,
  "pushLikes": false,
  "pushLiveStreams": true,
  "smsEnabled": true,
  "sms2fa": true,
  "emailFrequency": "daily",
  "pushFrequency": "immediate",
  "updatedAt": "2026-01-15T10:00:00Z"
}
```

### Push Tokens

#### Registrar Token de Push

```bash
curl -X POST http://localhost:3000/notifications/push-tokens/{userId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "token": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
    "platform": "ios",
    "deviceInfo": {
      "model": "iPhone 15 Pro",
      "osVersion": "18.2",
      "appVersion": "2.5.0"
    }
  }'
```

**Respuesta:**
```json
{
  "id": "push-token-uuid",
  "userId": "user-uuid",
  "token": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
  "platform": "ios",
  "deviceInfo": {
    "model": "iPhone 15 Pro",
    "osVersion": "18.2",
    "appVersion": "2.5.0"
  },
  "isActive": true,
  "createdAt": "2026-01-15T10:00:00Z",
  "lastUsedAt": "2026-01-15T10:00:00Z"
}
```

#### Eliminar Token de Push

```bash
curl -X DELETE http://localhost:3000/notifications/push-tokens/{userId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "token": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]"
  }'
```

### WebSocket

#### Conexión y Autenticación

```typescript
import { io } from 'socket.io-client';

// Conectar al namespace de notificaciones
const socket = io('http://localhost:3000/notifications', {
  auth: {
    userId: 'user-uuid',
    token: 'jwt-token'
  },
  transports: ['websocket', 'polling']
});

// Evento de conexión
socket.on('connect', () => {
  console.log('Conectado al servidor de notificaciones');
});

// Autenticar después de conectar (alternativa)
socket.emit('authenticate', {
  userId: 'user-uuid',
  token: 'jwt-token'
});

// Respuesta de autenticación
socket.on('authenticated', (data) => {
  if (data.success) {
    console.log('Autenticado exitosamente');
  }
});
```

#### Suscribirse a Tipos Específicos

```typescript
// Suscribirse solo a ciertos tipos de notificaciones
socket.emit('subscribe', {
  types: ['video_commented', 'video_liked', 'new_follower'],
  priorities: ['high', 'urgent']
});

socket.on('subscribed', (data) => {
  console.log('Suscripción:', data.success ? 'OK' : 'Error');
});
```

#### Recibir Notificaciones en Tiempo Real

```typescript
// Escuchar nuevas notificaciones
socket.on('notification', (data) => {
  const { notification, timestamp } = data;
  
  console.log('Nueva notificación:', notification.title);
  console.log('Tipo:', notification.type);
  console.log('Prioridad:', notification.priority);
  
  // Mostrar toast/popup al usuario
  showToast({
    title: notification.title,
    message: notification.message,
    action: notification.actionUrl
  });
});

// Escuchar actualizaciones del contador
socket.on('unread_count', (data) => {
  updateBadge(data.count);
});
```

#### Marcar Notificaciones como Leídas

```typescript
// Marcar una notificación como leída
socket.emit('mark_read', {
  notificationId: 'notification-uuid'
});

socket.on('marked_read', (data) => {
  if (data.success) {
    console.log(`Notificación ${data.notificationId} marcada como leída`);
  }
});

// Marcar múltiples como leídas
socket.emit('mark_multiple_read', {
  notificationIds: ['notif-1', 'notif-2', 'notif-3']
});

socket.on('marked_multiple_read', (data) => {
  console.log(`${data.count} notificaciones marcadas como leídas`);
});

// Marcar todas como leídas
socket.emit('mark_all_read');

socket.on('marked_all_read', (data) => {
  console.log(`${data.count} notificaciones marcadas como leídas`);
});
```

#### Obtener Contador de No Leídas

```typescript
// Solicitar contador
socket.emit('get_unread_count');

socket.on('unread_count', (data) => {
  console.log(`Tienes ${data.count} notificaciones sin leer`);
  updateNotificationBadge(data.count);
});
```

#### Keepalive

```typescript
// Enviar ping periódicamente
setInterval(() => {
  socket.emit('ping');
}, 30000);

socket.on('pong', (data) => {
  console.log('Conexión activa:', data.timestamp);
});
```

---

## Diagrama de Flujo

### Flujo de Notificación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE NOTIFICACIÓN                                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐    ┌───────────────────┐    ┌───────────────────┐
│   Trigger    │───►│NotificationService│───►│   Check Settings  │
│ (Event/API)  │    │                   │    │                   │
└──────────────┘    └───────────────────┘    └─────────┬─────────┘
                                                       │
                                                       ▼
                                             ┌─────────────────────┐
                                             │ User wants this     │
                                             │ notification type?  │
                                             └─────────┬───────────┘
                                                       │
                                    ┌──────────────────┼──────────────────┐
                                    │                  │                  │
                                    ▼                  ▼                  ▼
                            ┌───────────┐      ┌───────────┐      ┌───────────┐
                            │   Email   │      │   Push    │      │  In-App   │
                            │  enabled? │      │  enabled? │      │  enabled? │
                            └─────┬─────┘      └─────┬─────┘      └─────┬─────┘
                                  │                  │                  │
                                  ▼                  ▼                  ▼
                            ┌───────────┐      ┌───────────┐      ┌───────────┐
                            │ Send via  │      │ Send via  │      │ Store in  │
                            │   Email   │      │   FCM/APNs│      │    DB     │
                            │  Service  │      │           │      │           │
                            └───────────┘      └───────────┘      └─────┬─────┘
                                                                       │
                                                                       ▼
                                                                ┌───────────┐
                                                                │  Emit     │
                                                                │ WebSocket │
                                                                │   Event   │
                                                                └─────┬─────┘
                                                                      │
                                                                      ▼
                                                                ┌───────────┐
                                                                │  Client   │
                                                                │  Receives │
                                                                └───────────┘
```

### Flujo WebSocket

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FLUJO WEBSOCKET                                      │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────┐                                          ┌─────────────────┐
│   Client    │                                          │NotificationGateway│
└──────┬──────┘                                          └────────┬────────┘
       │                                                          │
       │  1. Connect to /notifications                            │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  2. authenticate { userId, token }                       │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ Validate token      │
       │                                               │ Register user       │
       │                                               │ Join user room      │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  3. authenticated { success, unreadCount }               │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  4. subscribe { types, priorities }                      │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  5. subscribed { success }                               │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │                                                          │
       │  ═══════════ New Notification Event ═══════════         │
       │                                                          │
       │                                               ┌──────────▼──────────┐
       │                                               │ Check subscription  │
       │                                               │ filters             │
       │                                               └──────────┬──────────┘
       │                                                          │
       │  6. notification { notification, timestamp }             │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  7. mark_read { notificationId }                         │
       ├─────────────────────────────────────────────────────────►│
       │                                                          │
       │  8. marked_read { success, notificationId }              │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
       │  9. unread_count { count }                               │
       │◄─────────────────────────────────────────────────────────┤
       │                                                          │
```

### Sistema de Canales

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     SISTEMA DE CANALES DE NOTIFICACIÓN                       │
└─────────────────────────────────────────────────────────────────────────────┘

                            ┌──────────────────┐
                            │  Notification    │
                            │    Created       │
                            └────────┬─────────┘
                                     │
                            ┌────────▼─────────┐
                            │  Get User        │
                            │  Settings        │
                            └────────┬─────────┘
                                     │
              ┌──────────────────────┼──────────────────────┐
              │                      │                      │
              ▼                      ▼                      ▼
     ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
     │    IN-APP      │    │     PUSH       │    │     EMAIL      │
     │   (Always)     │    │                │    │                │
     └───────┬────────┘    └───────┬────────┘    └───────┬────────┘
             │                     │                     │
             ▼                     ▼                     ▼
     ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
     │ Save to DB     │    │ Check if       │    │ Check          │
     │                │    │ pushEnabled    │    │ emailEnabled   │
     └───────┬────────┘    └───────┬────────┘    └───────┬────────┘
             │                     │                     │
             ▼                     ▼                     ▼
     ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
     │ Emit via       │    │ Get Push       │    │ Check          │
     │ WebSocket      │    │ Tokens         │    │ emailFrequency │
     └───────┬────────┘    └───────┬────────┘    └───────┬────────┘
             │                     │                     │
             ▼                     ▼                     ▼
     ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
     │ Client         │    │ Send via       │    │ immediate:     │
     │ receives       │    │ FCM / APNs     │    │  → Send now    │
     │ instantly      │    │                │    │ daily/weekly:  │
     └────────────────┘    └────────────────┘    │  → Queue       │
                                                 └────────────────┘


┌─────────────────────────────────────────────────────────────────┐
│                    PUSH NOTIFICATION FLOW                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────┐     ┌──────────┐     ┌──────────┐               │
│   │  Server  │────►│   FCM/   │────►│  Device  │               │
│   │          │     │   APNs   │     │          │               │
│   └──────────┘     └──────────┘     └──────────┘               │
│                                                                  │
│   Platforms:                                                     │
│   ├─ iOS: APNs (Apple Push Notification service)                │
│   ├─ Android: FCM (Firebase Cloud Messaging)                    │
│   └─ Web: Web Push API                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Configuración por Defecto

```typescript
const NOTIFICATION_CONFIG = {
  // Retención
  retentionDays: 90,                   // Días de retención de notificaciones
  maxNotificationsPerUser: 1000,       // Máximo por usuario
  
  // Rate limiting
  maxBulkRecipients: 1000,             // Máximo destinatarios en bulk
  maxNotificationsPerMinute: 100,      // Rate limit por minuto
  
  // WebSocket
  pingInterval: 30000,                 // Intervalo de ping (30s)
  pingTimeout: 5000,                   // Timeout de ping (5s)
  
  // Push
  pushTtl: 86400,                      // TTL de push (24h)
  maxPushTokensPerUser: 10,            // Máximo tokens por usuario
  
  // Email batching
  emailBatchSize: 100,                 // Tamaño de batch de emails
  emailBatchInterval: 3600,            // Intervalo de batch (1h)
  
  // Prioridades default
  defaultPriority: 'normal',
  highPriorityTypes: [
    'security_alert',
    'payment_failed',
    'content_removed',
    'strike_received'
  ],
  urgentPriorityTypes: [
    'security_alert'
  ],
};
```

---

## Notas Técnicas

### Tipos de Notificación por Canal

| Tipo | In-App | Push | Email | SMS |
|------|--------|------|-------|-----|
| Video uploaded | ✓ | ✓ | ✓ | - |
| Video commented | ✓ | ✓ | ✓ | - |
| Video liked | ✓ | Optional | Optional | - |
| New follower | ✓ | ✓ | ✓ | - |
| Live started | ✓ | ✓ | - | - |
| Payment success | ✓ | ✓ | ✓ | Optional |
| Payment failed | ✓ | ✓ | ✓ | ✓ |
| Security alert | ✓ | ✓ | ✓ | ✓ |
| System update | ✓ | - | ✓ | - |

### Integración con Otros Módulos

- **User Module**: Perfiles y preferencias de usuario
- **Email Module**: Envío de emails transaccionales
- **SMS Module**: Envío de SMS para 2FA y alertas
- **Video Module**: Notificaciones de videos
- **Stream Module**: Notificaciones de streams en vivo
- **Payment Module**: Notificaciones de pagos
- **Moderation Module**: Notificaciones de moderación

### Escalabilidad

- WebSocket con Socket.IO para múltiples instancias
- Redis Adapter para distribución de eventos
- Bull queues para procesamiento asíncrono de emails
- FCM/APNs batch para push notifications eficientes

### Seguridad

- Autenticación JWT en WebSocket
- Validación de ownership en operaciones
- Rate limiting para prevenir spam
- Sanitización de contenido en notificaciones
