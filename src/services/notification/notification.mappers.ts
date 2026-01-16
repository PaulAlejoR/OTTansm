/**
 * Notification Mappers
 * Transform notification data for UI
 */

import type { Notification } from './notification.api';

export interface NotificationDisplay {
  id: string;
  type: string;
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
}

export function mapNotificationToDisplay(notification: Notification): NotificationDisplay {
  return {
    id: notification.id,
    type: notification.type,
    title: notification.title,
    message: notification.message,
    timeAgo: formatTimeAgo(notification.createdAt),
    read: notification.read,
  };
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Ahora';
  if (diffMins < 60) return `Hace ${diffMins} min`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `Hace ${diffHours}h`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `Hace ${diffDays}d`;
}
