import { z } from 'zod';

export const createGuestSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().min(5).max(20),
  country: z.string().length(2).optional(), // ISO country code
  address: z.string().max(200).optional(),
  city: z.string().max(100).optional(),
  postalCode: z.string().max(20).optional(),
  dateOfBirth: z.string().datetime().or(z.date()).optional(),
  passportNumber: z.string().max(50).optional(),
  idNumber: z.string().max(50).optional(),
  vipStatus: z.boolean().default(false),
  preferences: z.record(z.any()).optional(),
});

export const updateGuestSchema = createGuestSchema.partial();

export type CreateGuestInput = z.infer<typeof createGuestSchema>;
export type UpdateGuestInput = z.infer<typeof updateGuestSchema>;
