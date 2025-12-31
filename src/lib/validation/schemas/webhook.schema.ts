// Webhook validation schemas
import { z } from 'zod/v3';

// Create webhook schema
export const createWebhookSchema = z.object({
  url: z.string().url('URL inválida'),
  events: z
    .array(
      z.enum([
        'video.uploaded',
        'video.published',
        'video.deleted',
        'video.updated',
        'stream.started',
        'stream.ended',
        'comment.created',
        'comment.deleted',
        'user.subscribed',
        'user.unsubscribed',
        'channel.updated',
        'moderation.flagged',
        'payment.succeeded',
        'payment.failed',
      ])
    )
    .min(1, 'Debe seleccionar al menos un evento'),
  secret: z.string().min(16).max(128).optional(),
  description: z.string().max(500).optional(),
  headers: z.record(z.string()).optional(),
  retryPolicy: z
    .object({
      maxRetries: z.number().int().min(0).max(10).default(3),
      retryDelay: z.number().int().min(0).default(60), // Segundos
    })
    .optional(),
  isActive: z.boolean().default(true),
});

// Update webhook schema
export const updateWebhookSchema = z.object({
  webhookId: z.string().min(1, 'ID del webhook es requerido'),
  url: z.string().url().optional(),
  events: z
    .array(
      z.enum([
        'video.uploaded',
        'video.published',
        'video.deleted',
        'video.updated',
        'stream.started',
        'stream.ended',
        'comment.created',
        'comment.deleted',
        'user.subscribed',
        'user.unsubscribed',
        'channel.updated',
        'moderation.flagged',
        'payment.succeeded',
        'payment.failed',
      ])
    )
    .optional(),
  secret: z.string().min(16).max(128).optional(),
  description: z.string().max(500).optional(),
  headers: z.record(z.string()).optional(),
  retryPolicy: z
    .object({
      maxRetries: z.number().int().min(0).max(10).optional(),
      retryDelay: z.number().int().min(0).optional(),
    })
    .optional(),
  isActive: z.boolean().optional(),
});

// Delete webhook schema
export const deleteWebhookSchema = z.object({
  webhookId: z.string().min(1, 'ID del webhook es requerido'),
});

// Test webhook schema
export const testWebhookSchema = z.object({
  webhookId: z.string().min(1, 'ID del webhook es requerido'),
  eventType: z.enum([
    'video.uploaded',
    'video.published',
    'video.deleted',
    'video.updated',
    'stream.started',
    'stream.ended',
    'comment.created',
    'comment.deleted',
    'user.subscribed',
    'user.unsubscribed',
    'channel.updated',
    'moderation.flagged',
    'payment.succeeded',
    'payment.failed',
  ]),
});

// Get webhook deliveries schema
export const getWebhookDeliveriesSchema = z.object({
  webhookId: z.string().min(1, 'ID del webhook es requerido'),
  status: z.enum(['success', 'failed', 'pending', 'all']).default('all'),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

// Retry webhook delivery schema
export const retryWebhookDeliverySchema = z.object({
  deliveryId: z.string().min(1, 'ID de la entrega es requerido'),
});

// Export types
export type CreateWebhookSchema = z.infer<typeof createWebhookSchema>;
export type UpdateWebhookSchema = z.infer<typeof updateWebhookSchema>;
export type DeleteWebhookSchema = z.infer<typeof deleteWebhookSchema>;
export type TestWebhookSchema = z.infer<typeof testWebhookSchema>;
export type GetWebhookDeliveriesSchema = z.infer<typeof getWebhookDeliveriesSchema>;
export type RetryWebhookDeliverySchema = z.infer<typeof retryWebhookDeliverySchema>;
