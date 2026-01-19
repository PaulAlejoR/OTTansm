/**
 * Channel Hooks - React Query hooks para Canales
 * Gestión de estado y caché de operaciones de canales
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { channelService } from '@/services/channel/channel.service';
import {
  channelKeys,
  type ChannelQueryDto,
  type PopularChannelsQueryDto,
  type SubscriberQueryDto,
  type MySubscriptionsQueryDto,
  type CreateChannelDto,
  type UpdateChannelDto,
  type VerifyChannelDto,
  type MonetizeChannelDto,
  type SubscribeChannelDto,
  type UpdateSubscriptionDto,
} from '@/types/channel.types';

// ==========================================================================
// QUERIES - Obtener datos
// ==========================================================================

/**
 * Hook para obtener lista de canales
 */
export function useChannels(query?: ChannelQueryDto) {
  return useQuery({
    queryKey: channelKeys.list(query || {}),
    queryFn: async () => {
      const result = await channelService.getChannels(query);
      return result ?? { data: [], meta: { page: 1, limit: 10, total: 0, totalPages: 0 } };
    },
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

/**
 * Hook para obtener canales populares
 */
export function usePopularChannels(query?: PopularChannelsQueryDto) {
  return useQuery({
    queryKey: channelKeys.popular(query || {}),
    queryFn: async () => {
      const result = await channelService.getPopularChannels(query);
      return result ?? []; // Asegurar que siempre devuelva un array
    },
    staleTime: 1000 * 60 * 15, // 15 minutos
  });
}

/**
 * Hook para obtener estadísticas de canales
 */
export function useChannelStats() {
  return useQuery({
    queryKey: channelKeys.stats(),
    queryFn: async () => {
      const result = await channelService.getStats();
      return result ?? { totalChannels: 0, verifiedChannels: 0, monetizedChannels: 0, totalSubscriptions: 0 };
    },
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para obtener canal por ID
 */
export function useChannel(id: string | undefined) {
  return useQuery({
    queryKey: channelKeys.detail(id!),
    queryFn: () => channelService.getChannelById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener canal por slug
 */
export function useChannelBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: channelKeys.bySlug(slug!),
    queryFn: () => channelService.getChannelBySlug(slug!),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener mi canal
 */
export function useMyChannel() {
  return useQuery({
    queryKey: channelKeys.myChannel(),
    queryFn: () => channelService.getMyChannel(),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: false, // No reintentar si no tiene canal
  });
}

/**
 * Hook para obtener suscriptores de un canal
 */
export function useChannelSubscribers(id: string | undefined, query?: SubscriberQueryDto) {
  return useQuery({
    queryKey: channelKeys.subscribers(id!, query || {}),
    queryFn: () => channelService.getChannelSubscribers(id!, query),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener mis suscripciones
 */
export function useMySubscriptions(query?: MySubscriptionsQueryDto) {
  return useQuery({
    queryKey: channelKeys.mySubscriptions(query || {}),
    queryFn: () => channelService.getMySubscriptions(query),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener todos los canales (Admin)
 */
export function useAdminChannels(query?: ChannelQueryDto) {
  return useQuery({
    queryKey: channelKeys.adminAll(query || {}),
    queryFn: () => channelService.getAllChannels(query),
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
}

// ==========================================================================
// MUTATIONS - Modificar datos
// ==========================================================================

/**
 * Hook para crear un canal
 */
export function useCreateChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateChannelDto) => channelService.createChannel(data),
    onSuccess: () => {
      // Invalidar caché relevante
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: channelKeys.stats() });
      queryClient.invalidateQueries({ queryKey: channelKeys.myChannel() });
    },
  });
}

/**
 * Hook para actualizar un canal
 */
export function useUpdateChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateChannelDto }) =>
      channelService.updateChannel(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché del canal específico y listados
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: channelKeys.myChannel() });
    },
  });
}

/**
 * Hook para eliminar un canal
 */
export function useDeleteChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => channelService.deleteChannel(id),
    onSuccess: () => {
      // Invalidar todo el caché de canales
      queryClient.invalidateQueries({ queryKey: channelKeys.all });
    },
  });
}

/**
 * Hook para suscribirse a un canal
 */
export function useSubscribeToChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: SubscribeChannelDto }) =>
      channelService.subscribeToChannel(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché del canal y suscripciones
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.mySubscriptions({}) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
    },
  });
}

/**
 * Hook para cancelar suscripción de un canal
 */
export function useUnsubscribeFromChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => channelService.unsubscribeFromChannel(id),
    onSuccess: (_, id) => {
      // Invalidar caché del canal y suscripciones
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.mySubscriptions({}) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
    },
  });
}

/**
 * Hook para actualizar configuración de suscripción
 */
export function useUpdateSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSubscriptionDto }) =>
      channelService.updateSubscription(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché de suscripciones
      queryClient.invalidateQueries({ queryKey: channelKeys.mySubscriptions({}) });
      queryClient.invalidateQueries({ queryKey: channelKeys.subscribers(variables.id, {}) });
    },
  });
}

/**
 * Hook para verificar un canal (Admin)
 */
export function useVerifyChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: VerifyChannelDto }) =>
      channelService.verifyChannel(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché del canal y stats
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: channelKeys.stats() });
      queryClient.invalidateQueries({ queryKey: channelKeys.adminAll({}) });
    },
  });
}

/**
 * Hook para monetizar un canal (Admin)
 */
export function useMonetizeChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: MonetizeChannelDto }) =>
      channelService.monetizeChannel(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché del canal y stats
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: channelKeys.stats() });
      queryClient.invalidateQueries({ queryKey: channelKeys.adminAll({}) });
    },
  });
}

/**
 * Hook para actualizar cualquier canal (Admin)
 */
export function useUpdateChannelAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateChannelDto }) =>
      channelService.updateChannelAdmin(id, data),
    onSuccess: (_, variables) => {
      // Invalidar caché del canal específico y listados de admin
      queryClient.invalidateQueries({ queryKey: channelKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: channelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: ['adminChannels'] });
    },
  });
}

/**
 * Hook para eliminar cualquier canal (Admin)
 */
export function useDeleteChannelAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => channelService.deleteChannelAdmin(id),
    onSuccess: () => {
      // Invalidar todo el caché
      queryClient.invalidateQueries({ queryKey: channelKeys.all });
    },
  });
}

// ==========================================================================
// HOOKS COMBINADOS
// ==========================================================================

/**
 * Hook combinado para página de detalles de canal
 */
export function useChannelDetails(id: string | undefined) {
  const channelQuery = useChannel(id);
  const statsQuery = useChannelStats();

  return {
    channel: channelQuery.data,
    stats: statsQuery.data,
    isLoading: channelQuery.isLoading || statsQuery.isLoading,
    error: channelQuery.error || statsQuery.error,
  };
}

/**
 * Hook combinado para página de administración
 */
export function useChannelAdminPage(query?: ChannelQueryDto) {
  const channelsQuery = useAdminChannels(query);
  const statsQuery = useChannelStats();

  return {
    channels: channelsQuery.data,
    stats: statsQuery.data,
    isLoading: channelsQuery.isLoading || statsQuery.isLoading,
    error: channelsQuery.error || statsQuery.error,
  };
}
