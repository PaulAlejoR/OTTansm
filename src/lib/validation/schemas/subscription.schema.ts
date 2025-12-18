// Subscription validation schemas
import { z } from 'zod/v3';

// Create subscription plan schema
export const createSubscriptionPlanSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(100),
  description: z.string().max(500).optional(),
  price: z.number().min(0, 'El precio debe ser mayor o igual a 0'),
  currency: z.string().length(3).default('USD'),
  interval: z.enum(['day', 'week', 'month', 'year']),
  intervalCount: z.number().int().min(1).default(1),
  trialDays: z.number().int().min(0).optional(),
  features: z.array(z.string()).min(1, 'Debe incluir al menos una característica'),
  maxDevices: z.number().int().min(1).optional(),
  maxQuality: z.enum(['480p', '720p', '1080p', '1440p', '2160p']).optional(),
  adsEnabled: z.boolean().default(false),
  offlineDownloads: z.boolean().default(false),
});

// Update subscription plan schema
export const updateSubscriptionPlanSchema = z.object({
  planId: z.string().min(1, 'ID del plan es requerido'),
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  price: z.number().min(0).optional(),
  features: z.array(z.string()).optional(),
  maxDevices: z.number().int().min(1).optional(),
  maxQuality: z.enum(['480p', '720p', '1080p', '1440p', '2160p']).optional(),
  adsEnabled: z.boolean().optional(),
  offlineDownloads: z.boolean().optional(),
});

// Subscribe to plan schema
export const subscribeToPlanSchema = z.object({
  planId: z.string().min(1, 'ID del plan es requerido'),
  paymentMethodId: z.string().min(1, 'Método de pago es requerido'),
  couponCode: z.string().optional(),
  autoRenew: z.boolean().default(true),
});

// Cancel subscription schema
export const cancelSubscriptionSchema = z.object({
  subscriptionId: z.string().min(1, 'ID de la suscripción es requerido'),
  reason: z
    .enum([
      'too_expensive',
      'not_enough_content',
      'technical_issues',
      'switching_service',
      'temporary_pause',
      'other',
    ])
    .optional(),
  feedback: z.string().max(1000).optional(),
  cancelImmediately: z.boolean().default(false),
});

// Reactivate subscription schema
export const reactivateSubscriptionSchema = z.object({
  subscriptionId: z.string().min(1, 'ID de la suscripción es requerido'),
  planId: z.string().optional(),
});

// Change subscription plan schema
export const changeSubscriptionPlanSchema = z.object({
  subscriptionId: z.string().min(1, 'ID de la suscripción es requerido'),
  newPlanId: z.string().min(1, 'ID del nuevo plan es requerido'),
  prorated: z.boolean().default(true),
});

// Apply coupon schema
export const applyCouponSchema = z.object({
  code: z.string().min(1, 'Código del cupón es requerido'),
  subscriptionId: z.string().optional(),
});

// Create payment method schema
export const createPaymentMethodSchema = z.object({
  type: z.enum(['card', 'paypal', 'bank_transfer', 'crypto', 'mobile_payment']),
  isDefault: z.boolean().default(false),
  // Los detalles específicos se enviarían encriptados o mediante un token
});

// Update payment method schema
export const updatePaymentMethodSchema = z.object({
  paymentMethodId: z.string().min(1, 'ID del método de pago es requerido'),
  isDefault: z.boolean().optional(),
  billingAddress: z
    .object({
      country: z.string().length(2),
      state: z.string().optional(),
      city: z.string(),
      postalCode: z.string(),
      addressLine1: z.string(),
      addressLine2: z.string().optional(),
    })
    .optional(),
});

// Delete payment method schema
export const deletePaymentMethodSchema = z.object({
  paymentMethodId: z.string().min(1, 'ID del método de pago es requerido'),
});

// Gift subscription schema
export const giftSubscriptionSchema = z.object({
  planId: z.string().min(1, 'ID del plan es requerido'),
  recipientEmail: z.string().email('Email inválido'),
  recipientName: z.string().min(1, 'Nombre del destinatario es requerido'),
  message: z.string().max(500).optional(),
  duration: z.number().int().min(1).max(12),
  sendDate: z.coerce.date().optional(),
});

// Redeem gift schema
export const redeemGiftSchema = z.object({
  code: z.string().min(1, 'Código del regalo es requerido'),
});

// Export types
export type CreateSubscriptionPlanSchema = z.infer<typeof createSubscriptionPlanSchema>;
export type UpdateSubscriptionPlanSchema = z.infer<typeof updateSubscriptionPlanSchema>;
export type SubscribeToPlanSchema = z.infer<typeof subscribeToPlanSchema>;
export type CancelSubscriptionSchema = z.infer<typeof cancelSubscriptionSchema>;
export type ReactivateSubscriptionSchema = z.infer<typeof reactivateSubscriptionSchema>;
export type ChangeSubscriptionPlanSchema = z.infer<typeof changeSubscriptionPlanSchema>;
export type ApplyCouponSchema = z.infer<typeof applyCouponSchema>;
export type CreatePaymentMethodSchema = z.infer<typeof createPaymentMethodSchema>;
export type UpdatePaymentMethodSchema = z.infer<typeof updatePaymentMethodSchema>;
export type DeletePaymentMethodSchema = z.infer<typeof deletePaymentMethodSchema>;
export type GiftSubscriptionSchema = z.infer<typeof giftSubscriptionSchema>;
export type RedeemGiftSchema = z.infer<typeof redeemGiftSchema>;
