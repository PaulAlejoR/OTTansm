/**
 * React Query Hooks para el módulo de Chat
 */

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { chatService } from '@/services/chat';
import {
  ChatRoomType,
  MessageType,
  ParticipantRole,
} from '@/types/chat.types';
import type {
  IChatRoom,
  IChatMessage,
  IChatParticipant,
  ChatStats,
  CreateRoomDto,
  CreateMessageDto,
  AddParticipantDto,
  UpdateRoomDto,
  UpdateMessageDto,
  UpdateParticipantDto,
  QueryRoomsDto,
  QueryMessagesDto,
  ChatStatsQueryDto,
  PaginatedRoomsResponse,
  MessagesResponse,
} from '@/types/chat.types';

// =============================================================================
// Query Keys
// =============================================================================

export const chatKeys = {
  all: ['chat'] as const,
  
  // Rooms
  rooms: () => [...chatKeys.all, 'rooms'] as const,
  roomList: (params?: QueryRoomsDto) => [...chatKeys.rooms(), 'list', params] as const,
  roomDetail: (roomId: string) => [...chatKeys.rooms(), 'detail', roomId] as const,
  
  // Messages
  messages: () => [...chatKeys.all, 'messages'] as const,
  messageList: (roomId: string, params?: QueryMessagesDto) => [...chatKeys.messages(), roomId, params] as const,
  
  // Participants
  participants: () => [...chatKeys.all, 'participants'] as const,
  participantList: (roomId: string) => [...chatKeys.participants(), roomId] as const,
  
  // Admin
  admin: () => [...chatKeys.all, 'admin'] as const,
  stats: (params?: ChatStatsQueryDto) => [...chatKeys.admin(), 'stats', params] as const,
  allRooms: (params?: QueryRoomsDto) => [...chatKeys.admin(), 'rooms', params] as const,
};

// =============================================================================
// ROOM HOOKS
// =============================================================================

/**
 * Hook para obtener lista de salas del usuario
 */
export function useRooms(params?: QueryRoomsDto, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: chatKeys.roomList(params),
    queryFn: () => chatService.getRooms(params),
    enabled: options?.enabled !== false,
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}

/**
 * Hook para obtener una sala por ID
 */
export function useRoom(roomId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: chatKeys.roomDetail(roomId),
    queryFn: () => chatService.getRoomById(roomId),
    enabled: !!roomId && options?.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

/**
 * Hook para crear una sala
 */
export function useCreateRoom() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateRoomDto) => chatService.createRoom(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.rooms() });
    },
  });
}

/**
 * Hook para actualizar una sala
 */
export function useUpdateRoom() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, data }: { roomId: string; data: UpdateRoomDto }) =>
      chatService.updateRoom(roomId, data),
    onSuccess: (room) => {
      queryClient.setQueryData(chatKeys.roomDetail(room.id), room);
      queryClient.invalidateQueries({ queryKey: chatKeys.roomList() });
    },
  });
}

/**
 * Hook para eliminar una sala
 */
export function useDeleteRoom() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (roomId: string) => chatService.deleteRoom(roomId),
    onSuccess: (_, roomId) => {
      queryClient.removeQueries({ queryKey: chatKeys.roomDetail(roomId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.rooms() });
    },
  });
}

/**
 * Hook para obtener o crear chat directo
 */
export function useGetOrCreateDirectChat() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (userId: string) => chatService.getOrCreateDirectChat(userId),
    onSuccess: (room) => {
      queryClient.setQueryData(chatKeys.roomDetail(room.id), room);
      queryClient.invalidateQueries({ queryKey: chatKeys.roomList() });
    },
  });
}

// =============================================================================
// MESSAGE HOOKS
// =============================================================================

/**
 * Hook para obtener mensajes de una sala (paginación infinita)
 */
export function useMessages(roomId: string, params?: Omit<QueryMessagesDto, 'before'>, options?: { enabled?: boolean }) {
  return useInfiniteQuery({
    queryKey: chatKeys.messageList(roomId, params),
    queryFn: ({ pageParam }) => chatService.getMessages(roomId, { ...params, before: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.oldestMessageId : undefined,
    getPreviousPageParam: () => undefined,
    enabled: !!roomId && options?.enabled !== false,
    staleTime: 1 * 60 * 1000, // 1 minuto
  });
}

/**
 * Hook para enviar mensaje
 */
export function useSendMessage() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, data }: { roomId: string; data: Omit<CreateMessageDto, 'roomId'> }) =>
      chatService.sendMessage(roomId, data),
    onSuccess: (message) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messageList(message.roomId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.roomDetail(message.roomId) });
    },
  });
}

/**
 * Hook para actualizar mensaje
 */
export function useUpdateMessage() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ messageId, data }: { messageId: string; data: UpdateMessageDto }) =>
      chatService.updateMessage(messageId, data),
    onSuccess: (message) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messageList(message.roomId) });
    },
  });
}

/**
 * Hook para eliminar mensaje
 */
export function useDeleteMessage() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (messageId: string) => chatService.deleteMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messages() });
    },
  });
}

// =============================================================================
// PARTICIPANT HOOKS
// =============================================================================

/**
 * Hook para obtener participantes de una sala
 */
export function useParticipants(roomId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: chatKeys.participantList(roomId),
    queryFn: () => chatService.getParticipants(roomId),
    enabled: !!roomId && options?.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

/**
 * Hook para agregar participante
 */
export function useAddParticipant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, data }: { roomId: string; data: AddParticipantDto }) =>
      chatService.addParticipant(roomId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.participantList(variables.roomId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.roomDetail(variables.roomId) });
    },
  });
}

