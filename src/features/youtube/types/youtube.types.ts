// YouTube integration feature types

import type { Video } from '@/types/entities/video.types';
import type { Channel as _Channel } from '@/types/entities/channel.types';

// YouTube connection
export interface YouTubeConnection {
  id: string;
  userId: string;
  channelId: string;
  youtubeChannelId: string;
  youtubeChannelName: string;
  youtubeChannelAvatar: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  scopes: string[];
  isActive: boolean;
  connectedAt: Date;
  lastSyncAt?: Date;
}

export interface ConnectYouTubeRequest {
  code: string;
  redirectUri: string;
  channelId: string;
}

export interface DisconnectYouTubeRequest {
  connectionId: string;
}

// YouTube channel data
export interface YouTubeChannelData {
  id: string;
  title: string;
  description: string;
  customUrl?: string;
  thumbnail: string;
  banner: string;
  subscriberCount: number;
  videoCount: number;
  viewCount: number;
  country?: string;
  publishedAt: Date;
}

export interface SyncYouTubeChannelRequest {
  connectionId: string;
  syncVideos?: boolean;
  syncPlaylists?: boolean;
  syncSubscribers?: boolean;
}

// YouTube video import
export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: {
    default: string;
    medium: string;
    high: string;
    standard?: string;
    maxres?: string;
  };
  channelId: string;
  channelTitle: string;
  publishedAt: Date;
  duration: string; // ISO 8601 duration
  viewCount: number;
  likeCount: number;
  commentCount: number;
  tags: string[];
  categoryId: string;
  privacy: 'public' | 'unlisted' | 'private';
  embeddable: boolean;
  licensedContent: boolean;
}

export interface ImportYouTubeVideoRequest {
  connectionId: string;
  youtubeVideoId: string;
  targetChannelId: string;
  keepMetadata?: boolean;
  downloadVideo?: boolean;
}

export interface ImportYouTubeVideoResponse {
  video: Video;
  youtubeVideo: YouTubeVideo;
  downloadStatus?: 'pending' | 'downloading' | 'processing' | 'complete' | 'failed';
  downloadProgress?: number;
}

export interface BulkImportVideosRequest {
  connectionId: string;
  youtubeVideoIds: string[];
  targetChannelId: string;
  keepMetadata?: boolean;
  downloadVideo?: boolean;
}

// YouTube playlist import
export interface YouTubePlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: {
    default: string;
    medium: string;
    high: string;
    standard?: string;
    maxres?: string;
  };
  channelId: string;
  channelTitle: string;
  publishedAt: Date;
  itemCount: number;
  privacy: 'public' | 'unlisted' | 'private';
}

export interface ImportYouTubePlaylistRequest {
  connectionId: string;
  youtubePlaylistId: string;
  targetChannelId: string;
  importVideos?: boolean;
  downloadVideos?: boolean;
}

export interface ImportYouTubePlaylistResponse {
  playlistId: string;
  youtubePlaylist: YouTubePlaylist;
  importedVideos: number;
  totalVideos: number;
  status: 'pending' | 'importing' | 'complete' | 'partial' | 'failed';
}

// YouTube sync settings
export interface YouTubeSyncSettings {
  connectionId: string;
  autoSync: boolean;
  syncInterval: number; // hours
  syncNewVideos: boolean;
  syncUpdates: boolean;
  syncDeletes: boolean;
  syncPlaylists: boolean;
  syncComments: boolean;
  lastSyncAt?: Date;
  nextSyncAt?: Date;
}

export interface UpdateSyncSettingsRequest extends Partial<YouTubeSyncSettings> {
  connectionId: string;
}

// YouTube analytics import
export interface YouTubeAnalytics {
  videoId: string;
  date: Date;
  views: number;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  watchTime: number;
  averageViewDuration: number;
  subscribersGained: number;
  subscribersLost: number;
}

export interface ImportYouTubeAnalyticsRequest {
  connectionId: string;
  youtubeVideoId?: string;
  dateFrom: Date;
  dateTo: Date;
}

// YouTube export
export interface ExportToYouTubeRequest {
  connectionId: string;
  videoId: string;
  youtubeMetadata?: YouTubeVideoMetadata;
}

export interface YouTubeVideoMetadata {
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  privacy: 'public' | 'unlisted' | 'private';
  publishAt?: Date;
  playlistId?: string;
  notifySubscribers?: boolean;
}

