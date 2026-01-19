/**
 * Service Layer para el módulo de Chat
 * Proporciona caché, WebSocket y lógica de negocio adicional
 */

import { chatApi } from './chat.api';
import {
  ChatRoomType,
  MessageType,
  MessageStatus,
  ParticipantRole,
  DEFAULT_ROOM_SETTINGS,
} from '@/types/chat.types';
import type {
  IChatRoom,
  IChatMessage,
  IChatParticipant,
  IChatRoomSettings,
  ChatStats,
  CreateRoomDto,
  CreateMessageDto,
  AddParticipantDto,
  AddReactionDto,
  UpdateRoomDto,
  UpdateMessageDto,
  UpdateParticipantDto,
  QueryRoomsDto,
  QueryMessagesDto,
  ChatStatsQueryDto,
  PaginatedRoomsResponse,
  MessagesResponse,
  ITypingIndicator,
  ServerToClientEvents,
  ClientToServerEvents,
} from '@/types/chat.types';

// =============================================================================
// Cache Configuration
// =============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

const CACHE_TTL = {
  ROOM_DETAIL: 5 * 60 * 1000,         // 5 minutos
  ROOM_LIST: 2 * 60 * 1000,           // 2 minutos
  MESSAGES: 1 * 60 * 1000,            // 1 minuto
  PARTICIPANTS: 5 * 60 * 1000,        // 5 minutos
  STATS: 5 * 60 * 1000,               // 5 minutos
};

const cache = new Map<string, CacheEntry<unknown>>();

/**
 * Helper para obtener datos de caché
 */
function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;

  if (Date.now() > entry.timestamp + entry.expiry) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}

/**
 * Helper para guardar datos en caché
 */
function setCache<T>(key: string, data: T, ttl: number): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    expiry: ttl,
  });
}

/**
 * Invalidar caché por patrón
 */
function invalidateCache(pattern: string): void {
  const keys = Array.from(cache.keys());
  keys.forEach((key) => {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  });
}

// =============================================================================
// WebSocket Manager (singleton para la conexión)
// =============================================================================

type MessageHandler = (message: IChatMessage) => void;
type TypingHandler = (indicator: ITypingIndicator) => void;
type ParticipantHandler = (data: { roomId: string; participant?: IChatParticipant; odot?: string }) => void;

interface WebSocketManager {
  socket: unknown | null;
  isConnected: boolean;
  handlers: {
    onMessage: MessageHandler[];
    onMessageUpdated: MessageHandler[];
    onMessageDeleted: ((data: { messageId: string; roomId: string }) => void)[];
    onTypingStart: TypingHandler[];
    onTypingStop: ((data: { roomId: string; odot: string }) => void)[];
    onParticipantJoined: ParticipantHandler[];
    onParticipantLeft: ParticipantHandler[];
  };
}

const wsManager: WebSocketManager = {
  socket: null,
  isConnected: false,
  handlers: {
    onMessage: [],
    onMessageUpdated: [],
    onMessageDeleted: [],
    onTypingStart: [],
    onTypingStop: [],
    onParticipantJoined: [],
    onParticipantLeft: [],
  },
};

// =============================================================================
// Chat Service
// =============================================================================