/**
 * Hook para actualizar participante
 */
export function useUpdateParticipant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, odot, data }: { roomId: string; odot: string; data: UpdateParticipantDto }) =>
      chatService.updateParticipant(roomId, odot, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.participantList(variables.roomId) });
    },
  });
}

/**
 * Hook para remover participante
 */
export function useRemoveParticipant() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, odot }: { roomId: string; odot: string }) =>
      chatService.removeParticipant(roomId, odot),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.participantList(variables.roomId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.roomDetail(variables.roomId) });
    },
  });
}

// =============================================================================
// REACTION HOOKS
// =============================================================================

/**
 * Hook para agregar reacción
 */
export function useAddReaction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ messageId, emoji }: { messageId: string; emoji: string }) =>
      chatService.addReaction(messageId, emoji),
    onSuccess: (message) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messageList(message.roomId) });
    },
  });
}

/**
 * Hook para quitar reacción
 */
export function useRemoveReaction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ messageId, emoji }: { messageId: string; emoji: string }) =>
      chatService.removeReaction(messageId, emoji),
    onSuccess: (message) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messageList(message.roomId) });
    },
  });
}

// =============================================================================
// READ RECEIPT HOOKS
// =============================================================================

/**
 * Hook para marcar como leído
 */
export function useMarkAsRead() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, messageId }: { roomId: string; messageId: string }) =>
      chatService.markAsRead(roomId, messageId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.roomDetail(variables.roomId) });
    },
  });
}

// =============================================================================
// ADMIN HOOKS
// =============================================================================

/**
 * Hook para obtener estadísticas de chat (Admin)
 */
export function useChatStats(params?: ChatStatsQueryDto, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: chatKeys.stats(params),
    queryFn: () => chatService.getStats(params),
    enabled: options?.enabled !== false,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

/**
 * Hook para obtener todas las salas (Admin)
 */
export function useAllRooms(params?: QueryRoomsDto, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: chatKeys.allRooms(params),
    queryFn: () => chatService.getAllRooms(params),
    enabled: options?.enabled !== false,
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
}

/**
 * Hook para eliminar sala (Admin)
 */
export function useAdminDeleteRoom() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (roomId: string) => chatService.adminDeleteRoom(roomId),
    onSuccess: (_, roomId) => {
      queryClient.removeQueries({ queryKey: chatKeys.roomDetail(roomId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.admin() });
      queryClient.invalidateQueries({ queryKey: chatKeys.rooms() });
    },
  });
}

/**
 * Hook para eliminar mensaje (Admin)
 */
export function useAdminDeleteMessage() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (messageId: string) => chatService.adminDeleteMessage(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.messages() });
    },
  });
}

/**
 * Hook para banear usuario
 */
export function useBanUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, odot, bannedUntil }: { roomId: string; odot: string; bannedUntil?: string }) =>
      chatService.banUser(roomId, odot, bannedUntil),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.participantList(variables.roomId) });
    },
  });
}

/**
 * Hook para desbanear usuario
 */
export function useUnbanUser() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ roomId, odot }: { roomId: string; odot: string }) =>
      chatService.unbanUser(roomId, odot),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.participantList(variables.roomId) });
    },
  });
}

// =============================================================================
// UTILITY HOOKS
// =============================================================================

/**
 * Hook para formatear tipos de sala
 */
export function useRoomTypeFormatter() {
  return {
    formatRoomType: chatService.formatRoomType,
    formatMessageType: chatService.formatMessageType,
    formatMessageStatus: chatService.formatMessageStatus,
    formatParticipantRole: chatService.formatParticipantRole,
    formatRelativeTime: chatService.formatRelativeTime,
  };
}

/**
 * Hook para permisos de chat
 */
export function useChatPermissions(participant: IChatParticipant | null | undefined, settings?: IChatRoom['settings']) {
  const defaultSettings = chatService.getDefaultSettings();
  const roomSettings = settings || defaultSettings;

  return {
    canSendMessages: participant ? chatService.canSendMessages(participant, roomSettings) : false,
    canModerate: participant ? chatService.canModerate(participant.role) : false,
    canAdminRoom: participant ? chatService.canAdminRoom(participant.role) : false,
    isOwner: participant?.role === ParticipantRole.OWNER,
    isAdmin: participant?.role === ParticipantRole.ADMIN,
    isModerator: participant?.role === ParticipantRole.MODERATOR,
    isMember: participant?.role === ParticipantRole.MEMBER,
    isBanned: participant?.isBanned || false,
    isMuted: participant?.isMuted || false,
  };
}

/**
 * Hook para utilidades de chat directo
 */
export function useDirectChatUtils() {
  return {
    getDisplayName: chatService.getDirectChatDisplayName,
    getAvatar: chatService.getDirectChatAvatar,
  };
}

// =============================================================================
// TIPOS EXPORTADOS
// =============================================================================

export type {
  IChatRoom,
  IChatMessage,
  IChatParticipant,
  ChatStats,
  CreateRoomDto,
  CreateMessageDto,
  AddParticipantDto,
  UpdateRoomDto,
  UpdateMessageDto,
  UpdateParticipantDto,
  QueryRoomsDto,
  QueryMessagesDto,
  PaginatedRoomsResponse,
  MessagesResponse,
};

export { ChatRoomType, MessageType, ParticipantRole };
