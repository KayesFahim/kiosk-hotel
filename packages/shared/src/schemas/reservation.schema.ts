import { z } from 'zod';

export const reservationStatusSchema = z.enum([
  'PENDING',
  'CONFIRMED',
  'CHECKED_IN',
  'CHECKED_OUT',
  'CANCELLED',
  'NO_SHOW',
]);

export const reservationSourceSchema = z.enum([
  'DIRECT',
  'BOOKING_COM',
  'AGODA',
  'EXPEDIA',
  'AIRBNB',
  'TRIP_COM',
  'PHONE',
  'WALK_IN',
  'OTHER',
]);

export const createReservationSchema = z.object({
  hotelId: z.string().cuid(),
  roomId: z.string().cuid(),
  guestId: z.string().cuid(),
  source: reservationSourceSchema,
  checkInDate: z.string().datetime().or(z.date()),
  checkOutDate: z.string().datetime().or(z.date()),
  adults: z.number().int().min(1).max(10),
  children: z.number().int().min(0).max(10).default(0),
  totalAmount: z.number().positive(),
  currency: z.string().length(3).default('USD'),
  specialRequests: z.string().optional(),
  otaReservationId: z.string().optional(),
}).refine(
  (data) => new Date(data.checkOutDate) > new Date(data.checkInDate),
  {
    message: 'Check-out date must be after check-in date',
    path: ['checkOutDate'],
  }
);

export const updateReservationSchema = createReservationSchema.partial();

export const checkInSchema = z.object({
  confirmationCode: z.string().min(5).max(20),
  guestEmail: z.string().email(),
});

export const checkOutSchema = z.object({
  reservationId: z.string().cuid(),
  feedback: z.object({
    rating: z.number().int().min(1).max(5),
    comment: z.string().max(500).optional(),
  }).optional(),
});

export type CreateReservationInput = z.infer<typeof createReservationSchema>;
export type UpdateReservationInput = z.infer<typeof updateReservationSchema>;
export type CheckInInput = z.infer<typeof checkInSchema>;
export type CheckOutInput = z.infer<typeof checkOutSchema>;
