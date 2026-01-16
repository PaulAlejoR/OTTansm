/**
 * Tipos para el módulo de Contenido (Videos, Streams, Canales, Categorías, Playlists)
 */

// ============ ENUMS ============

export enum ContentStatus {
  DRAFT = 'draft',
  PROCESSING = 'processing',
  PUBLISHED = 'published',
  UNPUBLISHED = 'unpublished',
  ARCHIVED = 'archived',
  DELETED = 'deleted',
}

export enum ContentVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  UNLISTED = 'unlisted',
  SUBSCRIBERS_ONLY = 'subscribers_only',
}

export enum StreamStatus {
  OFFLINE = 'offline',
  LIVE = 'live',
  STARTING = 'starting',
  ENDING = 'ending',
  SCHEDULED = 'scheduled',
}

export enum VideoQuality {
  SD_480 = '480p',
  HD_720 = '720p',
  FHD_1080 = '1080p',
  QHD_1440 = '1440p',
  UHD_4K = '4k',
}

export enum VideoStatus {
  DRAFT = 'draft',
  PROCESSING = 'processing',
  PUBLISHED = 'published',
  UNPUBLISHED = 'unpublished',
  DELETED = 'deleted',
}

export enum ChannelStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
}

// ============ INTERFACES ============

/**
 * Video
 */
export interface Video {
  id: string;
  title: string;
  description?: string;
  slug: string;
  thumbnail: string;
  url: string;
  duration: number; // en segundos
  status: ContentStatus;
  visibility: ContentVisibility;
  channelId: string;
  channelName: string;
  categoryId: string;
  categoryName: string;
  tags: string[];
  viewCount: number;
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  qualities: VideoQuality[];
  isMonetized: boolean;
  isFeatured: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Stream
 */
export interface Stream {
  id: string;
  title: string;
  description?: string;
  thumbnail: string;
  streamKey: string;
  rtmpUrl: string;
  playbackUrl?: string;
  status: StreamStatus;
  visibility: ContentVisibility;
  channelId: string;
  channelName: string;
  categoryId: string;
  categoryName: string;
  tags: string[];
  viewerCount: number;
  peakViewerCount: number;
  chatEnabled: boolean;
  recordingEnabled: boolean;
  isMonetized: boolean;
  startedAt?: string;
  scheduledAt?: string;
  endedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Canal
 */
export interface Channel {
  id: string;
  name: string;
  handle: string;
  description?: string;
  avatar: string;
  banner?: string;
  ownerId: string;
  ownerName: string;
  subscriberCount: number;
  videoCount: number;
  totalViews: number;
  isVerified: boolean;
  isPartner: boolean;
  isLive: boolean;
  currentStreamId?: string;
  bio?: string;
  website?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
    website?: string;
  };
  createdAt: string;
  updatedAt: string;
}

/**
 * Categoría
 */
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  thumbnail?: string;
  parentId?: string;
  parentName?: string;
  videoCount: number;
  streamCount: number;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Playlist
 */
export interface Playlist {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  channelId: string;
  channelName: string;
  visibility: ContentVisibility;
  videoCount: number;
  totalDuration: number;
  viewCount: number;
  isOfficial: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Estadísticas de Contenido
 */
export interface ContentStats {
  totalVideos: number;
  publishedVideos: number;
  processingVideos: number;
  draftVideos: number;
  totalStreams: number;
  activeStreams: number;
  scheduledStreams: number;
  totalChannels: number;
  verifiedChannels: number;
  totalCategories: number;
  activeCategories: number;
  totalPlaylists: number;
  totalViews: number;
  totalWatchTime: number; // en segundos
  trends: {
    videosThisWeek: number;
    videosLastWeek: number;
    viewsThisWeek: number;
    viewsLastWeek: number;
  };
}

// ============ DTOs ============

export interface VideoQueryDto {
  page?: number;
  limit?: number;
  status?: ContentStatus;
  visibility?: ContentVisibility;
  channelId?: string;
  categoryId?: string;
  search?: string;
  tags?: string[];
  sortBy?: 'createdAt' | 'publishedAt' | 'viewCount' | 'likeCount';
  sortOrder?: 'asc' | 'desc';
}

export interface CreateVideoDto {
  title: string;
  description?: string;
  thumbnail?: string;
  channelId: string;
  categoryId: string;
  tags?: string[];
  visibility?: ContentVisibility;
  isMonetized?: boolean;
  scheduledPublishAt?: string;
}

export interface UpdateVideoDto {
  title?: string;
  description?: string;
  thumbnail?: string;
  categoryId?: string;
  tags?: string[];
  visibility?: ContentVisibility;
  status?: ContentStatus;
  isMonetized?: boolean;
  isFeatured?: boolean;
}

export interface StreamQueryDto {
  page?: number;
  limit?: number;
  status?: StreamStatus;
  visibility?: ContentVisibility;
  channelId?: string;
  categoryId?: string;
  search?: string;
}

export interface CreateStreamDto {
  title: string;
  description?: string;
  thumbnail?: string;
  channelId: string;
  categoryId: string;
  tags?: string[];
  visibility?: ContentVisibility;
  chatEnabled?: boolean;
  recordingEnabled?: boolean;
  scheduledAt?: string;
}

export interface UpdateStreamDto {
  title?: string;
  description?: string;
  thumbnail?: string;
  categoryId?: string;
  tags?: string[];
  visibility?: ContentVisibility;
  chatEnabled?: boolean;
  recordingEnabled?: boolean;
  scheduledAt?: string;
  status?: StreamStatus;
}

export interface CreateChannelDto {
  name: string;
  handle: string;
  description?: string;
  avatar?: string;
  banner?: string;
}

export interface UpdateChannelDto {
  name?: string;
  description?: string;
  avatar?: string;
  banner?: string;
  bio?: string;
  website?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
    website?: string;
  };
}

export interface ChannelQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  isVerified?: boolean;
  isPartner?: boolean;
  isLive?: boolean;
  sortBy?: 'subscriberCount' | 'videoCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface CategoryQueryDto {
  page?: number;
  limit?: number;
  parentId?: string;
  isActive?: boolean;
  search?: string;
}

export interface CreateCategoryDto {
  name: string;
  slug?: string;
  description?: string;
  icon?: string;
  thumbnail?: string;
  parentId?: string;
  order?: number;
}

export interface UpdateCategoryDto {
  name?: string;
  slug?: string;
  description?: string;
  icon?: string;
  thumbnail?: string;
  parentId?: string;
  order?: number;
  isActive?: boolean;
}

export interface CreatePlaylistDto {
  title: string;
  description?: string;
  thumbnail?: string;
  channelId: string;
  visibility?: ContentVisibility;
  videoIds?: string[];
}

export interface UpdatePlaylistDto {
  title?: string;
  description?: string;
  thumbnail?: string;
  visibility?: ContentVisibility;
}

export interface PlaylistQueryDto {
  page?: number;
  limit?: number;
  channelId?: string;
  visibility?: ContentVisibility;
  search?: string;
}

// ============ RESPONSES ============

export interface VideosResponse {
  data: Video[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface StreamsResponse {
  data: Stream[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ChannelsResponse {
  data: Channel[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CategoriesResponse {
  data: Category[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PlaylistsResponse {
  data: Playlist[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
