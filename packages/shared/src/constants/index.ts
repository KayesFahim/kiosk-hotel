/**
 * OTA Provider configurations
 */
export const OTA_PROVIDERS = {
  BOOKING_COM: {
    name: 'Booking.com',
    apiUrl: 'https://connect.booking.com/v1',
    documentation: 'https://connect.booking.com/user_guide/site/en-US/',
  },
  AGODA: {
    name: 'Agoda',
    apiUrl: 'https://ycs.agoda.com',
    documentation: 'https://www.agoda.com/partners/partnerhub',
  },
  EXPEDIA: {
    name: 'Expedia',
    apiUrl: 'https://services.expediapartnercentral.com',
    documentation: 'https://expediaconnectivity.com/apis',
  },
  AIRBNB: {
    name: 'Airbnb',
    apiUrl: 'https://api.airbnb.com/v2',
    documentation: 'https://www.airbnb.com/partner',
  },
  TRIP_COM: {
    name: 'Trip.com',
    apiUrl: 'https://api.trip.com',
    documentation: 'https://open.trip.com',
  },
} as const;

/**
 * Room status configurations
 */
export const ROOM_STATUS_CONFIG = {
  AVAILABLE: { label: 'Available', color: 'green' },
  OCCUPIED: { label: 'Occupied', color: 'blue' },
  CLEANING: { label: 'Cleaning', color: 'yellow' },
  MAINTENANCE: { label: 'Maintenance', color: 'orange' },
  OUT_OF_ORDER: { label: 'Out of Order', color: 'red' },
} as const;

/**
 * Reservation status configurations
 */
export const RESERVATION_STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: 'gray' },
  CONFIRMED: { label: 'Confirmed', color: 'blue' },
  CHECKED_IN: { label: 'Checked In', color: 'green' },
  CHECKED_OUT: { label: 'Checked Out', color: 'purple' },
  CANCELLED: { label: 'Cancelled', color: 'red' },
  NO_SHOW: { label: 'No Show', color: 'orange' },
} as const;

/**
 * Payment status configurations
 */
export const PAYMENT_STATUS_CONFIG = {
  PENDING: { label: 'Pending', color: 'gray' },
  PROCESSING: { label: 'Processing', color: 'yellow' },
  COMPLETED: { label: 'Completed', color: 'green' },
  FAILED: { label: 'Failed', color: 'red' },
  REFUNDED: { label: 'Refunded', color: 'orange' },
  PARTIALLY_REFUNDED: { label: 'Partially Refunded', color: 'orange' },
} as const;

/**
 * Tax rates by country (sample)
 */
export const TAX_RATES = {
  US: 10,
  UK: 20,
  FR: 20,
  DE: 19,
  JP: 10,
} as const;

/**
 * Currency symbols
 */
export const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥',
} as const;

/**
 * API error codes
 */
export const API_ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  OTA_SYNC_ERROR: 'OTA_SYNC_ERROR',
  PAYMENT_ERROR: 'PAYMENT_ERROR',
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
  MAX_LIMIT: 100,
} as const;
