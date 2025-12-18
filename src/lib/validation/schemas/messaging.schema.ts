// Messaging validation schemas
import { z } from 'zod/v3';

// Send message schema
export const sendMessageSchema = z.object({
  recipientId: z.string().min(1, 'ID del destinatario es requerido'),
  content: z.string().min(1, 'El mensaje no puede estar vacío').max(5000),
  attachments: z
    .array(
      z.object({
        type: z.enum(['image', 'video', 'file', 'audio']),
        url: z.string().url(),
        name: z.string(),
        size: z.number().int().min(0),
      })
    )
    .max(10)
    .optional(),
  replyToMessageId: z.string().optional(),
});

// Update message schema
export const updateMessageSchema = z.object({
  messageId: z.string().min(1, 'ID del mensaje es requerido'),
  content: z.string().min(1).max(5000),
});

// Delete message schema
export const deleteMessageSchema = z.object({
  messageId: z.string().min(1, 'ID del mensaje es requerido'),
  deleteForEveryone: z.boolean().default(false),
});

// Mark messages as read schema
export const markMessagesAsReadSchema = z.object({
  conversationId: z.string().min(1, 'ID de la conversación es requerido'),
  messageIds: z.array(z.string()).optional(),
});

// Create group chat schema
export const createGroupChatSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  memberIds: z.array(z.string()).min(1, 'Debe incluir al menos un miembro'),
  avatar: z.string().optional(),
  isPrivate: z.boolean().default(false),
});

// Update group chat schema
export const updateGroupChatSchema = z.object({
  groupId: z.string().min(1, 'ID del grupo es requerido'),
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  avatar: z.string().optional(),
});

// Add group members schema
export const addGroupMembersSchema = z.object({
  groupId: z.string().min(1, 'ID del grupo es requerido'),
  memberIds: z.array(z.string()).min(1, 'Debe incluir al menos un miembro'),
});

// Remove group member schema
export const removeGroupMemberSchema = z.object({
  groupId: z.string().min(1, 'ID del grupo es requerido'),
  memberId: z.string().min(1, 'ID del miembro es requerido'),
});

// Leave group schema
export const leaveGroupSchema = z.object({
  groupId: z.string().min(1, 'ID del grupo es requerido'),
});

// Update group member role schema
export const updateGroupMemberRoleSchema = z.object({
  groupId: z.string().min(1, 'ID del grupo es requerido'),
  memberId: z.string().min(1, 'ID del miembro es requerido'),
  role: z.enum(['admin', 'moderator', 'member']),
});

// Get conversations schema
export const getConversationsSchema = z.object({
  type: z.enum(['direct', 'group', 'all']).default('all'),
  unreadOnly: z.boolean().default(false),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Get messages schema
export const getMessagesSchema = z.object({
  conversationId: z.string().min(1, 'ID de la conversación es requerido'),
  before: z.string().optional(), // Message ID
  after: z.string().optional(), // Message ID
  limit: z.number().int().min(1).max(100).default(50),
});

// Search messages schema
export const searchMessagesSchema = z.object({
  query: z.string().min(1).max(200),
  conversationId: z.string().optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  hasAttachments: z.boolean().optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Block user messages schema
export const blockUserMessagesSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
});

// Unblock user messages schema
export const unblockUserMessagesSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
});

// Export types
export type SendMessageSchema = z.infer<typeof sendMessageSchema>;
export type UpdateMessageSchema = z.infer<typeof updateMessageSchema>;
export type DeleteMessageSchema = z.infer<typeof deleteMessageSchema>;
export type MarkMessagesAsReadSchema = z.infer<typeof markMessagesAsReadSchema>;
export type CreateGroupChatSchema = z.infer<typeof createGroupChatSchema>;
export type UpdateGroupChatSchema = z.infer<typeof updateGroupChatSchema>;
export type AddGroupMembersSchema = z.infer<typeof addGroupMembersSchema>;
export type RemoveGroupMemberSchema = z.infer<typeof removeGroupMemberSchema>;
export type LeaveGroupSchema = z.infer<typeof leaveGroupSchema>;
export type UpdateGroupMemberRoleSchema = z.infer<typeof updateGroupMemberRoleSchema>;
export type GetConversationsSchema = z.infer<typeof getConversationsSchema>;
export type GetMessagesSchema = z.infer<typeof getMessagesSchema>;
export type SearchMessagesSchema = z.infer<typeof searchMessagesSchema>;
export type BlockUserMessagesSchema = z.infer<typeof blockUserMessagesSchema>;
export type UnblockUserMessagesSchema = z.infer<typeof unblockUserMessagesSchema>;
