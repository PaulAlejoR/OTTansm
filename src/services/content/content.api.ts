import {
  ContentStats,
  Video,
  Stream,
  Channel,
  Category,
  Playlist,
  VideoQueryDto,
  CreateVideoDto,
  UpdateVideoDto,
  StreamQueryDto,
  CreateStreamDto,
  ChannelQueryDto,
  CategoryQueryDto,
  CreateCategoryDto,
  PlaylistQueryDto,
  VideosResponse,
  StreamsResponse,
  ChannelsResponse,
  CategoriesResponse,
  PlaylistsResponse,
} from '@/types/content.types';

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
const buildQueryString = (params: object): string => {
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

// ============ STATS ============

/**
 * Obtiene estadísticas de contenido
 */
export const getContentStats = async (): Promise<ContentStats> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/stats`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch content stats');
  }

  return response.json();
};

// ============ VIDEOS ============

/**
 * Obtiene lista de videos con filtros
 */
export const getVideos = async (query: VideoQueryDto = {}): Promise<VideosResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/content/videos?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch videos');
  }

  return response.json();
};

/**
 * Obtiene un video por ID
 */
export const getVideoById = async (videoId: string): Promise<Video> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos/${videoId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch video');
  }

  return response.json();
};

/**
 * Crea un nuevo video
 */
export const createVideo = async (data: CreateVideoDto): Promise<Video> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create video');
  }

  return response.json();
};

/**
 * Actualiza un video
 */
export const updateVideo = async (videoId: string, data: UpdateVideoDto): Promise<Video> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos/${videoId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update video');
  }

  return response.json();
};

/**
 * Elimina un video
 */
export const deleteVideo = async (videoId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos/${videoId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete video');
  }
};

/**
 * Publica un video
 */
export const publishVideo = async (videoId: string): Promise<Video> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos/${videoId}/publish`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to publish video');
  }

  return response.json();
};

/**
 * Despublica un video
 */
export const unpublishVideo = async (videoId: string): Promise<Video> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/videos/${videoId}/unpublish`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to unpublish video');
  }

  return response.json();
};

// ============ STREAMS ============

/**
 * Obtiene lista de streams con filtros
 */
export const getStreams = async (query: StreamQueryDto = {}): Promise<StreamsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/content/streams?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch streams');
  }

  return response.json();
};

/**
 * Obtiene streams activos
 */
export const getActiveStreams = async (): Promise<Stream[]> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/streams/active`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch active streams');
  }

  return response.json();
};

/**
 * Obtiene un stream por ID
 */
export const getStreamById = async (streamId: string): Promise<Stream> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/streams/${streamId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stream');
  }

  return response.json();
};

/**
 * Crea un nuevo stream
 */
export const createStream = async (data: CreateStreamDto): Promise<Stream> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/streams`, {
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
 * Termina un stream
 */
export const endStream = async (streamId: string): Promise<Stream> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/streams/${streamId}/end`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to end stream');
  }

  return response.json();
};

// ============ CHANNELS ============

/**
 * Obtiene lista de canales con filtros
 */
export const getChannels = async (query: ChannelQueryDto = {}): Promise<ChannelsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/content/channels?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch channels');
  }

  return response.json();
};

/**
 * Obtiene un canal por ID
 */
export const getChannelById = async (channelId: string): Promise<Channel> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/channels/${channelId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch channel');
  }

  return response.json();
};

/**
 * Verifica un canal
 */
export const verifyChannel = async (channelId: string): Promise<Channel> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/channels/${channelId}/verify`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to verify channel');
  }

  return response.json();
};

// ============ CATEGORIES ============

/**
 * Obtiene lista de categorías con filtros
 */
export const getCategories = async (query: CategoryQueryDto = {}): Promise<CategoriesResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/content/categories?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }

  return response.json();
};

/**
 * Obtiene una categoría por ID
 */
export const getCategoryById = async (categoryId: string): Promise<Category> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/categories/${categoryId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch category');
  }

  return response.json();
};

/**
 * Crea una nueva categoría
 */
export const createCategory = async (data: CreateCategoryDto): Promise<Category> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/categories`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to create category');
  }

  return response.json();
};

/**
 * Actualiza una categoría
 */
export const updateCategory = async (
  categoryId: string,
  data: Partial<CreateCategoryDto>
): Promise<Category> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/categories/${categoryId}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update category');
  }

  return response.json();
};

/**
 * Elimina una categoría
 */
export const deleteCategory = async (categoryId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/categories/${categoryId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete category');
  }
};

// ============ PLAYLISTS ============

/**
 * Obtiene lista de playlists con filtros
 */
export const getPlaylists = async (query: PlaylistQueryDto = {}): Promise<PlaylistsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/content/playlists?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch playlists');
  }

  return response.json();
};

/**
 * Obtiene una playlist por ID
 */
export const getPlaylistById = async (playlistId: string): Promise<Playlist> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/playlists/${playlistId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch playlist');
  }

  return response.json();
};

/**
 * Elimina una playlist
 */
export const deletePlaylist = async (playlistId: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/admin/content/playlists/${playlistId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to delete playlist');
  }
};
