// ============================================
// Core Types
// ============================================

export type ReservationStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CHECKED_IN'
  | 'CHECKED_OUT'
  | 'CANCELLED'
  | 'NO_SHOW';

export type ReservationSource =
  | 'DIRECT'
  | 'BOOKING_COM'
  | 'AGODA'
  | 'EXPEDIA'
  | 'AIRBNB'
  | 'TRIP_COM'
  | 'PHONE'
  | 'WALK_IN'
  | 'OTHER';

export type RoomStatus =
  | 'AVAILABLE'
  | 'OCCUPIED'
  | 'CLEANING'
  | 'MAINTENANCE'
  | 'OUT_OF_ORDER';

export type PaymentStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED';

export type PaymentMethod =
  | 'CREDIT_CARD'
  | 'DEBIT_CARD'
  | 'CASH'
  | 'BANK_TRANSFER'
  | 'DIGITAL_WALLET'
  | 'OTHER';

export type OTAProvider =
  | 'BOOKING_COM'
  | 'AGODA'
  | 'EXPEDIA'
  | 'AIRBNB'
  | 'TRIP_COM';

export type ChannelStatus =
  | 'CONNECTED'
  | 'DISCONNECTED'
  | 'ERROR'
  | 'SYNCING';

export type StaffRole =
  | 'ADMIN'
  | 'MANAGER'
  | 'RECEPTIONIST'
  | 'HOUSEKEEPING'
  | 'MAINTENANCE';

// ============================================
// Entity Types
// ============================================

export interface Hotel {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  website?: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  status: RoomStatus;
  hotelId: string;
  roomTypeId: string;
  smartLockId?: string;
  lastCleanedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface RoomType {
  id: string;
  name: string;
  description?: string;
  capacity: number;
  basePrice: number;
  amenities: string[];
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  dateOfBirth?: Date;
  passportNumber?: string;
  idNumber?: string;
  vipStatus: boolean;
  preferences?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reservation {
  id: string;
  confirmationCode: string;
  hotelId: string;
  roomId: string;
  guestId: string;
  source: ReservationSource;
  status: ReservationStatus;
  checkInDate: Date;
  checkOutDate: Date;
  adults: number;
  children: number;
  totalAmount: number;
  paidAmount: number;
  currency: string;
  specialRequests?: string;
  otaReservationId?: string;
  checkInTime?: Date;
  checkOutTime?: Date;
  accessCode?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  reservationId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  stripePaymentId?: string;
  transactionId?: string;
  paidAt?: Date;
  refundedAt?: Date;
  refundAmount?: number;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface OTAChannel {
  id: string;
  hotelId: string;
  provider: OTAProvider;
  status: ChannelStatus;
  hotelCode?: string;
  lastSyncAt?: Date;
  syncError?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Staff {
  id: string;
  hotelId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: StaffRole;
  phone?: string;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// API Request/Response Types
// ============================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DateRangeParams {
  startDate: Date;
  endDate: Date;
}

// ============================================
// Kiosk-specific Types
// ============================================

export interface CheckInRequest {
  confirmationCode: string;
  guestEmail: string;
}

export interface CheckInResponse {
  reservation: Reservation;
  room: Room;
  roomType: RoomType;
  accessCode: string;
  checkInTime: Date;
}

export interface CheckOutRequest {
  reservationId: string;
  feedback?: {
    rating: number;
    comment?: string;
  };
}

export interface CheckOutResponse {
  reservation: Reservation;
  finalBill: {
    roomCharges: number;
    additionalCharges: number;
    tax: number;
    total: number;
  };
  checkOutTime: Date;
}

// ============================================
// POS Types
// ============================================

export interface POSTransaction {
  id: string;
  hotelId: string;
  reservationId?: string;
  type: 'SALE' | 'REFUND' | 'VOID';
  totalAmount: number;
  taxAmount: number;
  discountAmount: number;
  paymentMethod: PaymentMethod;
  processedBy: string;
  notes?: string;
  items: POSItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface POSItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category?: string;
}

export interface Settlement {
  id: string;
  shiftDate: Date;
  openedBy: string;
  closedBy?: string;
  openedAt: Date;
  closedAt?: Date;
  totalCash: number;
  totalCard: number;
  totalOther: number;
  expectedTotal: number;
  actualTotal?: number;
  variance?: number;
  notes?: string;
}

// ============================================
// OTA Integration Types
// ============================================

export interface OTAInventoryUpdate {
  roomTypeId: string;
  date: Date;
  available: number;
}

export interface OTARateUpdate {
  roomTypeId: string;
  date: Date;
  rate: number;
  restrictions?: {
    minStay?: number;
    maxStay?: number;
    closedToArrival?: boolean;
    closedToDeparture?: boolean;
  };
}

export interface OTASyncResult {
  provider: OTAProvider;
  syncType: 'INVENTORY' | 'RATES' | 'RESERVATIONS';
  status: 'SUCCESS' | 'FAILED' | 'PARTIAL';
  recordCount?: number;
  errors?: string[];
  syncedAt: Date;
}
