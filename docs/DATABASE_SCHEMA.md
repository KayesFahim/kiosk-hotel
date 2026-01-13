# Database Schema Documentation

## Overview

The database schema is designed to support a complete hotel management system with PMS, POS, and multi-OTA integration capabilities.

## Entity Relationship Diagram (ERD)

```
┌─────────┐       ┌──────────────┐       ┌─────────┐
│  Hotel  │──1:N──│ Reservation  │──N:1──│  Guest  │
└────┬────┘       └──────┬───────┘       └─────────┘
     │                   │
     │                   │
     │1:N            1:N │
     │                   │
┌────┴────┐       ┌──────┴───────┐
│  Room   │       │   Payment    │
└────┬────┘       └──────────────┘
     │
     │1:N
     │
┌────┴──────────┐
│  RoomType     │
└───────────────┘
```

## Core Entities

### 1. Hotel
**Purpose**: Represents the hotel property

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| name | String | Hotel name |
| address | String | Physical address |
| checkInTime | String | Default check-in time |
| checkOutTime | String | Default check-out time |
| currency | String | Base currency (USD, EUR, etc.) |

**Relationships**:
- 1:N with Rooms
- 1:N with Reservations
- 1:N with OTAChannels
- 1:N with Staff

---

### 2. Room
**Purpose**: Individual hotel rooms

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| roomNumber | String | Unique room identifier (e.g., "101") |
| floor | Int | Floor number |
| status | RoomStatus | AVAILABLE, OCCUPIED, CLEANING, MAINTENANCE, OUT_OF_ORDER |
| smartLockId | String | Integration with smart lock system |

**Relationships**:
- N:1 with Hotel
- N:1 with RoomType
- 1:N with Reservations
- 1:N with MaintenanceLogs

---

### 3. RoomType
**Purpose**: Room categories and pricing

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| name | String | Type name (e.g., "Deluxe Suite") |
| capacity | Int | Maximum occupancy |
| basePrice | Decimal | Base nightly rate |
| amenities | String[] | List of amenities |

**Relationships**:
- 1:N with Rooms
- 1:N with Rates

---

### 4. Guest
**Purpose**: Guest profiles

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| firstName | String | Guest first name |
| lastName | String | Guest last name |
| email | String | Unique email address |
| phone | String | Contact phone |
| vipStatus | Boolean | VIP designation |
| preferences | Json | Custom preferences |

**Relationships**:
- 1:N with Reservations

---

### 5. Reservation
**Purpose**: Booking records

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| confirmationCode | String | Unique booking reference |
| source | ReservationSource | Origin channel (DIRECT, BOOKING_COM, etc.) |
| status | ReservationStatus | PENDING, CONFIRMED, CHECKED_IN, etc. |
| checkInDate | DateTime | Scheduled check-in |
| checkOutDate | DateTime | Scheduled check-out |
| totalAmount | Decimal | Total booking cost |
| otaReservationId | String | External OTA booking ID |
| accessCode | String | Smart lock access code |

**Relationships**:
- N:1 with Hotel
- N:1 with Room
- N:1 with Guest
- 1:N with Payments
- 1:N with POSTransactions

---

### 6. Payment
**Purpose**: Payment transactions

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| amount | Decimal | Payment amount |
| method | PaymentMethod | CREDIT_CARD, CASH, etc. |
| status | PaymentStatus | PENDING, COMPLETED, etc. |
| stripePaymentId | String | Stripe transaction reference |

**Relationships**:
- N:1 with Reservation

---

## OTA Integration Entities

### 7. OTAChannel
**Purpose**: OTA platform connections

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| provider | OTAProvider | BOOKING_COM, AGODA, EXPEDIA, AIRBNB, TRIP_COM |
| status | ChannelStatus | CONNECTED, DISCONNECTED, ERROR, SYNCING |
| apiKey | String | Encrypted API credentials |
| lastSyncAt | DateTime | Last successful sync |

**Relationships**:
- N:1 with Hotel
- 1:N with OTASyncLogs

---

### 8. OTASyncLog
**Purpose**: Audit trail for OTA synchronization

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| syncType | String | INVENTORY, RATES, RESERVATIONS |
| status | String | SUCCESS, FAILED, PARTIAL |
| recordCount | Int | Number of records synced |

**Relationships**:
- N:1 with OTAChannel

---

## POS Entities

### 9. POSTransaction
**Purpose**: Point of sale transactions

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| type | TransactionType | SALE, REFUND, VOID |
| totalAmount | Decimal | Transaction total |
| taxAmount | Decimal | Tax charged |
| paymentMethod | PaymentMethod | Payment type |

**Relationships**:
- N:1 with Hotel
- N:1 with Reservation (optional)
- 1:N with POSItems
- N:1 with Settlement

---

### 10. POSItem
**Purpose**: Individual items in POS transaction

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| name | String | Item name |
| quantity | Int | Quantity sold |
| unitPrice | Decimal | Price per unit |
| category | String | Item category |