export const chatService = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Configurar token de autenticación
   */
  setAuthToken(token: string) {
    chatApi.setAuthToken(token);
  },

  /**
   * Limpiar toda la caché
   */
  clearCache(): void {
    cache.clear();
  },

  /**
   * Invalidar caché de salas
   */
  invalidateRoomCache(): void {
    invalidateCache('room');
  },

  /**
   * Invalidar caché de mensajes
   */
  invalidateMessageCache(roomId?: string): void {
    if (roomId) {
      invalidateCache(`messages_${roomId}`);
    } else {
      invalidateCache('messages');
    }
  },

  // ===========================================================================
  // ROOMS - Salas de Chat
  // ===========================================================================

  /**
   * Crear nueva sala de chat
   */
  async createRoom(data: CreateRoomDto): Promise<IChatRoom> {
    const result = await chatApi.createRoom(data);
    invalidateCache('room_list');
    return result;
  },

  /**
   * Obtener salas del usuario con caché
   */
  async getRooms(params?: QueryRoomsDto): Promise<PaginatedRoomsResponse> {
    const cacheKey = `room_list_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedRoomsResponse>(cacheKey);
    if (cached) return cached;

    const result = await chatApi.getRooms(params);
    setCache(cacheKey, result, CACHE_TTL.ROOM_LIST);
    return result;
  },

  /**
   * Obtener sala por ID con caché
   */
  async getRoomById(roomId: string): Promise<IChatRoom> {
    const cacheKey = `room_detail_${roomId}`;
    const cached = getCached<IChatRoom>(cacheKey);
    if (cached) return cached;

    const result = await chatApi.getRoomById(roomId);
    setCache(cacheKey, result, CACHE_TTL.ROOM_DETAIL);
    return result;
  },

  /**
   * Actualizar sala
   */
  async updateRoom(roomId: string, data: UpdateRoomDto): Promise<IChatRoom> {
    const result = await chatApi.updateRoom(roomId, data);
    cache.delete(`room_detail_${roomId}`);
    invalidateCache('room_list');
    setCache(`room_detail_${roomId}`, result, CACHE_TTL.ROOM_DETAIL);
    return result;
  },

  /**
   * Eliminar sala
   */
  async deleteRoom(roomId: string): Promise<void> {
    await chatApi.deleteRoom(roomId);
    cache.delete(`room_detail_${roomId}`);
    invalidateCache('room_list');
    invalidateCache(`messages_${roomId}`);
    invalidateCache(`participants_${roomId}`);
  },

  /**
   * Iniciar o obtener chat directo
   */
  async getOrCreateDirectChat(userId: string): Promise<IChatRoom> {
    const result = await chatApi.getOrCreateDirectChat(userId);
    invalidateCache('room_list');
    return result;
  },

  // ===========================================================================
  // MESSAGES - Mensajes
  // ===========================================================================

  /**
   * Enviar mensaje
   */
  async sendMessage(roomId: string, data: Omit<CreateMessageDto, 'roomId'>): Promise<IChatMessage> {
    const result = await chatApi.sendMessage(roomId, data);
    invalidateCache(`messages_${roomId}`);
    cache.delete(`room_detail_${roomId}`);
    return result;
  },

  /**
   * Obtener mensajes con caché
   */
  async getMessages(roomId: string, params?: QueryMessagesDto): Promise<MessagesResponse> {
    const cacheKey = `messages_${roomId}_${JSON.stringify(params || {})}`;
    const cached = getCached<MessagesResponse>(cacheKey);
    if (cached) return cached;

    const result = await chatApi.getMessages(roomId, params);
    setCache(cacheKey, result, CACHE_TTL.MESSAGES);
    return result;
  },

  /**
   * Editar mensaje
   */
  async updateMessage(messageId: string, data: UpdateMessageDto): Promise<IChatMessage> {
    const result = await chatApi.updateMessage(messageId, data);
    invalidateCache('messages_');
    return result;
  },

  /**
   * Eliminar mensaje
   */
  async deleteMessage(messageId: string): Promise<void> {
    await chatApi.deleteMessage(messageId);
    invalidateCache('messages_');
  },

  // ===========================================================================
  // PARTICIPANTS - Participantes
  // ===========================================================================

  /**
   * Agregar participante
   */
  async addParticipant(roomId: string, data: AddParticipantDto): Promise<IChatParticipant> {
    const result = await chatApi.addParticipant(roomId, data);
    cache.delete(`room_detail_${roomId}`);
    cache.delete(`participants_${roomId}`);
    return result;
  },

  /**
   * Actualizar participante
   */
  async updateParticipant(roomId: string, odot: string, data: UpdateParticipantDto): Promise<IChatParticipant> {
    const result = await chatApi.updateParticipant(roomId, odot, data);
    cache.delete(`participants_${roomId}`);
    return result;
  },

  /**
   * Remover participante
   */
  async removeParticipant(roomId: string, odot: string): Promise<void> {
    await chatApi.removeParticipant(roomId, odot);
    cache.delete(`room_detail_${roomId}`);
    cache.delete(`participants_${roomId}`);
  },

  /**
   * Obtener participantes con caché
   */
  async getParticipants(roomId: string): Promise<IChatParticipant[]> {
    const cacheKey = `participants_${roomId}`;
    const cached = getCached<IChatParticipant[]>(cacheKey);
    if (cached) return cached;

    const result = await chatApi.getParticipants(roomId);
    setCache(cacheKey, result, CACHE_TTL.PARTICIPANTS);
    return result;
  },

  // ===========================================================================
  // REACTIONS - Reacciones
  // ===========================================================================

  /**
   * Agregar reacción
   */
  async addReaction(messageId: string, emoji: string): Promise<IChatMessage> {
    return chatApi.addReaction(messageId, { emoji });
  },

  /**
   * Quitar reacción
   */
  async removeReaction(messageId: string, emoji: string): Promise<IChatMessage> {
    return chatApi.removeReaction(messageId, emoji);
  },

  // ===========================================================================
  // READ RECEIPTS - Confirmaciones de Lectura
  // ===========================================================================

  /**
   * Marcar como leído
   */
  async markAsRead(roomId: string, messageId: string): Promise<void> {
    await chatApi.markAsRead(roomId, messageId);
    cache.delete(`room_detail_${roomId}`);
  },

  // ===========================================================================
  // ADMIN
  // ===========================================================================

  /**
   * Obtener estadísticas con caché
   */
  async getStats(params?: ChatStatsQueryDto): Promise<ChatStats> {
    const cacheKey = `chat_stats_${JSON.stringify(params || {})}`;
    const cached = getCached<ChatStats>(cacheKey);
    if (cached) return cached;

    const result = await chatApi.getStats(params);
    setCache(cacheKey, result, CACHE_TTL.STATS);
    return result;
  },

  /**
   * Obtener todas las salas (Admin)
   */
  async getAllRooms(params?: QueryRoomsDto): Promise<PaginatedRoomsResponse> {
    return chatApi.getAllRooms(params);
  },

  /**
   * Eliminar sala (Admin)
   */
  async adminDeleteRoom(roomId: string): Promise<void> {
    await chatApi.adminDeleteRoom(roomId);
    cache.delete(`room_detail_${roomId}`);
    invalidateCache('room_list');
  },

  /**
   * Eliminar mensaje (Admin)
   */
  async adminDeleteMessage(messageId: string): Promise<void> {
    await chatApi.adminDeleteMessage(messageId);
    invalidateCache('messages_');
  },

  /**
   * Banear usuario
   */
  async banUser(roomId: string, odot: string, bannedUntil?: string): Promise<IChatParticipant> {
    const result = await chatApi.banUser(roomId, odot, bannedUntil);
    cache.delete(`participants_${roomId}`);
    return result;
  },

  /**
   * Desbanear usuario
   */
  async unbanUser(roomId: string, odot: string): Promise<IChatParticipant> {
    const result = await chatApi.unbanUser(roomId, odot);
    cache.delete(`participants_${roomId}`);
    return result;
  },

  // ===========================================================================
  // UTILIDADES
  // ===========================================================================

  /**
   * Formatear tipo de sala
   */
  formatRoomType(type: ChatRoomType): { label: string; icon: string } {
    const typeMap: Record<ChatRoomType, { label: string; icon: string }> = {
      [ChatRoomType.DIRECT]: { label: 'Mensaje directo', icon: '💬' },
      [ChatRoomType.GROUP]: { label: 'Grupo', icon: '👥' },
      [ChatRoomType.CHANNEL]: { label: 'Canal', icon: '📢' },
      [ChatRoomType.STREAM]: { label: 'Chat en vivo', icon: '🔴' },
    };
    return typeMap[type] || { label: type, icon: '💬' };
  },

  /**
   * Formatear tipo de mensaje
   */
  formatMessageType(type: MessageType): string {
    const typeMap: Record<MessageType, string> = {
      [MessageType.TEXT]: 'Texto',
      [MessageType.IMAGE]: 'Imagen',
      [MessageType.VIDEO]: 'Video',
      [MessageType.FILE]: 'Archivo',
      [MessageType.SYSTEM]: 'Sistema',
      [MessageType.EMOJI]: 'Emoji',
      [MessageType.REPLY]: 'Respuesta',
      [MessageType.AUDIO]: 'Audio',
    };
    return typeMap[type] || type;
  },

  /**
   * Formatear estado de mensaje
   */
  formatMessageStatus(status: MessageStatus): { label: string; icon: string } {
    const statusMap: Record<MessageStatus, { label: string; icon: string }> = {
      [MessageStatus.SENT]: { label: 'Enviado', icon: '✓' },
      [MessageStatus.DELIVERED]: { label: 'Entregado', icon: '✓✓' },
      [MessageStatus.READ]: { label: 'Leído', icon: '✓✓' },
      [MessageStatus.DELETED]: { label: 'Eliminado', icon: '🗑️' },
    };
    return statusMap[status] || { label: status, icon: '' };
  },

  /**
   * Formatear rol de participante
   */
  formatParticipantRole(role: ParticipantRole): { label: string; color: string; icon: string } {
    const roleMap: Record<ParticipantRole, { label: string; color: string; icon: string }> = {
      [ParticipantRole.OWNER]: { label: 'Propietario', color: 'text-yellow-400', icon: '👑' },
      [ParticipantRole.ADMIN]: { label: 'Admin', color: 'text-red-400', icon: '⭐' },
      [ParticipantRole.MODERATOR]: { label: 'Moderador', color: 'text-blue-400', icon: '🛡️' },
      [ParticipantRole.MEMBER]: { label: 'Miembro', color: 'text-gray-400', icon: '👤' },
    };
    return roleMap[role] || { label: role, color: 'text-gray-400', icon: '👤' };
  },

  /**
   * Verificar si usuario puede enviar mensajes
   */
  canSendMessages(participant: IChatParticipant, settings: IChatRoomSettings): boolean {
    if (participant.isBanned) return false;
    if (participant.isMuted) {
      if (participant.mutedUntil) {
        const muteEnd = new Date(participant.mutedUntil);
        if (muteEnd > new Date()) return false;
      } else {
        return false;
      }
    }
    if (settings.onlyAdminsCanPost) {
      return [ParticipantRole.OWNER, ParticipantRole.ADMIN].includes(participant.role);
    }
    return true;
  },

  /**
   * Verificar si usuario puede moderar
   */
  canModerate(role: ParticipantRole): boolean {
    return [ParticipantRole.OWNER, ParticipantRole.ADMIN, ParticipantRole.MODERATOR].includes(role);
  },

  /**
   * Verificar si usuario puede administrar sala
   */
  canAdminRoom(role: ParticipantRole): boolean {
    return [ParticipantRole.OWNER, ParticipantRole.ADMIN].includes(role);
  },

  /**
   * Obtener configuración por defecto
   */
  getDefaultSettings(): IChatRoomSettings {
    return { ...DEFAULT_ROOM_SETTINGS };
  },

  /**
   * Formatear tiempo relativo
   */
  formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) return 'Ahora';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;

    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  },

  /**
   * Generar nombre de sala para chat directo
   */
  getDirectChatDisplayName(room: IChatRoom, currentUserId: string): string {
    if (room.type !== ChatRoomType.DIRECT) return room.name || 'Chat';

    const otherParticipant = room.participants.find((p) => p.odot !== currentUserId);
    return otherParticipant?.user?.displayName || otherParticipant?.user?.username || 'Usuario';
  },

  /**
   * Obtener avatar para chat directo
   */
  getDirectChatAvatar(room: IChatRoom, currentUserId: string): string | undefined {
    if (room.type !== ChatRoomType.DIRECT) return room.avatarUrl;

    const otherParticipant = room.participants.find((p) => p.odot !== currentUserId);
    return otherParticipant?.user?.avatarUrl;
  },

  /**
   * Verificar si el mensaje contiene menciones del usuario
   */
  hasMentionForUser(message: IChatMessage, odot: string): boolean {
    return message.mentions?.includes(odot) || false;
  },

  /**
   * Extraer menciones del contenido del mensaje
   */
  extractMentions(content: string): string[] {
    const mentionRegex = /@\[([^\]]+)\]\(([^)]+)\)/g;
    const mentions: string[] = [];
    let match;
    while ((match = mentionRegex.exec(content)) !== null) {
      mentions.push(match[2]); // El ID del usuario
    }
    return mentions;
  },

  // ===========================================================================
  // WebSocket Event Handlers Registry
  // ===========================================================================

  /**
   * Registrar handler para nuevos mensajes
   */
  onMessage(handler: MessageHandler): () => void {
    wsManager.handlers.onMessage.push(handler);
    return () => {
      wsManager.handlers.onMessage = wsManager.handlers.onMessage.filter((h) => h !== handler);
    };
  },

  /**
   * Registrar handler para mensajes actualizados
   */
  onMessageUpdated(handler: MessageHandler): () => void {
    wsManager.handlers.onMessageUpdated.push(handler);
    return () => {
      wsManager.handlers.onMessageUpdated = wsManager.handlers.onMessageUpdated.filter((h) => h !== handler);
    };
  },

  /**
   * Registrar handler para mensajes eliminados
   */
  onMessageDeleted(handler: (data: { messageId: string; roomId: string }) => void): () => void {
    wsManager.handlers.onMessageDeleted.push(handler);
    return () => {
      wsManager.handlers.onMessageDeleted = wsManager.handlers.onMessageDeleted.filter((h) => h !== handler);
    };
  },

  /**
   * Registrar handler para typing start
   */
  onTypingStart(handler: TypingHandler): () => void {
    wsManager.handlers.onTypingStart.push(handler);
    return () => {
      wsManager.handlers.onTypingStart = wsManager.handlers.onTypingStart.filter((h) => h !== handler);
    };
  },

  /**
   * Registrar handler para typing stop
   */
  onTypingStop(handler: (data: { roomId: string; odot: string }) => void): () => void {
    wsManager.handlers.onTypingStop.push(handler);
    return () => {
      wsManager.handlers.onTypingStop = wsManager.handlers.onTypingStop.filter((h) => h !== handler);
    };
  },
};

export default chatService;
