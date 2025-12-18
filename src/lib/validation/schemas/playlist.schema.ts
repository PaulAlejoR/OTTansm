// Playlist validation schemas
import { z } from 'zod/v3';

// Create playlist schema
export const createPlaylistSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(150, 'El título no puede superar los 150 caracteres'),
  description: z
    .string()
    .max(5000, 'La descripción no puede superar los 5000 caracteres')
    .optional(),
  privacy: z.enum(['public', 'unlisted', 'private']).default('public'),
  videoIds: z.array(z.string()).optional(),
  tags: z.array(z.string()).max(30).optional(),
  allowCollaborators: z.boolean().default(false),
});

// Update playlist schema
export const updatePlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  title: z.string().min(1).max(150).optional(),
  description: z.string().max(5000).optional(),
  privacy: z.enum(['public', 'unlisted', 'private']).optional(),
  tags: z.array(z.string()).max(30).optional(),
  allowCollaborators: z.boolean().optional(),
});

// Delete playlist schema
export const deletePlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
});

// Add video to playlist schema
export const addVideoToPlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  videoId: z.string().min(1, 'ID del video es requerido'),
  position: z.number().int().min(0).optional(),
  note: z.string().max(500).optional(),
});

// Remove video from playlist schema
export const removeVideoFromPlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  itemId: z.string().min(1, 'ID del item es requerido'),
});

// Reorder playlist schema
export const reorderPlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  items: z
    .array(
      z.object({
        itemId: z.string(),
        position: z.number().int().min(0),
      })
    )
    .min(1, 'Debe incluir al menos un item'),
});

// Move video schema
export const moveVideoSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  itemId: z.string().min(1, 'ID del item es requerido'),
  newPosition: z.number().int().min(0, 'La posición debe ser mayor o igual a 0'),
});

// Bulk add videos schema
export const bulkAddVideosSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  videoIds: z.array(z.string()).min(1, 'Debe incluir al menos un video'),
});

// Bulk remove videos schema
export const bulkRemoveVideosSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  itemIds: z.array(z.string()).min(1, 'Debe incluir al menos un item'),
});

// Add collaborator schema
export const addCollaboratorSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  userId: z.string().min(1, 'ID del usuario es requerido'),
  permissions: z.object({
    canEdit: z.boolean().default(false),
    canAddVideos: z.boolean().default(true),
    canRemoveVideos: z.boolean().default(false),
    canInviteOthers: z.boolean().default(false),
  }),
});

// Remove collaborator schema
export const removeCollaboratorSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  userId: z.string().min(1, 'ID del usuario es requerido'),
});

// Update collaborator permissions schema
export const updateCollaboratorPermissionsSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  userId: z.string().min(1, 'ID del usuario es requerido'),
  permissions: z.object({
    canEdit: z.boolean().optional(),
    canAddVideos: z.boolean().optional(),
    canRemoveVideos: z.boolean().optional(),
    canInviteOthers: z.boolean().optional(),
  }),
});

// Save playlist schema
export const savePlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
});

// Like playlist schema
export const likePlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
});

// Export playlist schema
export const exportPlaylistSchema = z.object({
  playlistId: z.string().min(1, 'ID de la playlist es requerido'),
  format: z.enum(['json', 'csv', 'm3u', 'xspf']),
});

// Import playlist schema (sin validación de File en runtime)
export const importPlaylistSchema = z.object({
  format: z.enum(['json', 'csv', 'm3u', 'xspf', 'youtube']),
  privacy: z.enum(['public', 'unlisted', 'private']).default('private'),
});

// Create from template schema
export const createFromTemplateSchema = z.object({
  templateId: z.string().min(1, 'ID del template es requerido'),
  title: z.string().min(1).max(150).optional(),
  privacy: z.enum(['public', 'unlisted', 'private']).default('public'),
});

// Export types
export type CreatePlaylistSchema = z.infer<typeof createPlaylistSchema>;
export type UpdatePlaylistSchema = z.infer<typeof updatePlaylistSchema>;
export type DeletePlaylistSchema = z.infer<typeof deletePlaylistSchema>;
export type AddVideoToPlaylistSchema = z.infer<typeof addVideoToPlaylistSchema>;
export type RemoveVideoFromPlaylistSchema = z.infer<typeof removeVideoFromPlaylistSchema>;
export type ReorderPlaylistSchema = z.infer<typeof reorderPlaylistSchema>;
export type MoveVideoSchema = z.infer<typeof moveVideoSchema>;
export type BulkAddVideosSchema = z.infer<typeof bulkAddVideosSchema>;
export type BulkRemoveVideosSchema = z.infer<typeof bulkRemoveVideosSchema>;
export type AddCollaboratorSchema = z.infer<typeof addCollaboratorSchema>;
export type RemoveCollaboratorSchema = z.infer<typeof removeCollaboratorSchema>;
export type UpdateCollaboratorPermissionsSchema = z.infer<
  typeof updateCollaboratorPermissionsSchema
>;
export type SavePlaylistSchema = z.infer<typeof savePlaylistSchema>;
export type LikePlaylistSchema = z.infer<typeof likePlaylistSchema>;
export type ExportPlaylistSchema = z.infer<typeof exportPlaylistSchema>;
export type ImportPlaylistSchema = z.infer<typeof importPlaylistSchema>;
export type CreateFromTemplateSchema = z.infer<typeof createFromTemplateSchema>;
