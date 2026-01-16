/**
 * Transcoding Feature Module
 * 
 * Provides complete transcoding functionality including:
 * - Video transcoding job management
 * - Batch processing
 * - Worker management
 * - Queue monitoring
 * - Media analysis
 */

// Types
export * from '@/types/transcoding.types';

// API
export { transcodingApi } from '@/services/transcoding/transcoding.api';

// Service
export {
  TranscodingService,
  getTranscodingService,
  createTranscodingService,
} from '@/services/transcoding/transcoding.service';

// Hooks
export {
  transcodingKeys,
  // Job queries
  useTranscodingJobs,
  useTranscodingJob,
  useJobProgress,
  // Job mutations
  useStartTranscoding,
  useCreateTranscodingJob,
  useCancelJob,
  useRetryJob,
  useDeleteJob,
  // Video
  useVideoJobs,
  useVideoTranscodingStatus,
  useCancelAllVideoJobs,
  // Analysis
  useAnalyzeMedia,
  useMediaInfo,
  // Admin - Workers
  useWorkers,
  useWorker,
  useDrainWorker,
  // Admin - Queue
  useQueueStats,
  usePauseQueue,
  useResumeQueue,
  useClearQueue,
  // Combined hooks
  useVideoTranscodingProgress,
  useTranscodingDashboard,
} from '@/hooks/useTranscoding';

// Mappers
export {
  mapTranscodingJobToCard,
  mapProgressToDisplay,
  mapVideoStatusToDisplay,
  mapWorkerToDisplay,
  mapMediaInfoToDisplay,
  mapQueueStatsToDisplay,
  formatFileSize,
  formatDuration,
  formatBitrate,
  formatBandwidth,
  formatDateTime,
  formatRelativeTime,
  getStatusColor,
  getStatusBgColor,
  statusFilterOptions,
  qualityFilterOptions,
  STATUS_LABELS,
  QUALITY_LABELS,
} from '@/services/transcoding/transcoding.mappers';
