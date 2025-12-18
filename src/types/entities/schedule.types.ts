export interface Schedule {
  id: string;
  title: string;
  description: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  startTime: string;
  endTime: string;
  duration: number;
  thumbnailUrl: string;
  categoryId: string;
  categoryName: string;
  streamUrl?: string;
  isLive: boolean;
  isRecurring: boolean;
  recurrenceRule?: RecurrenceRule;
  tags: string[];
  viewerCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number;
  daysOfWeek?: number[];
  endDate?: string;
  count?: number;
}

export enum RecurrenceFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
}

export interface ProgramGuide {
  date: string;
  channels: ChannelSchedule[];
  timeSlots: string[];
}

export interface ChannelSchedule {
  channelId: string;
  channelName: string;
  channelAvatar: string;
  programs: Schedule[];
}

export interface CreateScheduleDTO {
  title: string;
  description: string;
  channelId: string;
  startTime: string;
  endTime: string;
  thumbnailUrl: string;
  categoryId: string;
  streamUrl?: string;
  isRecurring?: boolean;
  recurrenceRule?: RecurrenceRule;
  tags?: string[];
}

export interface UpdateScheduleDTO {
  title?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  thumbnailUrl?: string;
  categoryId?: string;
  streamUrl?: string;
  isRecurring?: boolean;
  recurrenceRule?: RecurrenceRule;
  tags?: string[];
}

export interface ScheduleFilter {
  channelId?: string;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  isLive?: boolean;
  isRecurring?: boolean;
  search?: string;
  tags?: string[];
  sortBy?: 'startTime' | 'viewerCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface ScheduleConflict {
  scheduleId: string;
  conflictingScheduleId: string;
  channelId: string;
  overlapStart: string;
  overlapEnd: string;
}
