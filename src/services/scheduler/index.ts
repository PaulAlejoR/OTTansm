/**
 * Scheduler Module Exports
 * Punto de entrada para el módulo de scheduler
 */

// API
export { schedulerApi, default as schedulerApiDefault } from './scheduler.api';
export {
  createJob,
  createOneTimeJob,
  createRecurringJob,
  createCronJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
  deleteJobPermanent,
  pauseJob,
  resumeJob,
  rescheduleJob,
  updateJobPayload,
  retryJob,
  runJobNow,
  bulkUpdateJobs,
  getUpcomingJobs,
  getRunningJobs,
  getFailedJobs,
  getStatistics,
  getJobExecutionHistory,
} from './scheduler.api';

// Service
export { schedulerService, default as schedulerServiceDefault } from './scheduler.service';
export {
  // Job Type
  getJobTypeName,
  getJobTypeIcon,
  formatJobType,
  getJobTypeOptions,

  // Job Status
  getJobStatusName,
  getJobStatusColor,
  getJobStatusIcon,
  isJobActive,
  isJobRunning,
  canRunJob,
  canPauseJob,
  canResumeJob,
  canRetryJob,

  // Schedule Type
  getScheduleTypeName,
  getScheduleTypeIcon,
  getScheduleTypeOptions,

  // Cron
  getCronDescription,
  parseCronExpression,
  isValidCronExpression,
  getNextCronRun,

  // Interval
  formatInterval,
  intervalToSeconds,
  isValidInterval,

  // Duration & Time
  formatDuration,
  formatRelativeTime,
  formatDateTime,
  formatDate,
  formatTime,

  // Statistics
  calculateSuccessRate,
  formatSuccessRate,
  getSuccessRateColor,
  getStatisticsSummary,

  // Job
  getJobSummary,
  getNextRunFormatted,
  getLastRunFormatted,
  getLastRunBadge,
  formatScheduleExpression,

  // Validation
  isValidTimeout,
  isValidRetries,
  isValidJobName,
  isValidDescription,

  // Payload
  formatPayload,
  parsePayload,
  isValidPayload,
} from './scheduler.service';
