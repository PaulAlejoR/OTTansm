/**
 * Notification API
 * API functions for notification management
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  userId: string;
  read: boolean;
  createdAt: string;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  inApp: boolean;
}

export async function getNotifications(token: string): Promise<Notification[]> {
  const response = await fetch(`${API_BASE_URL}/notifications`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function markAsRead(id: string, token: string): Promise<void> {
  await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function markAllAsRead(token: string): Promise<void> {
  await fetch(`${API_BASE_URL}/notifications/read-all`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function getPreferences(token: string): Promise<NotificationPreferences> {
  const response = await fetch(`${API_BASE_URL}/notifications/preferences`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function updatePreferences(
  preferences: Partial<NotificationPreferences>,
  token: string
): Promise<NotificationPreferences> {
  const response = await fetch(`${API_BASE_URL}/notifications/preferences`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(preferences),
  });
  return response.json();
}
