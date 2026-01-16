/**
 * Transcoding Service Layer
 * Business logic wrapper for transcoding operations
 */

import {
  TranscodingStatus,
  VideoQuality,
  TranscodingPriority,
  ITranscodingJob,
  ITranscodingProgress,
  IVideoTranscodingStatus,
  IMediaInfo,
  ITranscodingWorker,
  IStartTranscodingDto,
  ICreateTranscodingJobDto,
  ITranscodingQueryDto,
  IAnalyzeMediaDto,
  IQueueStats,
  QUALITY_PRESETS,
} from '@/types/transcoding.types';

import { transcodingApi } from './transcoding.api';

// ============================================================================
// Transcoding Service Class
// ============================================================================

export class TranscodingService {
  private token?: string;
  private pollingIntervals: Map<string, NodeJS.Timeout> = new Map();

  constructor(token?: string) {
    this.token = token;
  }

  /**
   * Set authentication token
   */
  setToken(token: string): void {
    this.token = token;
  }

  /**
   * Clear authentication token
   */
  clearToken(): void {
    this.token = undefined;
  }

  // ==========================================================================
  // Job Methods
  // ==========================================================================

  /**
   * Start transcoding a video to multiple qualities
   */
  async startTranscoding(data: IStartTranscodingDto) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.startTranscoding(data, this.token);
  }

  /**
   * Start transcoding with default settings
   */
  async startDefaultTranscoding(
    videoId: string,
    inputUrl: string,
    qualities: VideoQuality[] = [VideoQuality.P1080, VideoQuality.P720, VideoQuality.P480, VideoQuality.P360]
  ) {
    return this.startTranscoding({
      videoId,
      inputUrl,
      qualities,
      generateHls: true,
      priority: TranscodingPriority.NORMAL,
    });
  }

  /**
   * Create a single transcoding job
   */
  async createJob(data: ICreateTranscodingJobDto) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.createTranscodingJob(data, this.token);
  }

  /**
   * Get all transcoding jobs with filters
   */
  async getJobs(params?: ITranscodingQueryDto) {
    return transcodingApi.getTranscodingJobs(params, this.token);
  }

  /**
   * Get a specific job by ID
   */
  async getJob(jobId: string) {
    return transcodingApi.getTranscodingJob(jobId, this.token);
  }

  /**
   * Get real-time progress for a job
   */
  async getJobProgress(jobId: string) {
    return transcodingApi.getJobProgress(jobId, this.token);
  }

  /**
   * Cancel a transcoding job
   */
  async cancelJob(jobId: string) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.cancelJob(jobId, this.token);
  }

  /**
   * Retry a failed job
   */
  async retryJob(jobId: string) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.retryJob(jobId, this.token);
  }

  /**
   * Delete a job
   */
  async deleteJob(jobId: string) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.deleteJob(jobId, this.token);
  }

  // ==========================================================================
  // Video Methods
  // ==========================================================================

  /**
   * Get all jobs for a video
   */
  async getVideoJobs(videoId: string) {
    return transcodingApi.getVideoJobs(videoId, this.token);
  }

  /**
   * Get transcoding status for a video
   */
  async getVideoStatus(videoId: string) {
    return transcodingApi.getVideoStatus(videoId, this.token);
  }

  /**
   * Cancel all jobs for a video
   */
  async cancelAllVideoJobs(videoId: string) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.cancelAllVideoJobs(videoId, this.token);
  }

  // ==========================================================================
  // Analysis Methods
  // ==========================================================================

  /**
   * Analyze a media file
   */
  async analyzeMedia(url: string) {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return transcodingApi.analyzeMedia({ url }, this.token);
  }

  /**
   * Get media info for a video
   */
  async getMediaInfo(videoId: string) {
    return transcodingApi.getMediaInfo(videoId, this.token);
  }

  /**
   * Get recommended qualities based on source video
   */
  async getRecommendedQualities(url: string): Promise<VideoQuality[]> {
    const mediaInfo = await this.analyzeMedia(url);
    
    if (mediaInfo.recommendedQualities) {
      return mediaInfo.recommendedQualities;
    }

    // Calculate based on source resolution
    const videoStream = mediaInfo.videoStreams[0];
    if (!videoStream) {
      return [VideoQuality.P720, VideoQuality.P480, VideoQuality.P360];
    }

    const sourceHeight = videoStream.height;
    const qualities: VideoQuality[] = [];

    if (sourceHeight >= 2160) qualities.push(VideoQuality.FOURK);
    if (sourceHeight >= 1440) qualities.push(VideoQuality.TWOK);
    if (sourceHeight >= 1080) qualities.push(VideoQuality.P1080);
    if (sourceHeight >= 720) qualities.push(VideoQuality.P720);
    if (sourceHeight >= 480) qualities.push(VideoQuality.P480);
    qualities.push(VideoQuality.P360);

    return qualities;
  }

  // ==========================================================================
  // Admin Methods
  // ==========================================================================

  /**
   * Get all workers
   */
  async getWorkers() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.getWorkers(this.token);
  }

  /**
   * Get a specific worker
   */
  async getWorker(workerId: string) {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.getWorker(workerId, this.token);
  }

  /**
   * Drain a worker (stop accepting new jobs)
   */
  async drainWorker(workerId: string) {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.drainWorker(workerId, this.token);
  }

  /**
   * Get queue statistics
   */
  async getQueueStats() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.getQueueStats(this.token);
  }

  /**
   * Pause the transcoding queue
   */
  async pauseQueue() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.pauseQueue(this.token);
  }

  /**
   * Resume the transcoding queue
   */
  async resumeQueue() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.resumeQueue(this.token);
  }

  /**
   * Clear the transcoding queue
   */
  async clearQueue() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return transcodingApi.clearQueue(this.token);
  }

  // ==========================================================================
  // Polling Methods
  // ==========================================================================

  /**
   * Start polling for job progress
   */
  startJobPolling(
    jobId: string,
    onProgress: (progress: ITranscodingProgress) => void,
    onComplete?: (progress: ITranscodingProgress) => void,
    onError?: (error: Error) => void,
    intervalMs = 2000
  ): void {
    // Stop any existing polling for this job
    this.stopJobPolling(jobId);

    const poll = async () => {
      try {
        const progress = await this.getJobProgress(jobId);
        onProgress(progress);

        if (progress.status === TranscodingStatus.COMPLETED) {
          this.stopJobPolling(jobId);
          onComplete?.(progress);
        } else if (progress.status === TranscodingStatus.FAILED || progress.status === TranscodingStatus.CANCELLED) {
          this.stopJobPolling(jobId);
          onError?.(new Error(`Job ${progress.status}: ${progress.status}`));
        }
      } catch (error) {
        this.stopJobPolling(jobId);
        onError?.(error as Error);
      }
    };

    // Initial poll
    poll();

    // Set up interval
    const intervalId = setInterval(poll, intervalMs);
    this.pollingIntervals.set(jobId, intervalId);
  }

  /**
   * Stop polling for a job
   */
  stopJobPolling(jobId: string): void {
    const intervalId = this.pollingIntervals.get(jobId);
    if (intervalId) {
      clearInterval(intervalId);
      this.pollingIntervals.delete(jobId);
    }
  }

  /**
   * Start polling for video status
   */
  startVideoPolling(
    videoId: string,
    onStatus: (status: IVideoTranscodingStatus) => void,
    onComplete?: (status: IVideoTranscodingStatus) => void,
    onError?: (error: Error) => void,
    intervalMs = 3000
  ): void {
    // Stop any existing polling for this video
    this.stopVideoPolling(videoId);

    const poll = async () => {
      try {
        const status = await this.getVideoStatus(videoId);
        onStatus(status);

        if (status.status === TranscodingStatus.COMPLETED) {
          this.stopVideoPolling(videoId);
          onComplete?.(status);
        } else if (status.status === TranscodingStatus.FAILED) {
          this.stopVideoPolling(videoId);
          onError?.(new Error('Video transcoding failed'));
        }
      } catch (error) {
        this.stopVideoPolling(videoId);
        onError?.(error as Error);
      }
    };

    // Initial poll
    poll();

    // Set up interval
    const intervalId = setInterval(poll, intervalMs);
    this.pollingIntervals.set(`video-${videoId}`, intervalId);
  }

  /**
   * Stop polling for a video
   */
  stopVideoPolling(videoId: string): void {
    const intervalId = this.pollingIntervals.get(`video-${videoId}`);
    if (intervalId) {
      clearInterval(intervalId);
      this.pollingIntervals.delete(`video-${videoId}`);
    }
  }

  /**
   * Stop all polling
   */
  stopAllPolling(): void {
    this.pollingIntervals.forEach((intervalId) => {
      clearInterval(intervalId);
    });
    this.pollingIntervals.clear();
  }

  // ==========================================================================
  // Utility Methods
  // ==========================================================================

  /**
   * Get quality preset
   */
  getQualityPreset(quality: VideoQuality) {
    return QUALITY_PRESETS[quality];
  }

  /**
   * Estimate output file size
   */
  estimateOutputSize(
    durationSeconds: number,
    quality: VideoQuality
  ): number {
    const preset = this.getQualityPreset(quality);
    if (!preset || quality === VideoQuality.AUTO) {
      return 0;
    }

    // Size in bytes = (video bitrate + audio bitrate) * duration / 8
    const totalBitrateKbps = preset.videoBitrate + preset.audioBitrate;
    const sizeBytes = (totalBitrateKbps * 1000 * durationSeconds) / 8;
    
    return Math.round(sizeBytes);
  }

  /**
   * Estimate processing time
   */
  estimateProcessingTime(
    durationSeconds: number,
    qualities: VideoQuality[],
    isHardwareAccelerated = false
  ): number {
    // Rough estimation: real-time for hardware, 0.5x for software per quality
    const speedFactor = isHardwareAccelerated ? 1 : 0.5;
    const totalTime = qualities.reduce((total) => {
      return total + (durationSeconds / speedFactor);
    }, 0);
    
    return Math.round(totalTime);
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

let transcodingServiceInstance: TranscodingService | null = null;

/**
 * Get or create the transcoding service singleton
 */
export function getTranscodingService(token?: string): TranscodingService {
  if (!transcodingServiceInstance) {
    transcodingServiceInstance = new TranscodingService(token);
  } else if (token) {
    transcodingServiceInstance.setToken(token);
  }
  return transcodingServiceInstance;
}

/**
 * Create a new transcoding service instance
 */
export function createTranscodingService(token?: string): TranscodingService {
  return new TranscodingService(token);
}

// ============================================================================
// Export
// ============================================================================

export default TranscodingService;
