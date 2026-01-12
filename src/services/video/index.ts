/**
 * Video Services - Barrel Export
 */

export { videoApi, default as videoApiDefault } from './video.api';
export { videoService, default as videoServiceDefault } from './video.service';

// Re-export types for convenience
export type {
  Video,
  VideoSummary,
  VideoStats,
  VideoCard,
  VideoForPlayer,
  VideoFile,
  Subtitle,
  Thumbnail,
  CreateVideoDto,
  UpdateVideoDto,
  VideoQueryDto,
  RateVideoDto,
  PublishVideoDto,
  SearchVideosDto,
  TrendingVideosDto,
  PaginatedVideosResponse,
  VideoStatus,
  VideoVisibility,
  VideoQuality,
} from '@/types/video.types';
