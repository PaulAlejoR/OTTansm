/**
 * Comment API
 * API functions for comment management
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export interface Comment {
  id: string;
  content: string;
  videoId: string;
  userId: string;
  parentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentDto {
  content: string;
  videoId: string;
  parentId?: string;
}

export interface UpdateCommentDto {
  content: string;
}

export async function getComments(videoId: string): Promise<Comment[]> {
  const response = await fetch(`${API_BASE_URL}/videos/${videoId}/comments`);
  return response.json();
}

export async function createComment(data: CreateCommentDto, token: string): Promise<Comment> {
  const response = await fetch(`${API_BASE_URL}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateComment(id: string, data: UpdateCommentDto, token: string): Promise<Comment> {
  const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteComment(id: string, token: string): Promise<void> {
  await fetch(`${API_BASE_URL}/comments/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
