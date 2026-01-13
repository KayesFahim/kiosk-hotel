import { z } from 'zod';

export const paymentMethodSchema = z.enum([
  'CREDIT_CARD',
  'DEBIT_CARD',
  'CASH',
  'BANK_TRANSFER',
  'DIGITAL_WALLET',
  'OTHER',
]);

export const createPaymentIntentSchema = z.object({
  reservationId: z.string().cuid(),
  amount: z.number().positive(),
  currency: z.string().length(3).default('USD'),
  method: paymentMethodSchema,
  metadata: z.record(z.any()).optional(),
});

export const confirmPaymentSchema = z.object({
  paymentIntentId: z.string(),
  paymentMethodId: z.string().optional(),
});

export const refundPaymentSchema = z.object({
  paymentId: z.string().cuid(),
  amount: z.number().positive().optional(), // Partial refund if specified
  reason: z.string().max(500).optional(),
});

export type CreatePaymentIntentInput = z.infer<typeof createPaymentIntentSchema>;
export type ConfirmPaymentInput = z.infer<typeof confirmPaymentSchema>;
export type RefundPaymentInput = z.infer<typeof refundPaymentSchema>;
