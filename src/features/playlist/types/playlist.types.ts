// Playlist feature types

import type { Video } from '@/types/entities/video.types';
import type { User } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Playlist
export interface Playlist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  author: User;
  videoCount: number;
  totalDuration: number;
  totalViews: number;
  privacy: PlaylistPrivacy;
  category?: string;
  tags: string[];
  isCollaborative: boolean;
  allowComments: boolean;
  isShuffled: boolean;
  autoPlay: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum PlaylistPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
}

// Playlist item
export interface PlaylistItem {
  id: string;
  playlistId: string;
  video: Video;
  position: number;
  note?: string;
  addedBy: User;
  addedAt: Date;
}

// Playlist form
export interface PlaylistFormData {
  title: string;
  description?: string;
  privacy: PlaylistPrivacy;
  category?: string;
  tags?: string[];
  isCollaborative?: boolean;
  allowComments?: boolean;
  thumbnail?: File | string;
}

export interface CreatePlaylistRequest extends PlaylistFormData {
  videoIds?: string[];
}

export interface UpdatePlaylistRequest extends Partial<PlaylistFormData> {
  playlistId: string;
}

export interface DeletePlaylistRequest {
  playlistId: string;
}

// Playlist video management
export interface AddVideoToPlaylistRequest {
  playlistId: string;
  videoId: string;
  position?: number;
  note?: string;
}

export interface RemoveVideoFromPlaylistRequest {
  playlistId: string;
  itemId: string;
}

export interface ReorderPlaylistRequest {
  playlistId: string;
  items: {
    itemId: string;
    position: number;
  }[];
}

export interface MoveVideoRequest {
  playlistId: string;
  itemId: string;
  newPosition: number;
}

// Bulk operations
export interface BulkAddVideosRequest {
  playlistId: string;
  videoIds: string[];
}

export interface BulkRemoveVideosRequest {
  playlistId: string;
  itemIds: string[];
}

// Playlist collaboration
export interface PlaylistCollaborator {
  id: string;
  playlistId: string;
  user: User;
  role: PlaylistCollaboratorRole;
  permissions: PlaylistPermission[];
  invitedAt: Date;
  joinedAt?: Date;
}

export enum PlaylistCollaboratorRole {
  OWNER = 'owner',
  EDITOR = 'editor',
  CONTRIBUTOR = 'contributor',
  VIEWER = 'viewer',
}

export enum PlaylistPermission {
  ADD_VIDEOS = 'add_videos',
  REMOVE_VIDEOS = 'remove_videos',
  REORDER_VIDEOS = 'reorder_videos',
  EDIT_PLAYLIST = 'edit_playlist',
  INVITE_COLLABORATORS = 'invite_collaborators',
  REMOVE_COLLABORATORS = 'remove_collaborators',
}

export interface InviteCollaboratorRequest {
  playlistId: string;
  email: string;
  role: PlaylistCollaboratorRole;
  permissions?: PlaylistPermission[];
}

export interface RemoveCollaboratorRequest {
  playlistId: string;
  collaboratorId: string;
}

export interface UpdateCollaboratorRequest {
  playlistId: string;
  collaboratorId: string;
  role?: PlaylistCollaboratorRole;
  permissions?: PlaylistPermission[];
}

// Playlist filters
export interface PlaylistFilter {
  authorId?: string;
  privacy?: PlaylistPrivacy[];
  category?: string;
  tags?: string[];
  isCollaborative?: boolean;
  minVideos?: number;
  maxVideos?: number;
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
  sortBy?: PlaylistSortOption;
}

export type PlaylistSortOption =
  | 'newest'
  | 'oldest'
  | 'most_videos'
  | 'most_views'
  | 'alphabetical'
  | 'recently_updated';

// Playlist analytics
export interface PlaylistAnalytics {
  playlistId: string;
  overview: PlaylistAnalyticsOverview;
  topVideos: PlaylistTopVideo[];
  engagement: PlaylistEngagement;
  traffic: PlaylistTraffic;
}

