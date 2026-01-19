/**
 * Tipos del módulo de Chat
 * Basado en docs/model/CHAT.md
 */

// =============================================================================
// Enums
// =============================================================================

/**
 * Tipo de sala de chat
 */
export enum ChatRoomType {
  DIRECT = 'direct',
  GROUP = 'group',
  CHANNEL = 'channel',
  STREAM = 'stream',
}

/**
 * Tipo de mensaje
 */
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  FILE = 'file',
  SYSTEM = 'system',
  EMOJI = 'emoji',
  REPLY = 'reply',
  AUDIO = 'audio',
}

/**
 * Estado del mensaje
 */
export enum MessageStatus {
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  DELETED = 'deleted',
}

/**
 * Rol del participante
 */
export enum ParticipantRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  MODERATOR = 'moderator',
  MEMBER = 'member',
}

// =============================================================================
// Interfaces - Modelos de Datos
// =============================================================================

/**
 * Configuración de sala de chat
 */
export interface IChatRoomSettings {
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

/**
 * Adjunto de mensaje
 */
export interface IMessageAttachment {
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

/**
 * Reacción a mensaje
 */
export interface IMessageReaction {
  emoji: string;
  count: number;
  userIds: string[];
}

/**
 * Participante del chat
 */
export interface IChatParticipant {
  id: string;
  odot: string;
  roomId: string;
  role: ParticipantRole;
  nickname?: string;
  lastReadAt?: string;
  lastReadMessageId?: string;
  unreadCount: number;
  isMuted: boolean;
  mutedUntil?: string;
  isBanned: boolean;
  bannedUntil?: string;
  joinedAt: string;
  // Datos del usuario expandidos
  user?: {
    id: string;
    username: string;
    displayName?: string;
    avatarUrl?: string;
  };
}

/**
 * Mensaje de chat
 */
export interface IChatMessage {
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
  editedAt?: string;
  isDeleted: boolean;
  deletedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Sala de chat
 */
export interface IChatRoom {
  id: string;
  name?: string;
  description?: string;
  type: ChatRoomType;
  avatarUrl?: string;
  ownerId: string;
  participants: IChatParticipant[];
  lastMessage?: IChatMessage;
  lastActivityAt: string;
  pinnedMessages?: string[];
  settings: IChatRoomSettings;
  metadata?: Record<string, unknown>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  // Campos calculados
  participantCount?: number;
  unreadCount?: number;
}

/**
 * Indicador de escritura
 */
export interface ITypingIndicator {
  roomId: string;
  odot: string;
  userName?: string;
  timestamp: string;
}

/**
 * Confirmación de lectura
 */
export interface IReadReceipt {
  messageId: string;
  roomId: string;
  odot: string;
  readAt: string;
}

// =============================================================================
// DTOs - Creación
// =============================================================================

/**
 * DTO para configuración de sala
 */
export interface RoomSettingsDto {
  isPublic?: boolean;
  allowJoinRequests?: boolean;
  slowModeSeconds?: number;
  maxParticipants?: number;
  allowReactions?: boolean;
  allowReplies?: boolean;
  allowAttachments?: boolean;
  allowedAttachmentTypes?: string[];
  maxAttachmentSize?: number;
  onlyAdminsCanPost?: boolean;
}

/**
 * DTO para crear sala
 */
export interface CreateRoomDto {
  name?: string;
  description?: string;
  type: ChatRoomType;
  avatarUrl?: string;
  participantIds?: string[];
  settings?: RoomSettingsDto;
}

/**
 * DTO para crear adjunto
 */
export interface CreateAttachmentDto {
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

/**
 * DTO para crear mensaje
 */
export interface CreateMessageDto {
  roomId: string;
  content: string;
  type?: MessageType;
  replyToId?: string;
  attachments?: CreateAttachmentDto[];
  mentions?: string[];
}

/**
 * DTO para agregar participante
 */
export interface AddParticipantDto {
  odot: string;
  role?: ParticipantRole;
}

/**
 * DTO para agregar reacción
 */
export interface AddReactionDto {
  emoji: string;
}

/**
 * DTO para indicador de escritura
 */
export interface TypingDto {
  roomId: string;
  isTyping: boolean;
}

/**
 * DTO para unirse a sala
 */
export interface JoinRoomDto {
  roomId: string;
}

// =============================================================================
// DTOs - Actualización
// =============================================================================

/**
 * DTO para actualizar sala
 */
export interface UpdateRoomDto {
  name?: string;
  description?: string;
  avatarUrl?: string;
  isActive?: boolean;
  settings?: RoomSettingsDto;
}

/**
 * DTO para actualizar mensaje
 */
export interface UpdateMessageDto {
  content?: string;
}

/**
 * DTO para actualizar participante
 */
export interface UpdateParticipantDto {
  role?: ParticipantRole;
  nickname?: string;
  isMuted?: boolean;
  isBanned?: boolean;
  mutedUntil?: string;
  bannedUntil?: string;
}

// =============================================================================
// DTOs - Consulta
// =============================================================================

/**
 * DTO para consultar salas
 */
export interface QueryRoomsDto {
  type?: ChatRoomType;
  isActive?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

/**
 * DTO para consultar mensajes
 */
export interface QueryMessagesDto {
  limit?: number;
  before?: string;
  after?: string;
  type?: MessageType;
}

/**
 * DTO para marcar como leído
 */
export interface MarkReadDto {
  messageId: string;
}

// =============================================================================
// Responses
// =============================================================================

/**
 * Respuesta paginada de salas
 */
export interface PaginatedRoomsResponse {
  data: IChatRoom[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/**
 * Respuesta de mensajes
 */
export interface MessagesResponse {
  data: IChatMessage[];
  hasMore: boolean;
  oldestMessageId?: string;
  newestMessageId?: string;
}

/**
 * Respuesta WebSocket
 */
export interface WsResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// =============================================================================
// WebSocket Events - Tipos
// =============================================================================

/**
 * Eventos del cliente al servidor
 */
export interface ClientToServerEvents {
  'message:send': (data: CreateMessageDto, callback: (response: WsResponse<IChatMessage>) => void) => void;
  'message:edit': (data: { messageId: string; content: string }, callback: (response: WsResponse<IChatMessage>) => void) => void;
  'message:delete': (data: { messageId: string }, callback: (response: WsResponse<void>) => void) => void;
  'message:reaction:add': (data: { messageId: string; emoji: string }) => void;
  'message:reaction:remove': (data: { messageId: string; emoji: string }) => void;
  'message:read': (data: { roomId: string; messageId: string }, callback: (response: WsResponse<void>) => void) => void;
  'room:join': (data: JoinRoomDto, callback: (response: WsResponse<{ room: IChatRoom }>) => void) => void;
  'room:leave': (data: { roomId: string }) => void;
  'room:messages': (data: { roomId: string; limit?: number; before?: string }, callback: (response: WsResponse<IChatMessage[]>) => void) => void;
  'typing:start': (data: { roomId: string }) => void;
  'typing:stop': (data: { roomId: string }) => void;
}

/**
 * Eventos del servidor al cliente
 */
export interface ServerToClientEvents {
  'connected': (data: { odot: string; roomCount: number }) => void;
  'message:new': (message: IChatMessage) => void;
  'message:updated': (message: IChatMessage) => void;
  'message:deleted': (data: { messageId: string; roomId: string }) => void;
  'participant:joined': (data: { roomId: string; participant: IChatParticipant }) => void;
  'participant:left': (data: { roomId: string; odot: string }) => void;
  'typing:start': (indicator: ITypingIndicator) => void;
  'typing:stop': (data: { roomId: string; odot: string }) => void;
  'read:receipt': (receipt: IReadReceipt) => void;
  'room:updated': (room: IChatRoom) => void;
}

// =============================================================================
// Configuración por Defecto
// =============================================================================

export const DEFAULT_ROOM_SETTINGS: IChatRoomSettings = {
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

// =============================================================================
// Estadísticas de Chat (Admin)
// =============================================================================

/**
 * Estadísticas de chat
 */
export interface ChatStats {
  totalRooms: number;
  activeRooms: number;
  totalMessages: number;
  todayMessages: number;
  totalParticipants: number;
  activeUsers: number;
  roomsByType: Record<ChatRoomType, number>;
  messagesByType: Record<MessageType, number>;
  averageMessagesPerRoom: number;
  averageParticipantsPerRoom: number;
}

/**
 * DTO para consultar estadísticas
 */
export interface ChatStatsQueryDto {
  startDate?: string;
  endDate?: string;
  roomType?: ChatRoomType;
}