**Relationships**:
- N:1 with POSTransaction

---

### 11. Settlement
**Purpose**: Daily cash reconciliation

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| shiftDate | DateTime | Business day |
| totalCash | Decimal | Cash collected |
| totalCard | Decimal | Card payments |
| variance | Decimal | Expected vs actual difference |

**Relationships**:
- 1:N with POSTransactions

---

## Supporting Entities

### 12. Rate
**Purpose**: Dynamic pricing rules

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| name | String | Rate plan name |
| price | Decimal | Rate amount |
| startDate | DateTime | Valid from |
| endDate | DateTime | Valid until |

---

### 13. Staff
**Purpose**: Employee accounts

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| email | String | Login email |
| password | String | Hashed password |
| role | StaffRole | ADMIN, MANAGER, RECEPTIONIST, etc. |

---

### 14. MaintenanceLog
**Purpose**: Room maintenance tracking

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| issue | String | Problem description |
| status | String | PENDING, IN_PROGRESS, RESOLVED |
| reportedAt | DateTime | Issue report time |

---

### 15. AuditLog
**Purpose**: System-wide audit trail

| Field | Type | Description |
|-------|------|-------------|
| id | String | Primary key |
| entityType | String | Type of entity modified |
| action | String | CREATE, UPDATE, DELETE |
| changes | Json | Old and new values |

---

## Enumerations

### RoomStatus
- AVAILABLE
- OCCUPIED
- CLEANING
- MAINTENANCE
- OUT_OF_ORDER

### ReservationStatus
- PENDING
- CONFIRMED
- CHECKED_IN
- CHECKED_OUT
- CANCELLED
- NO_SHOW

### ReservationSource
- DIRECT
- BOOKING_COM
- AGODA
- EXPEDIA
- AIRBNB
- TRIP_COM
- PHONE
- WALK_IN
- OTHER

### PaymentStatus
- PENDING
- PROCESSING
- COMPLETED
- FAILED
- REFUNDED
- PARTIALLY_REFUNDED

### PaymentMethod
- CREDIT_CARD
- DEBIT_CARD
- CASH
- BANK_TRANSFER
- DIGITAL_WALLET
- OTHER

### OTAProvider
- BOOKING_COM
- AGODA
- EXPEDIA
- AIRBNB
- TRIP_COM

### StaffRole
- ADMIN
- MANAGER
- RECEPTIONIST
- HOUSEKEEPING
- MAINTENANCE

---

## Indexes

For optimal query performance, the following indexes are recommended:

```sql
-- Reservations by date range
CREATE INDEX idx_reservations_dates ON reservations(checkInDate, checkOutDate);

-- Reservations by status
CREATE INDEX idx_reservations_status ON reservations(status);

-- Audit logs by entity
CREATE INDEX idx_audit_entity ON audit_logs(entityType, entityId);

-- Audit logs by user
CREATE INDEX idx_audit_user ON audit_logs(userId);
```

---

## Database Setup

### Prerequisites
- PostgreSQL 14+
- Node.js 18+

### Installation

```bash
# Navigate to database package
cd packages/database

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed sample data
npm run db:seed
```

### Connection String Format

```
postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
```

Example:
```
postgresql://postgres:mypassword@localhost:5432/kiosk_hotel?schema=public
```

---

## Security Considerations

1. **Encryption**: All sensitive fields (apiKey, apiSecret, password) should be encrypted at rest
2. **Access Control**: Implement row-level security policies in PostgreSQL
3. **PCI Compliance**: Never store full credit card numbers; use payment gateway tokens
4. **GDPR**: Implement data retention and deletion policies for guest data
5. **Audit Trail**: All data modifications are logged in AuditLog

---

## Backup & Recovery

### Recommended Strategy

- **Automated Backups**: Daily at 2:00 AM
- **Retention**: 30 days
- **Point-in-time Recovery**: Enabled with 5-minute granularity
- **Testing**: Monthly restore drills

### Backup Command

```bash
pg_dump -h localhost -U postgres -d kiosk_hotel > backup_$(date +%Y%m%d).sql
```

---

## Scaling Considerations

### Horizontal Scaling
- Use read replicas for reporting queries
- Implement connection pooling (PgBouncer)
- Consider sharding by hotelId for multi-property deployments

### Vertical Scaling
- Monitor query performance with `EXPLAIN ANALYZE`
- Add indexes for frequently queried columns
- Optimize JSON columns with GIN indexes

---

## Migration Strategy

When making schema changes:

1. Create a new migration: `npm run db:migrate`
2. Test on staging environment
3. Back up production database
4. Apply migration with zero-downtime deployment
5. Verify data integrity

---

## Future Enhancements

Planned schema additions:

- [ ] Loyalty program tables
- [ ] Revenue management tables
- [ ] Housekeeping schedule tables
- [ ] Inventory management for POS
- [ ] Multi-currency support
- [ ] Document storage for guest IDs
