/**
 * Transcoding Hooks Re-export
 * 
 * Re-exports all transcoding hooks from the main hooks file
 * for use in the hooks/api structure
 */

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