export interface PlaylistAnalyticsOverview {
  totalViews: number;
  totalWatchTime: number;
  averageViewDuration: number;
  videoCount: number;
  completionRate: number;
  uniqueViewers: number;
}

export interface PlaylistTopVideo {
  video: Video;
  views: number;
  watchTime: number;
  averagePosition: number;
  dropoffRate: number;
}

export interface PlaylistEngagement {
  likes: number;
  shares: number;
  saves: number;
  comments: number;
  averageEngagement: number;
}

export interface PlaylistTraffic {
  sources: PlaylistTrafficSource[];
  referrers: string[];
  devices: DeviceBreakdown[];
}

export interface PlaylistTrafficSource {
  source: 'direct' | 'search' | 'social' | 'embed' | 'external';
  views: number;
  percentage: number;
}

export interface DeviceBreakdown {
  device: 'desktop' | 'mobile' | 'tablet' | 'tv';
  views: number;
  percentage: number;
}

// Playlist interaction
export interface PlaylistInteraction {
  playlistId: string;
  userId: string;
  isSaved: boolean;
  isLiked: boolean;
  lastWatchedVideoId?: string;
  lastWatchedPosition?: number;
  progress: number; // 0-100 percentage
  watchedVideos: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SavePlaylistRequest {
  playlistId: string;
}

export interface UnsavePlaylistRequest {
  playlistId: string;
}

export interface LikePlaylistRequest {
  playlistId: string;
}

export interface UnlikePlaylistRequest {
  playlistId: string;
}

export interface UpdatePlaylistProgressRequest {
  playlistId: string;
  videoId: string;
  position: number;
}

// Playlist watch session
export interface PlaylistWatchSession {
  id: string;
  playlistId: string;
  userId: string;
  currentVideoId: string;
  currentPosition: number;
  isShuffled: boolean;
  autoPlay: boolean;
  repeatMode: PlaylistRepeatMode;
  startedAt: Date;
  lastActivityAt: Date;
}

export enum PlaylistRepeatMode {
  OFF = 'off',
  ALL = 'all',
  ONE = 'one',
}

export interface StartPlaylistSessionRequest {
  playlistId: string;
  videoId?: string;
  isShuffled?: boolean;
  autoPlay?: boolean;
  repeatMode?: PlaylistRepeatMode;
}

export interface UpdatePlaylistSessionRequest {
  sessionId: string;
  currentVideoId?: string;
  currentPosition?: number;
  isShuffled?: boolean;
  autoPlay?: boolean;
  repeatMode?: PlaylistRepeatMode;
}

// Playlist suggestions
export interface PlaylistSuggestion {
  playlist: Playlist;
  reason: 'based_on_history' | 'trending' | 'similar_playlists' | 'curator_pick';
  relevanceScore: number;
}

export interface GetPlaylistSuggestionsRequest {
  limit?: number;
  excludePlaylistIds?: string[];
  category?: string;
}

// Playlist export/import
export interface ExportPlaylistRequest {
  playlistId: string;
  format: 'json' | 'csv' | 'm3u' | 'xspf';
}

export interface ExportPlaylistResponse {
  downloadUrl: string;
  format: string;
  expiresAt: Date;
}

export interface ImportPlaylistRequest {
  file: File;
  format: 'json' | 'csv' | 'm3u' | 'xspf' | 'youtube';
  privacy?: PlaylistPrivacy;
}

export interface ImportPlaylistResponse {
  playlist: Playlist;
  importedCount: number;
  failedCount: number;
  errors?: string[];
}

// Playlist templates
export interface PlaylistTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: string;
  videoCount: number;
  isOfficial: boolean;
}

export interface CreateFromTemplateRequest {
  templateId: string;
  title?: string;
  privacy?: PlaylistPrivacy;
}

// API responses
export type PlaylistsResponse = PaginatedData<Playlist>;
export type PlaylistItemsResponse = PaginatedData<PlaylistItem>;
export type PlaylistCollaboratorsResponse = PaginatedData<PlaylistCollaborator>;
export type PlaylistSuggestionsResponse = PlaylistSuggestion[];
