/**
 * Notification Service
 * Business logic for notifications
 */

import * as notificationApi from './notification.api';
export type { Notification, NotificationPreferences } from './notification.api';

export const notificationService = {
  getNotifications: notificationApi.getNotifications,
  markAsRead: notificationApi.markAsRead,
  markAllAsRead: notificationApi.markAllAsRead,
  getPreferences: notificationApi.getPreferences,
  updatePreferences: notificationApi.updatePreferences,
};

export default notificationService;