export interface ExportToYouTubeResponse {
  youtubeVideoId: string;
  uploadStatus: 'pending' | 'uploading' | 'processing' | 'published' | 'failed';
  progress?: number;
  url?: string;
}

// YouTube search
export interface SearchYouTubeRequest {
  query: string;
  type?: 'video' | 'channel' | 'playlist';
  maxResults?: number;
  pageToken?: string;
  order?: 'date' | 'rating' | 'relevance' | 'title' | 'viewCount';
  publishedAfter?: Date;
  publishedBefore?: Date;
  channelId?: string;
  regionCode?: string;
  language?: string;
}

export interface SearchYouTubeResponse {
  items: (YouTubeVideo | YouTubeChannelData | YouTubePlaylist)[];
  nextPageToken?: string;
  prevPageToken?: string;
  totalResults: number;
  resultsPerPage: number;
}

// YouTube categories
export interface YouTubeCategory {
  id: string;
  title: string;
  assignable: boolean;
}

// YouTube migration
export interface MigrationJob {
  id: string;
  connectionId: string;
  type: 'full_channel' | 'videos_only' | 'playlists_only' | 'selected_videos';
  status: 'pending' | 'running' | 'paused' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  totalItems: number;
  processedItems: number;
  successfulItems: number;
  failedItems: number;
  errors: MigrationError[];
  startedAt?: Date;
  completedAt?: Date;
  estimatedTimeRemaining?: number;
}

export interface MigrationError {
  itemId: string;
  itemType: 'video' | 'playlist' | 'comment';
  errorCode: string;
  errorMessage: string;
  timestamp: Date;
}

export interface CreateMigrationJobRequest {
  connectionId: string;
  type: MigrationJob['type'];
  videoIds?: string[];
  playlistIds?: string[];
  includeComments?: boolean;
  downloadVideos?: boolean;
  targetChannelId: string;
}

export interface PauseMigrationJobRequest {
  jobId: string;
}

export interface ResumeMigrationJobRequest {
  jobId: string;
}

export interface CancelMigrationJobRequest {
  jobId: string;
}

// YouTube quotas
export interface YouTubeQuota {
  connectionId: string;
  dailyLimit: number;
  used: number;
  remaining: number;
  resetsAt: Date;
}

// YouTube webhook
export interface YouTubeWebhook {
  id: string;
  connectionId: string;
  topic: 'new_video' | 'updated_video' | 'deleted_video' | 'new_comment';
  callbackUrl: string;
  secret: string;
  isActive: boolean;
  expiresAt: Date;
  createdAt: Date;
}

export interface RegisterWebhookRequest {
  connectionId: string;
  topics: YouTubeWebhook['topic'][];
}

// YouTube video download
export interface VideoDownloadJob {
  id: string;
  youtubeVideoId: string;
  videoId?: string;
  status: 'pending' | 'downloading' | 'processing' | 'complete' | 'failed';
  progress: number;
  downloadedBytes: number;
  totalBytes: number;
  quality: 'highest' | '1080p' | '720p' | '480p' | '360p';
  format: 'mp4' | 'webm' | 'mkv';
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}

export interface StartVideoDownloadRequest {
  youtubeVideoId: string;
  quality?: VideoDownloadJob['quality'];
  format?: VideoDownloadJob['format'];
  targetChannelId: string;
}

// YouTube content ID
export interface YouTubeContentID {
  videoId: string;
  youtubeVideoId?: string;
  claimStatus: 'none' | 'claimed' | 'disputed' | 'released';
  claimant?: string;
  claimDate?: Date;
  monetizationStatus: 'enabled' | 'disabled' | 'limited';
  policy?: ContentIDPolicy;
}

export interface ContentIDPolicy {
  id: string;
  name: string;
  action: 'block' | 'monetize' | 'track';
  regions?: string[];
}

export interface ContentIDClaim {
  id: string;
  videoId: string;
  claimType: 'audio' | 'video' | 'audio_video';
  asset: string;
  matchPercentage: number;
  segments: ClaimSegment[];
  status: 'active' | 'appealed' | 'resolved';
  createdAt: Date;
}

export interface ClaimSegment {
  startTime: number;
  endTime: number;
  matchType: 'exact' | 'similar';
}

export interface DisputeContentIDRequest {
  claimId: string;
  reason: string;
  evidence?: File[];
}
