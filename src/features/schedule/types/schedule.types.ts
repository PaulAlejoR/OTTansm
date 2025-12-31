// Schedule feature types

import type { Stream as _Stream } from '@/types/entities/stream.types';
import type { User as _User } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Scheduled stream
export interface ScheduledStream {
  id: string;
  streamId?: string;
  channelId: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  tags: string[];
  scheduledFor: Date;
  duration?: number; // estimated duration in minutes
  status: ScheduleStatus;
  reminderCount: number;
  isRecurring: boolean;
  recurrence?: RecurrenceRule;
  createdAt: Date;
  updatedAt: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
}

export enum ScheduleStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  RESCHEDULED = 'rescheduled',
}

// Recurrence
export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number;
  daysOfWeek?: number[]; // 0-6 (Sunday-Saturday)
  daysOfMonth?: number[]; // 1-31
  monthsOfYear?: number[]; // 1-12
  endDate?: Date;
  occurrences?: number;
}

export enum RecurrenceFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}

// Schedule creation/update
export interface CreateScheduleRequest {
  channelId: string;
  title: string;
  description: string;
  thumbnail?: File | string;
  category: string;
  tags?: string[];
  scheduledFor: Date;
  duration?: number;
  isRecurring?: boolean;
  recurrence?: RecurrenceRule;
  notifySubscribers?: boolean;
}

export interface UpdateScheduleRequest extends Partial<CreateScheduleRequest> {
  scheduleId: string;
}

export interface RescheduleRequest {
  scheduleId: string;
  newDate: Date;
  notifySubscribers?: boolean;
  reason?: string;
}

export interface CancelScheduleRequest {
  scheduleId: string;
  reason?: string;
  notifySubscribers?: boolean;
}

// Schedule reminders
export interface ScheduleReminder {
  id: string;
  scheduleId: string;
  userId: string;
  reminderTime: Date;
  reminderType: ReminderType[];
  isNotified: boolean;
  createdAt: Date;
}

export enum ReminderType {
  EMAIL = 'email',
  PUSH = 'push',
  IN_APP = 'in_app',
}

export interface SetReminderRequest {
  scheduleId: string;
  reminderTypes: ReminderType[];
  customTime?: Date; // Si no se especifica, se usan tiempos predeterminados
}

export interface RemoveReminderRequest {
  scheduleId: string;
}

export interface ReminderSettings {
  defaultTimes: ReminderTime[];
  enabled: boolean;
}

export interface ReminderTime {
  minutes: number; // minutos antes del stream
  type: ReminderType[];
}

// Calendar view
export interface CalendarEvent {
  id: string;
  scheduleId: string;
  title: string;
  channelName: string;
  channelAvatar: string;
  thumbnail: string;
  scheduledFor: Date;
  duration?: number;
  status: ScheduleStatus;
  hasReminder: boolean;
  isSubscribed: boolean;
}

export interface CalendarFilter {
  channelId?: string;
  category?: string;
  status?: ScheduleStatus[];
  dateFrom?: Date;
  dateTo?: Date;
  subscribedOnly?: boolean;
  withReminders?: boolean;
}

export interface CalendarView {
  month: number;
  year: number;
  events: CalendarEvent[];
  upcomingCount: number;
}

// Schedule timeline
export interface TimelineEvent extends CalendarEvent {
  timeUntil: number; // milliseconds until start
  isLive: boolean;
  canJoin: boolean;
}

export interface TimelineFilter {
  timeframe: 'today' | 'week' | 'month' | 'all';
  channelIds?: string[];
  categories?: string[];
  subscribedOnly?: boolean;
}

// Upcoming streams
export interface UpcomingStream {
  schedule: ScheduledStream;
  channel: {
    id: string;
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  timeUntil: number;
  hasReminder: boolean;
  isSubscribed: boolean;
  estimatedViewers?: number;
}

export interface GetUpcomingRequest {
  limit?: number;
  offset?: number;
  channelId?: string;
  category?: string;
  subscribedOnly?: boolean;
}

// Schedule analytics
export interface ScheduleAnalytics {
  totalScheduled: number;
  completed: number;
  cancelled: number;
  averageViewers: number;
  totalReminders: number;
  conversionRate: number; // reminders -> actual viewers
  peakSchedulingTime: PeakTime[];
  popularDays: DayStats[];
}

export interface PeakTime {
  hour: number;
  dayOfWeek: number;
  count: number;
  averageViewers: number;
}

export interface DayStats {
  dayOfWeek: number;
  dayName: string;
  count: number;
  averageViewers: number;
}

// Schedule notifications
export interface ScheduleNotification {
  id: string;
  scheduleId: string;
  userId: string;
  type: ScheduleNotificationType;
  title: string;
  message: string;
  sentAt: Date;
  isRead: boolean;
}

export enum ScheduleNotificationType {
  REMINDER = 'reminder',
  STARTING_SOON = 'starting_soon',
  NOW_LIVE = 'now_live',
  RESCHEDULED = 'rescheduled',
  CANCELLED = 'cancelled',
}

// Batch operations
export interface BatchCreateSchedulesRequest {
  schedules: CreateScheduleRequest[];
}

export interface BatchUpdateSchedulesRequest {
  scheduleIds: string[];
  updates: Partial<CreateScheduleRequest>;
}

export interface BatchCancelSchedulesRequest {
  scheduleIds: string[];
  reason?: string;
  notifySubscribers?: boolean;
}

// Schedule conflicts
export interface ScheduleConflict {
  scheduleId: string;
  conflictsWith: ScheduledStream[];
  reason: ConflictReason;
}

export enum ConflictReason {
  OVERLAPPING_TIME = 'overlapping_time',
  SAME_CHANNEL = 'same_channel',
  RESOURCE_UNAVAILABLE = 'resource_unavailable',
}

export interface CheckConflictRequest {
  channelId: string;
  scheduledFor: Date;
  duration?: number;
}

// Schedule templates
export interface ScheduleTemplate {
  id: string;
  name: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  duration: number;
  recurrence?: RecurrenceRule;
  createdAt: Date;
}

export interface CreateTemplateRequest {
  name: string;
  title: string;
  description: string;
  category: string;
  tags?: string[];
  duration?: number;
  recurrence?: RecurrenceRule;
}

export interface ApplyTemplateRequest {
  templateId: string;
  scheduledFor: Date;
  overrides?: Partial<CreateScheduleRequest>;
}

// API responses
export type ScheduledStreamsResponse = PaginatedData<ScheduledStream>;
export type UpcomingStreamsResponse = PaginatedData<UpcomingStream>;
export type ScheduleRemindersResponse = PaginatedData<ScheduleReminder>;
export type ScheduleTemplatesResponse = PaginatedData<ScheduleTemplate>;
