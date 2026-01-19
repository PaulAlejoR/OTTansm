# Notification Module - Documentación

Sistema de notificaciones multicanal para la plataforma OTT Gremlins.

## Índice

1. [Descripción General](#descripción-general)
2. [Arquitectura](#arquitectura)
3. [Tipos de Notificación](#tipos-de-notificación)
4. [Canales](#canales)
5. [API Endpoints](#api-endpoints)
6. [WebSocket](#websocket)
7. [Configuración de Usuario](#configuración-de-usuario)
8. [Push Tokens](#push-tokens)
9. [Hooks de React](#hooks-de-react)
10. [Ejemplos de Uso](#ejemplos-de-uso)

---

## Descripción General

El módulo de notificaciones proporciona un sistema completo para enviar y gestionar notificaciones a usuarios a través de múltiples canales: push, email, SMS, in-app y WebSocket en tiempo real.

### Características Principales

- 🔔 **26 tipos** de notificación predefinidos
- 📱 **5 canales** de distribución
- ⚡ **Tiempo real** con WebSocket
- 🎯 **Prioridades** configurables
- 👤 **Preferencias** por usuario
- 📊 **Estadísticas** y métricas
- 🔕 **Horario silencioso** configurable

---

## Arquitectura

```
src/
├── types/
│   └── notification.types.ts      # Tipos, enums, interfaces, DTOs
├── services/
│   └── notification/
│       ├── index.ts               # Exports
│       ├── notification.api.ts    # Cliente API
│       ├── notification.utils.ts  # Utilidades y formateadores
│       └── push-notifications.ts  # Gestión de push
├── hooks/
│   └── useNotification.ts         # React Query hooks
└── app/
    └── [locale]/(admin)/admin/notification/
        └── page.tsx               # Panel de administración
```

---

## Tipos de Notificación

### Enum `NotificationType`

| Tipo | Descripción | Categoría |
|------|-------------|-----------|
| `VIDEO_UPLOADED` | Video subido | video |
| `VIDEO_PROCESSED` | Video procesado | video |
| `VIDEO_PUBLISHED` | Video publicado | video |
| `VIDEO_LIKED` | Video con like | video |
| `VIDEO_COMMENTED` | Video comentado | video |
| `VIDEO_SHARED` | Video compartido | video |
| `CHANNEL_SUBSCRIBED` | Nueva suscripción | channel |
| `CHANNEL_MILESTONE` | Hito de canal | channel |
| `NEW_FOLLOWER` | Nuevo seguidor | social |
| `MENTION` | Mención | social |
| `REPLY` | Respuesta | social |
| `SYSTEM_ALERT` | Alerta del sistema | system |
| `SYSTEM_UPDATE` | Actualización | system |
| `SECURITY_ALERT` | Alerta de seguridad | system |
| `ACCOUNT_UPDATE` | Actualización de cuenta | system |
| `LIVE_STARTED` | Stream en vivo | live |
| `LIVE_SCHEDULED` | Stream programado | live |
| `LIVE_REMINDER` | Recordatorio | live |
| `PAYMENT_SUCCESS` | Pago exitoso | payment |
| `PAYMENT_FAILED` | Pago fallido | payment |
| `SUBSCRIPTION_EXPIRING` | Suscripción por expirar | payment |
| `SUBSCRIPTION_RENEWED` | Suscripción renovada | payment |
| `CONTENT_FLAGGED` | Contenido marcado | moderation |
| `CONTENT_REMOVED` | Contenido eliminado | moderation |
| `STRIKE_RECEIVED` | Strike recibido | moderation |
| `CUSTOM` | Personalizado | other |

### Prioridades

```typescript
enum NotificationPriority {
  LOW = 'LOW',       // 🔽 Baja
  NORMAL = 'NORMAL', // ➖ Normal
  HIGH = 'HIGH',     // 🔼 Alta
  URGENT = 'URGENT', // 🔴 Urgente
}
```

### Estados

```typescript
enum NotificationStatus {
  PENDING = 'PENDING',     // ⏳ Pendiente
  SENT = 'SENT',           // 📤 Enviado
  DELIVERED = 'DELIVERED', // ✅ Entregado
  READ = 'READ',           // 👁️ Leído
  FAILED = 'FAILED',       // ❌ Fallido
}
```

---

## Canales

### Enum `NotificationChannel`

| Canal | Descripción | Icono |
|-------|-------------|-------|
| `PUSH` | Notificaciones push | 📱 |
| `EMAIL` | Correo electrónico | 📧 |
| `SMS` | Mensajes de texto | 💬 |
| `IN_APP` | Dentro de la app | 🔔 |
| `WEBSOCKET` | Tiempo real | 🌐 |

---

## API Endpoints

### Base URL
```
/notifications
```

### Notificaciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/me` | Obtener mis notificaciones |
| `GET` | `/user/:userId` | Obtener notificaciones de usuario (admin) |
| `GET` | `/:id` | Obtener notificación por ID |
| `POST` | `/` | Crear notificación |
| `POST` | `/bulk` | Crear notificaciones masivas |
| `PATCH` | `/:id/read` | Marcar como leída |
| `PATCH` | `/read` | Marcar múltiples como leídas |
| `PATCH` | `/read-all` | Marcar todas como leídas |
| `DELETE` | `/:id` | Eliminar notificación |
| `POST` | `/delete-multiple` | Eliminar múltiples |

### Contadores

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/unread/count` | Obtener contador de no leídas |
| `GET` | `/count/by-type` | Conteo por tipo |

### Configuración

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/settings/me` | Obtener mi configuración |
| `GET` | `/settings/:userId` | Obtener configuración de usuario |
| `PATCH` | `/settings` | Actualizar configuración |

### Push Tokens

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/push-tokens/me` | Obtener mis tokens |
| `POST` | `/push-tokens` | Registrar token |
| `DELETE` | `/push-tokens/:token` | Eliminar token |
| `DELETE` | `/push-tokens` | Eliminar todos mis tokens |

### Estadísticas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/stats` | Obtener estadísticas |

---

## WebSocket

### Namespace
```
/notifications
```

### Eventos

| Evento | Descripción | Payload |
|--------|-------------|---------|
| `new_notification` | Nueva notificación recibida | `INotification` |
| `notification_read` | Notificación marcada como leída | `{ id: string }` |
| `notification_deleted` | Notificación eliminada | `{ id: string }` |
| `notification_updated` | Notificación actualizada | `INotification` |
| `all_read` | Todas marcadas como leídas | `{}` |
| `unread_count_updated` | Contador actualizado | `{ count: number }` |

### Ejemplo de Conexión

```typescript
import { useNotificationWebSocket } from '@/hooks/useNotification';

function NotificationListener() {
  const { isConnected, lastMessage } = useNotificationWebSocket(true);

  useEffect(() => {
    if (lastMessage) {
      switch (lastMessage.event) {
        case 'new_notification':
          toast.info(`Nueva notificación: ${lastMessage.data.title}`);
          break;
        case 'unread_count_updated':
          updateBadge(lastMessage.data.count);
          break;
      }
    }
  }, [lastMessage]);

  return (
    <div>
      Estado: {isConnected ? '🟢 Conectado' : '🔴 Desconectado'}
    </div>
  );
}
```

---

## Configuración de Usuario

### Interface `INotificationSettings`

```typescript
interface INotificationSettings {
  id: string;
  userId: string;
  
  // Canales habilitados
  emailEnabled: boolean;
  pushEnabled: boolean;
  smsEnabled: boolean;
  inappEnabled: boolean;
  
  // Configuración de email
  emailVideoUploads: boolean;
  emailComments: boolean;
  emailLikes: boolean;
  emailSubscriptions: boolean;
  emailNewsletter: boolean;
  emailPromotions: boolean;
  
  // Configuración de push
  pushVideoUploads: boolean;
  pushComments: boolean;
  pushLikes: boolean;
  pushLiveStreams: boolean;
  pushMentions: boolean;
  pushDirectMessages: boolean;
  
  // Horario silencioso
  quietHoursEnabled: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;
  
  // Frecuencia
  emailFrequency: NotificationFrequency;
  digestEnabled: boolean;
  digestFrequency: NotificationFrequency;
}
```

---

## Push Tokens

### Plataformas Soportadas

```typescript
enum PushPlatform {
  IOS = 'IOS',         // 🍎 Apple Push Notification
  ANDROID = 'ANDROID', // 🤖 Firebase Cloud Messaging
  WEB = 'WEB',         // 🌐 Web Push
}
```

### Registrar Token

```typescript
const { mutate: registerToken } = useRegisterPushToken();

// Ejemplo de registro
registerToken({
  token: 'fcm-token-aqui...',
  platform: PushPlatform.WEB,
  deviceName: 'Chrome en Windows',
});
```

---

## Hooks de React

### Hooks Disponibles

| Hook | Descripción |
|------|-------------|
| `useMyNotifications` | Obtener mis notificaciones |
| `useUserNotifications` | Notificaciones de usuario |
| `useInfiniteNotifications` | Scroll infinito |
| `useNotificationDetail` | Detalle de notificación |
| `useUnreadCount` | Contador de no leídas |
| `useNotificationCountByType` | Conteo por tipo |
| `useCreateNotification` | Crear notificación |
| `useBulkCreateNotifications` | Crear masivas |
| `useMarkAsRead` | Marcar como leída |
| `useMarkMultipleAsRead` | Marcar múltiples |
| `useMarkAllAsRead` | Marcar todas |
| `useDeleteNotification` | Eliminar notificación |
| `useDeleteMultipleNotifications` | Eliminar múltiples |
| `useMyNotificationSettings` | Mi configuración |
| `useUpdateNotificationSettings` | Actualizar configuración |
| `useMyPushTokens` | Mis push tokens |
| `useRegisterPushToken` | Registrar token |
| `useUnregisterPushToken` | Eliminar token |
| `useNotificationStats` | Estadísticas |
| `useNotificationWebSocket` | WebSocket en tiempo real |
| `useNotificationPanel` | Hook combinado para panel |
| `useNotificationAdmin` | Hook combinado para admin |

---

## Ejemplos de Uso

### Mostrar Lista de Notificaciones

```tsx
import { useMyNotifications, useMarkAsRead } from '@/hooks/useNotification';
import { getNotificationTypeIcon, formatRelativeTime } from '@/services/notification/notification.utils';

function NotificationList() {
  const { data, isLoading } = useMyNotifications({ limit: 20 });
  const { mutate: markAsRead } = useMarkAsRead();

  if (isLoading) return <Spinner />;

  return (
    <div>
      {data?.data.map((notification) => (
        <div
          key={notification.id}
          onClick={() => !notification.isRead && markAsRead(notification.id)}
          className={notification.isRead ? 'opacity-60' : ''}
        >
          <span>{getNotificationTypeIcon(notification.type)}</span>
          <h4>{notification.title}</h4>
          <p>{notification.body}</p>
          <span>{formatRelativeTime(notification.createdAt)}</span>
        </div>
      ))}
    </div>
  );
}
```

### Contador de No Leídas

```tsx
import { useUnreadCount } from '@/hooks/useNotification';

function NotificationBadge() {
  const { data: count = 0 } = useUnreadCount();

  if (count === 0) return null;

  return (
    <span className="badge">
      {count > 99 ? '99+' : count}
    </span>
  );
}
```

### Enviar Notificación (Admin)

```tsx
import { useCreateNotification } from '@/hooks/useNotification';
import { NotificationType, NotificationPriority, NotificationChannel } from '@/types/notification.types';

function SendNotification() {
  const { mutate: create, isPending } = useCreateNotification();

  const handleSend = () => {
    create({
      userId: 'user-123',
      type: NotificationType.SYSTEM_ALERT,
      priority: NotificationPriority.HIGH,
      title: 'Actualización importante',
      body: 'Se ha actualizado nuestra política de privacidad.',
      channels: [NotificationChannel.EMAIL, NotificationChannel.PUSH, NotificationChannel.IN_APP],
    });
  };

  return (
    <button onClick={handleSend} disabled={isPending}>
      Enviar Notificación
    </button>
  );
}
```

### Notificación Masiva

```tsx
import { useBulkCreateNotifications } from '@/hooks/useNotification';

function BulkNotification() {
  const { mutate: bulkCreate } = useBulkCreateNotifications();

  const sendToAll = () => {
    bulkCreate({
      userIds: ['user-1', 'user-2', 'user-3'],
      type: NotificationType.LIVE_STARTED,
      priority: NotificationPriority.NORMAL,
      title: '🔴 ¡Estamos en vivo!',
      body: 'Tu creador favorito está transmitiendo ahora.',
      channels: [NotificationChannel.PUSH, NotificationChannel.IN_APP],
    });
  };

  return <button onClick={sendToAll}>Notificar a todos</button>;
}
```

### Configurar Preferencias

```tsx
import { useMyNotificationSettings, useUpdateNotificationSettings } from '@/hooks/useNotification';

function NotificationPreferences() {
  const { data: settings } = useMyNotificationSettings();
  const { mutate: update } = useUpdateNotificationSettings();

  const toggleEmail = () => {
    update({ emailEnabled: !settings?.emailEnabled });
  };

  const togglePush = () => {
    update({ pushEnabled: !settings?.pushEnabled });
  };

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={settings?.emailEnabled}
          onChange={toggleEmail}
        />
        Recibir notificaciones por email
      </label>
      
      <label>
        <input
          type="checkbox"
          checked={settings?.pushEnabled}
          onChange={togglePush}
        />
        Recibir notificaciones push
      </label>
    </div>
  );
}
```

---

## Utilidades

### Funciones de Tipo

```typescript
import {
  getNotificationTypeName,
  getNotificationTypeIcon,
  getNotificationTypeColor,
  getTypesByCategory,
} from '@/services/notification/notification.utils';

getNotificationTypeName(NotificationType.VIDEO_UPLOADED); // "Video Subido"
getNotificationTypeIcon(NotificationType.LIVE_STARTED);   // "🔴"
getNotificationTypeColor(NotificationType.SECURITY_ALERT); // "red"
```

### Funciones de Prioridad

```typescript
import {
  getPriorityName,
  getPriorityIcon,
  getPriorityColor,
  getPriorityLevel,
  isHighPriority,
  isUrgent,
} from '@/services/notification/notification.utils';

getPriorityName(NotificationPriority.HIGH);     // "Alta"
getPriorityIcon(NotificationPriority.URGENT);   // "🔴"
isHighPriority(NotificationPriority.HIGH);      // true
```

### Funciones de Formato

```typescript
import {
  formatRelativeTime,
  formatNotificationDate,
} from '@/services/notification/notification.utils';

formatRelativeTime('2024-01-15T10:30:00Z'); // "Hace 2 horas"
formatNotificationDate('2024-01-15T10:30:00Z'); // "15 ene 2024, 10:30"
```

### Funciones de Filtrado

```typescript
import {
  filterUnread,
  filterByType,
  filterByPriority,
  filterHighPriority,
  sortByPriority,
  sortByDate,
} from '@/services/notification/notification.utils';

const unread = filterUnread(notifications);
const urgent = filterHighPriority(notifications);
const sorted = sortByPriority(notifications);
```

---

## Constantes

### Colores por Prioridad

```typescript
const PRIORITY_COLORS = {
  LOW: 'gray',
  NORMAL: 'blue',
  HIGH: 'orange',
  URGENT: 'red',
};
```

### Colores por Tipo

```typescript
const TYPE_COLORS = {
  VIDEO_UPLOADED: 'blue',
  LIVE_STARTED: 'red',
  SECURITY_ALERT: 'red',
  PAYMENT_SUCCESS: 'green',
  // ... etc
};
```

### Tipos de Alta Prioridad

```typescript
const HIGH_PRIORITY_TYPES = [
  NotificationType.SECURITY_ALERT,
  NotificationType.PAYMENT_FAILED,
  NotificationType.STRIKE_RECEIVED,
  NotificationType.CONTENT_REMOVED,
];
```

---

## Panel de Administración

El panel de administración (`/admin/notification`) incluye:

### Tabs

1. **Resumen**: Estadísticas generales, gráficos por tipo/prioridad/canal
2. **Notificaciones**: Lista con filtros, selección múltiple, acciones masivas
3. **Configuración**: Gestión de preferencias por canal y tipo
4. **Push Tokens**: Dispositivos registrados, gestión de tokens
5. **Crear**: Formulario para crear notificaciones individuales o masivas

### Características

- ✅ Filtros por tipo, prioridad, estado y lectura
- ✅ Búsqueda por título y contenido
- ✅ Selección múltiple con acciones masivas
- ✅ Marcar como leídas en lote
- ✅ Eliminar múltiples notificaciones
- ✅ Visualización de estadísticas
- ✅ Configuración de horario silencioso
- ✅ Gestión de dispositivos push

---

## Notas de Implementación

### Optimizaciones

1. **Stale Time**: Las notificaciones tienen un `staleTime` de 30 segundos
2. **Refetch Interval**: El contador de no leídas se actualiza cada minuto
3. **Cache Invalidation**: Las mutaciones invalidan queries relacionadas automáticamente
4. **WebSocket**: Actualiza el cache en tiempo real sin polling

### Seguridad

- Los endpoints de admin requieren rol `ADMIN`
- Los usuarios solo pueden ver/modificar sus propias notificaciones
- Los push tokens están vinculados al usuario autenticado
- Rate limiting en endpoints de creación masiva

### Performance

- Paginación en todas las listas
- Índices en `userId`, `type`, `createdAt`, `isRead`
- Agregaciones cacheadas para estadísticas
- WebSocket para reducir polling

---

## Soporte

Para reportar problemas o solicitar nuevas características, contactar al equipo de desarrollo.

**Versión**: 1.0.0  
**Última actualización**: Enero 2025
