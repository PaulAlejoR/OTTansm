# Chat Module

Módulo de chat en tiempo real para la plataforma OTT. Proporciona funcionalidades de mensajería instantánea, salas de chat, mensajes directos, canales, y chat en streams en vivo mediante WebSockets.

---

## Tabla de Contenidos

- [Interfaces](#interfaces)
- [Enums](#enums)
- [DTOs](#dtos)
- [Endpoints REST](#endpoints-rest)
- [WebSocket Events](#websocket-events)
- [Eventos del Dominio](#eventos-del-dominio)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Diagrama de Flujo](#diagrama-de-flujo)

---

## Interfaces

### IChatRoom

```typescript
interface IChatRoom {
  id: string;
  name?: string;
  description?: string;
  type: ChatRoomType;
  avatarUrl?: string;
  ownerId: string;
  participants: IChatParticipant[];
  lastMessage?: IChatMessage;
  lastActivityAt: Date;
  pinnedMessages?: string[];
  settings: IChatRoomSettings;
  metadata?: Record<string, unknown>;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### IChatMessage

```typescript
interface IChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  content: string;
  type: MessageType;
  status: MessageStatus;
  replyToId?: string;
  replyTo?: IChatMessage;
  attachments?: IMessageAttachment[];
  reactions?: IMessageReaction[];
  mentions?: string[];
  metadata?: Record<string, unknown>;
  isEdited: boolean;
  editedAt?: Date;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### IChatParticipant

```typescript
interface IChatParticipant {
  id: string;
  userId: string;
  roomId: string;
  role: ParticipantRole;
  nickname?: string;
  lastReadAt?: Date;
  lastReadMessageId?: string;
  unreadCount: number;
  isMuted: boolean;
  mutedUntil?: Date;
  isBanned: boolean;
  bannedUntil?: Date;
  joinedAt: Date;
}
```

### IMessageAttachment

```typescript
interface IMessageAttachment {
  id: string;
  type: 'image' | 'video' | 'file' | 'audio';
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  duration?: number;
}
```

### IMessageReaction

```typescript
interface IMessageReaction {
  emoji: string;
  count: number;
  userIds: string[];
}
```

### IChatRoomSettings

```typescript
interface IChatRoomSettings {
  isPublic: boolean;
  allowJoinRequests: boolean;
  slowModeSeconds: number;
  maxParticipants: number;
  allowReactions: boolean;
  allowReplies: boolean;
  allowAttachments: boolean;
  allowedAttachmentTypes: string[];
  maxAttachmentSize: number;
  messageRetentionDays: number;
  onlyAdminsCanPost: boolean;
}
```

### ITypingIndicator

```typescript
interface ITypingIndicator {
  roomId: string;
  userId: string;
  userName?: string;
  timestamp: Date;
}
```

### IReadReceipt

```typescript
interface IReadReceipt {
  messageId: string;
  roomId: string;
  userId: string;
  readAt: Date;
}
```

---

## Enums

### ChatRoomType

| Valor | Descripción |
|-------|-------------|
| `DIRECT` | Chat directo entre dos usuarios |
| `GROUP` | Grupo de chat con múltiples participantes |
| `CHANNEL` | Canal público o privado (broadcast) |
| `STREAM` | Chat en vivo durante transmisiones |

### MessageType

| Valor | Descripción |
|-------|-------------|
| `TEXT` | Mensaje de texto plano |
| `IMAGE` | Imagen adjunta |
| `VIDEO` | Video adjunto |
| `FILE` | Archivo genérico |
| `SYSTEM` | Mensaje del sistema |
| `EMOJI` | Solo emoji/reacción |
| `REPLY` | Respuesta a otro mensaje |

### MessageStatus

| Valor | Descripción |
|-------|-------------|
| `SENT` | Mensaje enviado |
| `DELIVERED` | Mensaje entregado |
| `READ` | Mensaje leído |
| `DELETED` | Mensaje eliminado |

### ParticipantRole

| Valor | Descripción | Permisos |
|-------|-------------|----------|
| `OWNER` | Propietario de la sala | Todos los permisos |
| `ADMIN` | Administrador | Gestión de sala y moderación |
| `MODERATOR` | Moderador | Moderación de mensajes |
| `MEMBER` | Miembro estándar | Envío de mensajes |

---

## DTOs

### Create DTOs

#### CreateRoomDto

```typescript
class CreateRoomDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name?: string;                    // Nombre de sala (requerido para grupos/canales)

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;             // Descripción de la sala

  @IsEnum(ChatRoomType)
  type: ChatRoomType;               // Tipo de sala

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;               // URL del avatar

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMaxSize(100)
  participantIds?: string[];        // IDs de participantes iniciales

  @IsOptional()
  @ValidateNested()
  @Type(() => RoomSettingsDto)
  settings?: RoomSettingsDto;       // Configuración de la sala
}
```

#### RoomSettingsDto

```typescript
class RoomSettingsDto {
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;               // Sala pública (default: false)

  @IsOptional()
  @IsBoolean()
  allowJoinRequests?: boolean;      // Permitir solicitudes (default: true)

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(3600)
  slowModeSeconds?: number;         // Delay modo lento (default: 0)

  @IsOptional()
  @IsNumber()
  @Min(2)
  @Max(10000)
  maxParticipants?: number;         // Máximo participantes (default: 100)

  @IsOptional()
  @IsBoolean()
  allowReactions?: boolean;         // Permitir reacciones (default: true)

  @IsOptional()
  @IsBoolean()
  allowReplies?: boolean;           // Permitir respuestas (default: true)

  @IsOptional()
  @IsBoolean()
  allowAttachments?: boolean;       // Permitir adjuntos (default: true)

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allowedAttachmentTypes?: string[]; // Tipos de adjuntos permitidos

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(104857600)
  maxAttachmentSize?: number;       // Tamaño máximo adjuntos (default: 10MB)

  @IsOptional()
  @IsBoolean()
  onlyAdminsCanPost?: boolean;      // Solo admins pueden publicar (default: false)
}
```

#### CreateMessageDto

```typescript
class CreateMessageDto {
  @IsUUID('4')
  @IsNotEmpty()
  roomId: string;                   // ID de la sala

  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  content: string;                  // Contenido del mensaje

  @IsOptional()
  @IsEnum(MessageType)
  type?: MessageType;               // Tipo de mensaje (default: TEXT)

  @IsOptional()
  @IsUUID('4')
  replyToId?: string;               // ID mensaje al que responde

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateAttachmentDto)
  @ArrayMaxSize(10)
  attachments?: CreateAttachmentDto[]; // Adjuntos (máx 10)

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMaxSize(50)
  mentions?: string[];              // IDs de usuarios mencionados
}
```

#### CreateAttachmentDto

```typescript
class CreateAttachmentDto {
  @IsString()
  @IsNotEmpty()
  type: 'image' | 'video' | 'file' | 'audio'; // Tipo de adjunto

  @IsUrl()
  @IsNotEmpty()
  url: string;                      // URL del archivo

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  filename: string;                 // Nombre del archivo

  @IsString()
  @IsNotEmpty()
  mimeType: string;                 // Tipo MIME

  @IsNumber()
  @Min(0)
  size: number;                     // Tamaño en bytes

  @IsOptional()
  @IsUrl()
  thumbnailUrl?: string;            // URL de miniatura

  @IsOptional()
  @IsNumber()
  @Min(0)
  width?: number;                   // Ancho en píxeles

  @IsOptional()
  @IsNumber()
  @Min(0)
  height?: number;                  // Alto en píxeles

  @IsOptional()
  @IsNumber()
  @Min(0)
  duration?: number;                // Duración en segundos (audio/video)
}
```

#### AddParticipantDto

```typescript
class AddParticipantDto {
  @IsUUID('4')
  @IsNotEmpty()
  userId: string;                   // ID del usuario a agregar

  @IsOptional()
  @IsEnum(ParticipantRole)
  role?: ParticipantRole;           // Rol (default: MEMBER)
}
```

#### AddReactionDto

```typescript
class AddReactionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  emoji: string;                    // Carácter emoji o shortcode
}
```

#### TypingDto

```typescript
class TypingDto {
  @IsUUID('4')
  @IsNotEmpty()
  roomId: string;                   // ID de la sala

  @IsBoolean()
  isTyping: boolean;                // Estado de escritura
}
```

#### JoinRoomDto

```typescript
class JoinRoomDto {
  @IsUUID('4')
  @IsNotEmpty()
  roomId: string;                   // ID de la sala a unirse
}
```

### Update DTOs

#### UpdateRoomDto

```typescript
class UpdateRoomDto extends PartialType(CreateRoomDto) {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name?: string;                    // Nuevo nombre

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;             // Nueva descripción

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;               // Nueva URL avatar

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;               // Estado activo

  @IsOptional()
  @ValidateNested()
  @Type(() => RoomSettingsDto)
  settings?: RoomSettingsDto;       // Nueva configuración
}
```

#### UpdateMessageDto

```typescript
class UpdateMessageDto {
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  content?: string;                 // Nuevo contenido
}
```

#### UpdateParticipantDto

```typescript
class UpdateParticipantDto {
  @IsOptional()
  @IsEnum(ParticipantRole)
  role?: ParticipantRole;           // Nuevo rol

  @IsOptional()
  @IsString()
  @MaxLength(50)
  nickname?: string;                // Apodo en la sala

  @IsOptional()
  @IsBoolean()
  isMuted?: boolean;                // Silenciado

  @IsOptional()
  @IsBoolean()
  isBanned?: boolean;               // Baneado
}
```

---

## Endpoints REST

### Room Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/rooms` | Crear nueva sala de chat |
| `GET` | `/chat/rooms` | Obtener salas del usuario |
| `GET` | `/chat/rooms/:roomId` | Obtener detalles de una sala |
| `PUT` | `/chat/rooms/:roomId` | Actualizar configuración de sala |
| `DELETE` | `/chat/rooms/:roomId` | Eliminar sala |

### Message Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/rooms/:roomId/messages` | Enviar mensaje |
| `GET` | `/chat/rooms/:roomId/messages` | Obtener mensajes (paginado) |
| `PUT` | `/chat/messages/:messageId` | Editar mensaje |
| `DELETE` | `/chat/messages/:messageId` | Eliminar mensaje |

### Participant Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/rooms/:roomId/participants` | Agregar participante |
| `PUT` | `/chat/rooms/:roomId/participants/:userId` | Actualizar participante |
| `DELETE` | `/chat/rooms/:roomId/participants/:userId` | Remover participante |

### Reaction Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/messages/:messageId/reactions` | Agregar reacción |
| `DELETE` | `/chat/messages/:messageId/reactions/:emoji` | Quitar reacción |

### Read Receipt Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/rooms/:roomId/read/:messageId` | Marcar como leído |

### Direct Message Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/chat/direct/:userId` | Iniciar o obtener chat directo |

---

## WebSocket Events

### Conexión

**Namespace:** `/chat`

**Autenticación:**
```javascript
const socket = io('/chat', {
  auth: {
    token: 'JWT_TOKEN',
    userId: 'USER_ID'
  }
});
```

### Client → Server Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `message:send` | `CreateMessageDto` | Enviar mensaje |
| `message:edit` | `{ messageId, content }` | Editar mensaje |
| `message:delete` | `{ messageId }` | Eliminar mensaje |
| `message:reaction:add` | `{ messageId, emoji }` | Agregar reacción |
| `message:reaction:remove` | `{ messageId, emoji }` | Quitar reacción |
| `message:read` | `{ roomId, messageId }` | Marcar como leído |
| `room:join` | `JoinRoomDto` | Unirse a sala |
| `room:leave` | `{ roomId }` | Salir de sala |
| `room:messages` | `{ roomId, limit?, before? }` | Obtener mensajes |
| `typing:start` | `{ roomId }` | Iniciar indicador de escritura |
| `typing:stop` | `{ roomId }` | Detener indicador de escritura |

### Server → Client Events

| Evento | Payload | Descripción |
|--------|---------|-------------|
| `connected` | `{ userId, roomCount }` | Conexión exitosa |
| `message:new` | `IChatMessage` | Nuevo mensaje recibido |
| `message:updated` | `IChatMessage` | Mensaje editado |
| `message:deleted` | `{ messageId, roomId }` | Mensaje eliminado |
| `participant:joined` | `{ roomId, participant }` | Participante se unió |
| `participant:left` | `{ roomId, userId }` | Participante salió |
| `typing:start` | `ITypingIndicator` | Usuario escribiendo |
| `typing:stop` | `{ roomId, userId }` | Usuario dejó de escribir |
| `read:receipt` | `IReadReceipt` | Confirmación de lectura |

### Formato de Respuesta WebSocket

```typescript
interface WsResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}
```

---

## Eventos del Dominio

### Room Events

| Evento | Descripción |
|--------|-------------|
| `chat.room.created` | Sala creada |
| `chat.room.updated` | Sala actualizada |
| `chat.room.deleted` | Sala eliminada |

### Message Events

| Evento | Descripción |
|--------|-------------|
| `chat.message.sent` | Mensaje enviado |
| `chat.message.updated` | Mensaje editado |
| `chat.message.deleted` | Mensaje eliminado |
| `chat.message.reaction.added` | Reacción agregada |
| `chat.message.reaction.removed` | Reacción eliminada |
| `chat.message.read` | Mensaje marcado como leído |

### Participant Events

| Evento | Descripción |
|--------|-------------|
| `chat.participant.joined` | Participante se unió |
| `chat.participant.left` | Participante salió |
| `chat.participant.updated` | Participante actualizado |

### Typing Events

| Evento | Descripción |
|--------|-------------|
| `chat.typing.started` | Usuario empezó a escribir |
| `chat.typing.stopped` | Usuario dejó de escribir |

---

## Ejemplos de Uso

### REST API

#### Crear Sala de Grupo

```bash
curl -X POST http://localhost:3000/chat/rooms \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "name": "Fans de The Last of Us",
    "description": "Discusión sobre la serie",
    "type": "group",
    "participantIds": ["user-uuid-1", "user-uuid-2"],
    "settings": {
      "isPublic": false,
      "allowReactions": true,
      "maxParticipants": 500
    }
  }'
```

#### Enviar Mensaje

```bash
curl -X POST http://localhost:3000/chat/rooms/{roomId}/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "¡Hola a todos! ¿Qué les pareció el último episodio?",
    "type": "text"
  }'
```

#### Enviar Mensaje con Adjunto

```bash
curl -X POST http://localhost:3000/chat/rooms/{roomId}/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "Miren esta captura de pantalla",
    "type": "image",
    "attachments": [{
      "type": "image",
      "url": "https://storage.example.com/images/screenshot.jpg",
      "filename": "screenshot.jpg",
      "mimeType": "image/jpeg",
      "size": 256000,
      "width": 1920,
      "height": 1080
    }]
  }'
```

#### Obtener Mensajes (Paginado)

```bash
curl -X GET "http://localhost:3000/chat/rooms/{roomId}/messages?limit=50&before={lastMessageId}" \
  -H "Authorization: Bearer {token}"
```

#### Responder a un Mensaje

```bash
curl -X POST http://localhost:3000/chat/rooms/{roomId}/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "content": "¡Totalmente de acuerdo!",
    "replyToId": "message-uuid-to-reply"
  }'
```

#### Agregar Reacción

```bash
curl -X POST http://localhost:3000/chat/messages/{messageId}/reactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "emoji": "👍"
  }'
```

#### Iniciar Chat Directo

```bash
curl -X POST http://localhost:3000/chat/direct/{otherUserId} \
  -H "Authorization: Bearer {token}"
```

#### Agregar Participante a Sala

```bash
curl -X POST http://localhost:3000/chat/rooms/{roomId}/participants \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "userId": "new-user-uuid",
    "role": "member"
  }'
```

#### Promover a Moderador

```bash
curl -X PUT http://localhost:3000/chat/rooms/{roomId}/participants/{userId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "role": "moderator"
  }'
```

#### Banear Usuario

```bash
curl -X PUT http://localhost:3000/chat/rooms/{roomId}/participants/{userId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "isBanned": true
  }'
```

### WebSocket Client (JavaScript)

#### Conectar y Autenticar

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000/chat', {
  auth: {
    token: 'your-jwt-token',
    userId: 'your-user-id'
  }
});

socket.on('connected', (data) => {
  console.log('Conectado al chat:', data);
  // { userId: 'xxx', roomCount: 5 }
});

socket.on('connect_error', (error) => {
  console.error('Error de conexión:', error);
});
```

#### Enviar Mensaje

```javascript
socket.emit('message:send', {
  roomId: 'room-uuid',
  content: 'Hola desde WebSocket!',
  type: 'text'
}, (response) => {
  if (response.success) {
    console.log('Mensaje enviado:', response.data);
  } else {
    console.error('Error:', response.error);
  }
});
```

#### Escuchar Mensajes

```javascript
socket.on('message:new', (message) => {
  console.log('Nuevo mensaje:', message);
  // Actualizar UI
});

socket.on('message:updated', (message) => {
  console.log('Mensaje editado:', message);
});

socket.on('message:deleted', ({ messageId, roomId }) => {
  console.log(`Mensaje ${messageId} eliminado en sala ${roomId}`);
});
```

#### Indicador de Escritura

```javascript
// Iniciar typing
socket.emit('typing:start', { roomId: 'room-uuid' });

// Escuchar typing de otros
socket.on('typing:start', (indicator) => {
  console.log(`${indicator.userName} está escribiendo...`);
});

socket.on('typing:stop', ({ roomId, userId }) => {
  console.log(`Usuario ${userId} dejó de escribir`);
});
```

#### Marcar como Leído

```javascript
socket.emit('message:read', {
  roomId: 'room-uuid',
  messageId: 'last-seen-message-id'
}, (response) => {
  if (response.success) {
    console.log('Marcado como leído');
  }
});

// Escuchar confirmaciones de lectura
socket.on('read:receipt', (receipt) => {
  console.log(`${receipt.userId} leyó hasta ${receipt.messageId}`);
});
```

#### Reacciones

```javascript
// Agregar reacción
socket.emit('message:reaction:add', {
  messageId: 'message-uuid',
  emoji: '❤️'
});

// Quitar reacción
socket.emit('message:reaction:remove', {
  messageId: 'message-uuid',
  emoji: '❤️'
});
```

#### Unirse/Salir de Sala

```javascript
// Unirse
socket.emit('room:join', { roomId: 'room-uuid' }, (response) => {
  if (response.success) {
    console.log('Unido a sala:', response.data.room);
  }
});

// Salir
socket.emit('room:leave', { roomId: 'room-uuid' });

// Escuchar eventos de participantes
socket.on('participant:joined', ({ roomId, participant }) => {
  console.log(`${participant.userId} se unió a la sala`);
});

socket.on('participant:left', ({ roomId, userId }) => {
  console.log(`${userId} salió de la sala`);
});
```

#### Cargar Historial de Mensajes

```javascript
socket.emit('room:messages', {
  roomId: 'room-uuid',
  limit: 50,
  before: 'oldest-message-id' // Para paginación
}, (response) => {
  if (response.success) {
    const messages = response.data;
    console.log('Mensajes cargados:', messages.length);
  }
});
```

---

## Diagrama de Flujo

### Flujo de Mensajería en Tiempo Real

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CHAT EN TIEMPO REAL                                │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐         WebSocket          ┌──────────────────┐
│   Cliente A  │◄──────────────────────────►│   Chat Gateway   │
│  (Browser)   │                            │   (Socket.IO)    │
└──────────────┘                            └────────┬─────────┘
       │                                             │
       │  1. Conectar con JWT                        │
       ├────────────────────────────────────────────►│
       │                                             │
       │  2. Auto-join a salas del usuario           │
       │◄────────────────────────────────────────────┤
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │   Chat Service   │
       │                                    │  (In-Memory/     │
       │                                    │   Redis)         │
       │                                    └────────┬─────────┘
       │                                             │
       │  3. Enviar mensaje                          │
       ├────────────────────────────────────────────►│
       │     message:send                            │
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │  Validaciones    │
       │                                    │  - Participante  │
       │                                    │  - No baneado    │
       │                                    │  - Permisos      │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ Guardar Mensaje  │
       │                                    │ Actualizar Room  │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │  Event Emitter   │
       │                                    │ chat.message.sent│
       │                                    └────────┬─────────┘
       │                                             │
       │  4. Broadcast a sala                        │
       │◄────────────────────────────────────────────┤
       │     message:new                             │
       │                                             │
┌──────▼───────┐                                     │
│   Cliente B  │◄────────────────────────────────────┤
│  (Browser)   │     message:new (broadcast)         │
└──────────────┘                                     │
                                                     │
```

### Flujo de Indicadores de Escritura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         TYPING INDICATORS                                    │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│   Cliente A  │                            │   Chat Gateway   │
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  typing:start { roomId }                    │
       ├────────────────────────────────────────────►│
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │  Guardar Timer   │
       │                                    │  (5s auto-stop)  │
       │                                    └────────┬─────────┘
       │                                             │
       │                            Broadcast a sala │
       │                            typing:start     │
       │                                             │
┌──────▼───────┐                                     │
│   Cliente B  │◄────────────────────────────────────┤
│  (Muestra:   │                                     │
│  "A está     │                                     │
│  escribiendo")│                                    │
└──────────────┘                                     │
       │                                             │
       │  [Después de 5s sin actividad]              │
       │                                             │
       │◄────────────────────────────────────────────┤
       │     typing:stop (auto)                      │
       │                                             │
```

### Flujo de Reacciones

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SISTEMA DE REACCIONES                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐                            ┌──────────────────┐
│   Usuario    │                            │   Chat Service   │
└──────┬───────┘                            └────────┬─────────┘
       │                                             │
       │  Agregar reacción 👍                        │
       ├────────────────────────────────────────────►│
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │  Buscar mensaje  │
       │                                    └────────┬─────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │ ¿Existe emoji?   │
       │                                    └────────┬─────────┘
       │                                             │
       │                              ┌──────────────┴──────────────┐
       │                              ▼                              ▼
       │                    ┌─────────────────┐          ┌─────────────────┐
       │                    │ SI: Incrementar │          │ NO: Crear nueva │
       │                    │ count y agregar │          │ reacción con    │
       │                    │ userId          │          │ count=1         │
       │                    └─────────────────┘          └─────────────────┘
       │                              │                              │
       │                              └──────────────┬───────────────┘
       │                                             │
       │                                    ┌────────▼─────────┐
       │                                    │   Emit Event     │
       │                                    │ reaction.added   │
       │                                    └────────┬─────────┘
       │                                             │
       │                            Broadcast        │
       │◄────────────────────────────────────────────┤
       │                                             │
       │  Mensaje actualizado con:                   │
       │  reactions: [                               │
       │    { emoji: "👍", count: 3,                 │
       │      userIds: ["a","b","c"] }               │
       │  ]                                          │
       │                                             │
```

### Modelo de Datos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           MODELO DE DATOS CHAT                               │
└─────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────┐          ┌────────────────────────┐
│       ChatRoom         │          │      ChatMessage       │
├────────────────────────┤          ├────────────────────────┤
│ id: string             │          │ id: string             │
│ name?: string          │  1    N  │ roomId: string         │
│ type: ChatRoomType     │◄────────►│ senderId: string       │
│ ownerId: string        │          │ content: string        │
│ settings: Settings     │          │ type: MessageType      │
│ lastMessage?: Message  │          │ status: MessageStatus  │
│ lastActivityAt: Date   │          │ replyToId?: string     │
│ isActive: boolean      │          │ attachments: []        │
│ createdAt: Date        │          │ reactions: []          │
└───────────┬────────────┘          │ mentions: []           │
            │                       │ isEdited: boolean      │
            │ 1                     │ isDeleted: boolean     │
            │                       │ createdAt: Date        │
            │ N                     └────────────────────────┘
            ▼
┌────────────────────────┐
│    ChatParticipant     │
├────────────────────────┤
│ id: string             │
│ userId: string         │◄────────── User (from user module)
│ roomId: string         │
│ role: ParticipantRole  │
│ nickname?: string      │
│ lastReadAt?: Date      │
│ unreadCount: number    │
│ isMuted: boolean       │
│ isBanned: boolean      │
│ joinedAt: Date         │
└────────────────────────┘

┌────────────────────────┐
│   IChatRoomSettings    │
├────────────────────────┤
│ isPublic: boolean      │
│ allowJoinRequests: bool│
│ slowModeSeconds: number│
│ maxParticipants: number│
│ allowReactions: boolean│
│ allowReplies: boolean  │
│ allowAttachments: bool │
│ allowedTypes: string[] │
│ maxAttachmentSize: num │
│ messageRetentionDays   │
│ onlyAdminsCanPost: bool│
└────────────────────────┘

```

### Permisos por Rol

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         MATRIZ DE PERMISOS POR ROL                           │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┬────────┬────────┬───────────┬────────┐
│ Acción              │ OWNER  │ ADMIN  │ MODERATOR │ MEMBER │
├─────────────────────┼────────┼────────┼───────────┼────────┤
│ Enviar mensajes     │   ✅   │   ✅   │    ✅     │   ✅   │
│ Editar propios msg  │   ✅   │   ✅   │    ✅     │   ✅   │
│ Eliminar propios msg│   ✅   │   ✅   │    ✅     │   ✅   │
│ Eliminar otros msg  │   ✅   │   ✅   │    ✅     │   ❌   │
│ Agregar reacciones  │   ✅   │   ✅   │    ✅     │   ✅   │
│ Agregar participante│   ✅   │   ✅   │    ❌     │   ❌   │
│ Remover participante│   ✅   │   ✅   │    ❌     │   ❌   │
│ Cambiar roles       │   ✅   │   ✅   │    ❌     │   ❌   │
│ Banear/silenciar    │   ✅   │   ✅   │    ✅     │   ❌   │
│ Editar config sala  │   ✅   │   ✅   │    ❌     │   ❌   │
│ Eliminar sala       │   ✅   │   ❌   │    ❌     │   ❌   │
│ Salir de sala       │   ❌   │   ✅   │    ✅     │   ✅   │
└─────────────────────┴────────┴────────┴───────────┴────────┘

Nota: El OWNER no puede salir de la sala, debe transferir 
      ownership o eliminar la sala.
```

---

## Configuración por Defecto

```typescript
const DEFAULT_ROOM_SETTINGS: IChatRoomSettings = {
  isPublic: false,
  allowJoinRequests: true,
  slowModeSeconds: 0,
  maxParticipants: 100,
  allowReactions: true,
  allowReplies: true,
  allowAttachments: true,
  allowedAttachmentTypes: [
    'image/jpeg',
    'image/png', 
    'image/gif',
    'image/webp',
    'video/mp4',
    'application/pdf',
  ],
  maxAttachmentSize: 10 * 1024 * 1024, // 10MB
  messageRetentionDays: 365,
  onlyAdminsCanPost: false,
};
```

---

## Notas Técnicas

### Almacenamiento

El módulo utiliza almacenamiento en memoria por defecto, optimizado para desarrollo. En producción se recomienda:
- **Redis**: Para caché de mensajes y estado de conexiones
- **MongoDB**: Para persistencia de mensajes históricos
- **PostgreSQL**: Ya integrado con Prisma para datos de usuarios

### WebSocket

- **Biblioteca**: Socket.IO
- **Namespace**: `/chat`
- **CORS**: Configurable via `CORS_ORIGIN`
- **Timeout de typing**: 5 segundos (auto-stop)

### Limitaciones

- Máximo 4000 caracteres por mensaje
- Máximo 10 adjuntos por mensaje
- Máximo 50 menciones por mensaje
- Máximo 10,000 participantes por sala
- Adjuntos hasta 100MB (configurable)
