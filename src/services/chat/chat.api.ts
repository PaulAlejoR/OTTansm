/**
 * API Service para el módulo de Chat
 * Basado en docs/model/CHAT.md
 */

import { apiClient } from '@/lib/api/client';
import type {
  // Interfaces
  IChatRoom,
  IChatMessage,
  IChatParticipant,
  ChatStats,
  // DTOs - Creación
  CreateRoomDto,
  CreateMessageDto,
  AddParticipantDto,
  AddReactionDto,
  // DTOs - Actualización
  UpdateRoomDto,
  UpdateMessageDto,
  UpdateParticipantDto,
  // DTOs - Consulta
  QueryRoomsDto,
  QueryMessagesDto,
  ChatStatsQueryDto,
  // Responses
  PaginatedRoomsResponse,
  MessagesResponse,
} from '@/types/chat.types';

// =============================================================================
// API Client - usar singleton con refreshTokenHandler configurado
// =============================================================================

const chatApiClient = apiClient;

/**
 * Función para obtener el token del localStorage y configurarlo
 */
function ensureAuthToken() {
  if (typeof window !== 'undefined') {
    let token = localStorage.getItem('accessToken');

    if (!token) {
      const authState = localStorage.getItem('auth-storage');
      if (authState) {
        try {
          const parsed = JSON.parse(authState);
          token = parsed?.state?.accessToken;
        } catch (error) {
          console.error('Error parsing auth token:', error);
        }
      }
    }

    if (token) {
      chatApiClient.setAuthToken(token);
    }
  }
}

// Configurar token al inicio
ensureAuthToken();

/**
 * Helper para construir query strings
 */
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

// =============================================================================
// Base URLs
// =============================================================================
const CHAT_URL = '/chat';
const ROOMS_URL = '/chat/rooms';
const MESSAGES_URL = '/chat/messages';
const ADMIN_CHAT_URL = '/admin/chat';

// =============================================================================
// API Service
// =============================================================================

