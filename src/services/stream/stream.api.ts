import {
  IStream,
  IStreamWithRelations,
  IStreamKey,
  IStreamStats,
  IStreamAnalytics,
  IStreamHealth,
  IPlatformStreamStats,
  IPaginatedStreams,
  IStreamStartResponse,
  IStreamEndResponse,
  CreateStreamDto,
  ScheduleStreamDto,
  UpdateStreamDto,
  UpdateStreamStatusDto,
  StreamQueryDto,
  RtmpValidatePayload,
  RtmpValidateResponse,
  RtmpPublishPayload,
} from '@/types/stream.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * Obtiene el token de autenticación
 */
const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

/**
 * Construye query string desde parámetros
 */
const buildQueryString = (params: Record<string, unknown>): string => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        searchParams.append(key, value.join(','));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  return searchParams.toString();
};

// ============ PUBLIC ENDPOINTS ============

/**
 * Obtiene streams con filtros
 */
export const getStreams = async (query: StreamQueryDto = {}): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/streams?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch streams');
  }

  return response.json();
};

/**
 * Obtiene streams en vivo
 */
export const getLiveStreams = async (query: Omit<StreamQueryDto, 'isLive'> = {}): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/streams/live?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch live streams');
  }

  return response.json();
};

/**
 * Obtiene streams programados
 */
export const getScheduledStreams = async (query: StreamQueryDto = {}): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/streams/scheduled?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch scheduled streams');
  }

  return response.json();
};

/**
 * Obtiene estadísticas de la plataforma
 */
export const getPlatformStreamStats = async (): Promise<IPlatformStreamStats> => {
  const response = await fetch(`${API_BASE_URL}/streams/stats/platform`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch platform stats');
  }

  return response.json();
};

/**
 * Obtiene un stream por ID
 */
export const getStreamById = async (streamId: string): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stream');
  }

  return response.json();
};

/**
 * Obtiene estadísticas de un stream
 */
export const getStreamStats = async (streamId: string): Promise<IStreamStats> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/stats`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stream stats');
  }

  return response.json();
};

/**
 * Obtiene streams de un canal
 */
export const getChannelStreams = async (
  channelId: string,
  query: StreamQueryDto = {}
): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/streams/channel/${channelId}?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch channel streams');
  }

  return response.json();
};

// ============ AUTHENTICATED ENDPOINTS ============

/**
 * Crea un nuevo stream
 */
export const createStream = async (data: CreateStreamDto): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create stream');
  }

  return response.json();
};

/**
 * Programa un stream
 */
export const scheduleStream = async (data: ScheduleStreamDto): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/schedule`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to schedule stream');
  }

  return response.json();
};

/**
 * Obtiene mis streams
 */
export const getMyStreams = async (query: StreamQueryDto = {}): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/streams/user/me?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch my streams');
  }

  return response.json();
};

/**
 * Actualiza un stream
 */
export const updateStream = async (
  streamId: string,
  data: UpdateStreamDto
): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update stream');
  }

  return response.json();
};

/**
 * Elimina un stream
 */
export const deleteStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete stream');
  }
};

// ============ STREAM KEY MANAGEMENT ============

/**
 * Genera una nueva stream key
 */
export const generateStreamKey = async (streamId: string): Promise<IStreamKey> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/key/generate`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to generate stream key');
  }

  return response.json();
};

/**
 * Obtiene la stream key
 */
export const getStreamKey = async (streamId: string): Promise<IStreamKey> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/key`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to get stream key');
  }

  return response.json();
};

/**
 * Revoca la stream key
 */
export const revokeStreamKey = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/key`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to revoke stream key');
  }
};

// ============ STREAM LIFECYCLE ============

/**
 * Inicia un stream
 */
export const startStream = async (streamId: string): Promise<IStreamStartResponse> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/start`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to start stream');
  }

  return response.json();
};

/**
 * Finaliza un stream
 */
export const endStream = async (streamId: string, reason?: string): Promise<IStreamEndResponse> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/end`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ reason }),
  });

  if (!response.ok) {
    throw new Error('Failed to end stream');
  }

  return response.json();
};

/**
 * Pausa un stream
 */
export const pauseStream = async (streamId: string): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/pause`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to pause stream');
  }

  return response.json();
};

/**
 * Reanuda un stream
 */
export const resumeStream = async (streamId: string): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/resume`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to resume stream');
  }

  return response.json();
};

// ============ INTERACTIONS ============

/**
 * Da like a un stream
 */
export const likeStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/like`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to like stream');
  }
};

/**
 * Quita like de un stream
 */
export const unlikeStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/like`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to unlike stream');
  }
};

/**
 * Da dislike a un stream
 */
export const dislikeStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/dislike`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to dislike stream');
  }
};

/**
 * Quita dislike de un stream
 */
export const undislikeStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/dislike`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to undislike stream');
  }
};

// ============ ADMIN ENDPOINTS ============

/**
 * Actualiza el estado de un stream (Admin/Moderator)
 */
export const updateStreamStatus = async (
  streamId: string,
  data: UpdateStreamStatusDto
): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update stream status');
  }

  return response.json();
};

/**
 * Elimina permanentemente un stream (Admin)
 */
export const permanentlyDeleteStream = async (streamId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/permanent`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to permanently delete stream');
  }
};

/**
 * Restaura un stream eliminado (Admin)
 */
export const restoreStream = async (streamId: string): Promise<IStreamWithRelations> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/restore`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to restore stream');
  }

  return response.json();
};

// ============ ANALYTICS ============

/**
 * Obtiene analytics de un stream
 */
export const getStreamAnalytics = async (streamId: string): Promise<IStreamAnalytics> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/analytics`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stream analytics');
  }

  return response.json();
};

/**
 * Obtiene la salud de un stream
 */
export const getStreamHealth = async (streamId: string): Promise<IStreamHealth> => {
  const response = await fetch(`${API_BASE_URL}/streams/${streamId}/health`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stream health');
  }

  return response.json();
};

// ============ ADMIN BATCH OPERATIONS ============

/**
 * Finaliza múltiples streams
 */
export const bulkEndStreams = async (
  streamIds: string[],
  reason?: string
): Promise<{ ended: number }> => {
  const response = await fetch(`${API_BASE_URL}/admin/streams/bulk-end`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ streamIds, reason }),
  });

  if (!response.ok) {
    throw new Error('Failed to end streams');
  }

  return response.json();
};

/**
 * Obtiene todos los streams para admin
 */
export const getAdminStreams = async (query: StreamQueryDto = {}): Promise<IPaginatedStreams> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/streams?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch admin streams');
  }

  return response.json();
};

// ============ RTMP CALLBACKS (Internal) ============

/**
 * Valida stream key (callback RTMP)
 */
export const validateStreamKey = async (
  data: RtmpValidatePayload
): Promise<RtmpValidateResponse> => {
  const response = await fetch(`${API_BASE_URL}/streams/rtmp/validate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to validate stream key');
  }

  return response.json();
};

/**
 * Callback de inicio de publicación RTMP
 */
export const onRtmpPublish = async (data: RtmpPublishPayload): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/rtmp/on-publish`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to process RTMP publish');
  }
};

/**
 * Callback de fin de publicación RTMP
 */
export const onRtmpUnpublish = async (data: RtmpPublishPayload): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/streams/rtmp/on-unpublish`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to process RTMP unpublish');
  }
};