export const chatApi = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Configurar token de autenticación
   */
  setAuthToken(token: string) {
    chatApiClient.setAuthToken(token);
  },

  // ===========================================================================
  // ROOMS - Salas de Chat
  // ===========================================================================

  /**
   * Crear nueva sala de chat
   */
  async createRoom(data: CreateRoomDto): Promise<IChatRoom> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatRoom>(ROOMS_URL, data);
    return response.data!;
  },

  /**
   * Obtener salas del usuario
   */
  async getRooms(params?: QueryRoomsDto): Promise<PaginatedRoomsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await chatApiClient.get<PaginatedRoomsResponse>(`${ROOMS_URL}${queryString}`);
    return response.data!;
  },

  /**
   * Obtener detalles de una sala
   */
  async getRoomById(roomId: string): Promise<IChatRoom> {
    ensureAuthToken();
    const response = await chatApiClient.get<IChatRoom>(`${ROOMS_URL}/${roomId}`);
    return response.data!;
  },

  /**
   * Actualizar configuración de sala
   */
  async updateRoom(roomId: string, data: UpdateRoomDto): Promise<IChatRoom> {
    ensureAuthToken();
    const response = await chatApiClient.put<IChatRoom>(`${ROOMS_URL}/${roomId}`, data);
    return response.data!;
  },

  /**
   * Eliminar sala
   */
  async deleteRoom(roomId: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.delete(`${ROOMS_URL}/${roomId}`);
  },

  /**
   * Iniciar o obtener chat directo
   */
  async getOrCreateDirectChat(userId: string): Promise<IChatRoom> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatRoom>(`${CHAT_URL}/direct/${userId}`, {});
    return response.data!;
  },

  // ===========================================================================
  // MESSAGES - Mensajes
  // ===========================================================================

  /**
   * Enviar mensaje
   */
  async sendMessage(roomId: string, data: Omit<CreateMessageDto, 'roomId'>): Promise<IChatMessage> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatMessage>(`${ROOMS_URL}/${roomId}/messages`, {
      ...data,
      roomId,
    });
    return response.data!;
  },

  /**
   * Obtener mensajes de una sala (paginado)
   */
  async getMessages(roomId: string, params?: QueryMessagesDto): Promise<MessagesResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await chatApiClient.get<MessagesResponse>(
      `${ROOMS_URL}/${roomId}/messages${queryString}`
    );
    return response.data!;
  },

  /**
   * Editar mensaje
   */
  async updateMessage(messageId: string, data: UpdateMessageDto): Promise<IChatMessage> {
    ensureAuthToken();
    const response = await chatApiClient.put<IChatMessage>(`${MESSAGES_URL}/${messageId}`, data);
    return response.data!;
  },

  /**
   * Eliminar mensaje
   */
  async deleteMessage(messageId: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.delete(`${MESSAGES_URL}/${messageId}`);
  },

  // ===========================================================================
  // PARTICIPANTS - Participantes
  // ===========================================================================

  /**
   * Agregar participante a sala
   */
  async addParticipant(roomId: string, data: AddParticipantDto): Promise<IChatParticipant> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatParticipant>(
      `${ROOMS_URL}/${roomId}/participants`,
      data
    );
    return response.data!;
  },

  /**
   * Actualizar participante
   */
  async updateParticipant(
    roomId: string,
    odot: string,
    data: UpdateParticipantDto
  ): Promise<IChatParticipant> {
    ensureAuthToken();
    const response = await chatApiClient.put<IChatParticipant>(
      `${ROOMS_URL}/${roomId}/participants/${odot}`,
      data
    );
    return response.data!;
  },

  /**
   * Remover participante de sala
   */
  async removeParticipant(roomId: string, odot: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.delete(`${ROOMS_URL}/${roomId}/participants/${odot}`);
  },

  /**
   * Obtener participantes de una sala
   */
  async getParticipants(roomId: string): Promise<IChatParticipant[]> {
    ensureAuthToken();
    const response = await chatApiClient.get<IChatParticipant[]>(
      `${ROOMS_URL}/${roomId}/participants`
    );
    return response.data!;
  },

  // ===========================================================================
  // REACTIONS - Reacciones
  // ===========================================================================

  /**
   * Agregar reacción a mensaje
   */
  async addReaction(messageId: string, data: AddReactionDto): Promise<IChatMessage> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatMessage>(
      `${MESSAGES_URL}/${messageId}/reactions`,
      data
    );
    return response.data!;
  },

  /**
   * Quitar reacción de mensaje
   */
  async removeReaction(messageId: string, emoji: string): Promise<IChatMessage> {
    ensureAuthToken();
    const response = await chatApiClient.delete<IChatMessage>(
      `${MESSAGES_URL}/${messageId}/reactions/${encodeURIComponent(emoji)}`
    );
    return response.data!;
  },

  // ===========================================================================
  // READ RECEIPTS - Confirmaciones de Lectura
  // ===========================================================================

  /**
   * Marcar mensajes como leídos
   */
  async markAsRead(roomId: string, messageId: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.post(`${ROOMS_URL}/${roomId}/read/${messageId}`, {});
  },

  // ===========================================================================
  // ADMIN - Estadísticas y Gestión
  // ===========================================================================

  /**
   * Obtener estadísticas de chat (Admin)
   */
  async getStats(params?: ChatStatsQueryDto): Promise<ChatStats> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await chatApiClient.get<ChatStats>(`${ADMIN_CHAT_URL}/stats${queryString}`);
    return response.data!;
  },

  /**
   * Obtener todas las salas (Admin)
   */
  async getAllRooms(params?: QueryRoomsDto): Promise<PaginatedRoomsResponse> {
    ensureAuthToken();
    const queryString = params
      ? buildQueryString(params as unknown as Record<string, unknown>)
      : '';
    const response = await chatApiClient.get<PaginatedRoomsResponse>(
      `${ADMIN_CHAT_URL}/rooms${queryString}`
    );
    return response.data!;
  },

  /**
   * Eliminar sala (Admin)
   */
  async adminDeleteRoom(roomId: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.delete(`${ADMIN_CHAT_URL}/rooms/${roomId}`);
  },

  /**
   * Eliminar mensaje (Admin)
   */
  async adminDeleteMessage(messageId: string): Promise<void> {
    ensureAuthToken();
    await chatApiClient.delete(`${ADMIN_CHAT_URL}/messages/${messageId}`);
  },

  /**
   * Banear usuario de una sala (Admin)
   */
  async banUser(roomId: string, odot: string, bannedUntil?: string): Promise<IChatParticipant> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatParticipant>(
      `${ADMIN_CHAT_URL}/rooms/${roomId}/ban/${odot}`,
      { bannedUntil }
    );
    return response.data!;
  },

  /**
   * Desbanear usuario de una sala (Admin)
   */
  async unbanUser(roomId: string, odot: string): Promise<IChatParticipant> {
    ensureAuthToken();
    const response = await chatApiClient.post<IChatParticipant>(
      `${ADMIN_CHAT_URL}/rooms/${roomId}/unban/${odot}`,
      {}
    );
    return response.data!;
  },
};

export default chatApi;
