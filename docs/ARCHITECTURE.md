# System Architecture - Kiosk Hotel Management System

## Overview

The Kiosk Hotel Management System is a fully automated hotel solution built with a microservices architecture to support self-service operations, multi-channel distribution, and scalable operations.

## Architecture Principles

1. **OTA-Independent Design**: Abstract OTA integrations behind a unified interface
2. **Scalability**: Horizontal scaling support for all services
3. **Modularity**: Independent services that can be deployed separately
4. **Security First**: End-to-end encryption, secure authentication, PCI compliance
5. **Real-time Sync**: Event-driven architecture for instant updates

## System Components

### 1. Frontend Applications

#### Kiosk Interface (`apps/kiosk`)
- **Port**: 3000
- **Framework**: Next.js 14+ with App Router
- **Purpose**: Guest-facing self-service terminal
- **Features**:
  - Self check-in/check-out
  - Reservation lookup
  - Payment processing
  - Digital room key generation
  - Upsell opportunities
- **Deployment**: Edge locations, touch-screen optimized

#### Admin Dashboard (`apps/admin`)
- **Port**: 3001
- **Framework**: Next.js 14+ with App Router
- **Purpose**: Hotel management interface
- **Features**:
  - Reservation management
  - Room inventory control
  - OTA channel management
  - Revenue analytics
  - Guest management
  - POS operations
  - Staff management

### 2. Backend Services

#### API Service (`apps/api`)
- **Port**: 4000
- **Framework**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Purpose**: Core business logic and data management

**API Endpoints**:
```
/api/reservations     - Reservation CRUD operations
/api/rooms            - Room inventory management
/api/guests           - Guest profile management
/api/ota              - OTA channel integration
/api/pos              - Point of sale operations
/api/payments         - Payment processing
```

### 3. Shared Packages

#### Shared Library (`packages/shared`)
- TypeScript types and interfaces
- Common utilities
- Validation schemas (Zod)
- API client helpers

#### UI Components (`packages/ui`)
- Reusable shadcn/ui components
- Custom hotel-specific components

#### Database (`packages/database`)
- Prisma schema
- Migration files
- Seed data

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        External Services                     │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────┐   │
│  │ Booking │  │  Agoda  │  │ Expedia │  │   Stripe    │   │
│  │  .com   │  │         │  │         │  │  Payment    │   │
│  └────┬────┘  └────┬────┘  └────┬────┘  └──────┬──────┘   │
└───────┼────────────┼────────────┼───────────────┼──────────┘
        │            │            │               │
        └────────────┴────────────┴───────────────┘
                             │
                    ┌────────▼────────┐
                    │   OTA Adapter   │
                    │     Layer       │
                    └────────┬────────┘
                             │
        ┌────────────────────┴────────────────────┐
        │         API Service (Node.js)           │
        │  ┌──────────────────────────────────┐   │
        │  │      Business Logic Layer        │   │
        │  ├──────────────────────────────────┤   │
        │  │  Reservation │ POS │ Room Mgmt   │   │
        │  ├──────────────────────────────────┤   │
        │  │         Data Access Layer        │   │
        │  │          (Prisma ORM)            │   │
        │  └──────────────┬───────────────────┘   │
        └─────────────────┼───────────────────────┘
                          │
                    ┌─────▼─────┐
                    │ PostgreSQL│
                    │  Database │
                    └───────────┘
                          ▲
        ┌─────────────────┴─────────────────┐
        │                                   │
┌───────┴────────┐              ┌──────────┴─────────┐
│  Kiosk Client  │              │  Admin Dashboard   │
│   (Next.js)    │              │    (Next.js)       │
│   Port 3000    │              │    Port 3001       │
└────────────────┘              └────────────────────┘
```

## OTA Integration Architecture

### Channel Manager Pattern

The system uses a **Channel Manager Pattern** to abstract OTA-specific implementations:

```typescript
interface OTAAdapter {
  provider: 'booking' | 'agoda' | 'expedia' | 'airbnb' | 'trip';
  connect(credentials: OTACredentials): Promise<void>;
  syncInventory(rooms: Room[]): Promise<void>;
  syncRates(rates: Rate[]): Promise<void>;
  fetchReservations(from: Date, to: Date): Promise<Reservation[]>;
  updateReservation(id: string, data: ReservationUpdate): Promise<void>;
  cancelReservation(id: string): Promise<void>;
}
```

### Supported OTA Platforms

1. **Booking.com** - XML API integration
2. **Agoda** - YCS (Yield Control System) API
3. **Expedia** - EQC (Expedia QuickConnect) API
4. **Airbnb** - Host API
5. **Trip.com** - Open API

### OTA Sync Strategy

- **Real-time Updates**: Webhook-based for instant notifications
- **Batch Sync**: Scheduled sync every 15 minutes for inventory/rates
- **Conflict Resolution**: Last-write-wins with audit logging
- **Rate Parity**: Automated rate synchronization across all channels

## Database Schema (High-Level)

### Core Entities

```
Hotel
├── Rooms
│   ├── RoomTypes
│   └── RoomStatus
├── Reservations
│   ├── Guest
│   ├── Payment
│   └── OTASource
├── POS_Transactions
│   └── Settlement
└── OTA_Channels
    └── OTA_Mappings
```

## Security Architecture

### Authentication & Authorization

- **JWT-based authentication** for API access
- **Role-based access control (RBAC)**: Admin, Staff, Kiosk
- **API rate limiting**: Prevents abuse
- **CORS configuration**: Restricted origins

### Data Security

- **Encryption at rest**: Database encryption
- **Encryption in transit**: TLS 1.3
- **PCI DSS compliance**: For payment processing
- **GDPR compliance**: Data privacy controls

### Payment Security

- **Stripe integration** for PCI-compliant payment processing
- **Tokenization**: No storage of card details
- **3D Secure support**: Enhanced authentication

## Smart Lock Integration

### Architecture

```
API Service
    │
    ├── Smart Lock Service
    │       │
    │       ├── Lock Provider Adapter (e.g., Salto, Assa Abloy)
    │       │
    │       └── Access Control Logic
    │
    └── Check-in/out Process
            └── Automatic key generation
```

### Features

- **Remote unlock**: Via API commands
- **Temporary access codes**: Time-limited guest access
- **Audit trail**: All access events logged
- **Master key system**: For staff emergency access

## Scalability Strategy

### Horizontal Scaling

- **Stateless API**: Can run multiple instances
- **Load balancing**: NGINX or cloud load balancer
- **Database connection pooling**: Efficient resource usage

### Caching Strategy

- **Redis cache** for:
  - Session management
  - Frequently accessed data (room availability)
  - OTA sync status

### Performance Optimization

- **CDN**: Static assets served from edge
- **Database indexing**: Optimized queries
- **Lazy loading**: Frontend code splitting
- **API pagination**: Large dataset handling

## Deployment Architecture

### Development Environment

```
Local Development
├── Docker Compose
│   ├── PostgreSQL container
│   ├── Redis container
│   └── API service
├── Next.js dev servers (kiosk, admin)
└── Hot reload enabled
```

### Production Environment

```
Cloud Infrastructure (AWS/GCP/Azure)
├── Container Orchestration (Kubernetes/ECS)
│   ├── API Service (multiple replicas)
│   ├── Kiosk Frontend (edge deployment)
│   └── Admin Frontend
├── Managed PostgreSQL (RDS/Cloud SQL)
├── Redis Cache (ElastiCache/Memorystore)
├── Load Balancer
├── CDN (CloudFront/CloudFlare)
└── Monitoring & Logging
    ├── CloudWatch/Stackdriver
    └── Sentry for error tracking
```

## Monitoring & Observability

### Metrics

- API response times
- Error rates
- Database query performance
- OTA sync success rates
- Payment success rates

### Logging

- Structured JSON logging
- Log aggregation (ELK stack)
- Error tracking (Sentry)

### Alerts

- High error rates
- Failed OTA syncs
- Payment failures
- System downtime

## Disaster Recovery

### Backup Strategy

- **Database**: Daily automated backups with 30-day retention
- **Point-in-time recovery**: 5-minute granularity
- **Configuration backups**: Version controlled

### Failover

- **Multi-region deployment** option
- **Database replication** for high availability
- **Graceful degradation**: Offline mode for kiosks

## Future Enhancements

1. **Mobile App**: Guest mobile check-in
2. **AI Chatbot**: 24/7 guest support
3. **Dynamic Pricing**: AI-powered revenue management
4. **IoT Integration**: Smart room controls
5. **Multi-property**: Support for hotel chains
6. **Analytics Dashboard**: Advanced reporting and insights

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14+, React 18, TypeScript |
| UI Framework | shadcn/ui, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, NextAuth.js |
| Payment | Stripe |
| Caching | Redis |
| Monitoring | Winston, Sentry |
| Build Tool | Turborepo |
| Package Manager | npm |

## API Versioning

- Current Version: v1
- URL Pattern: `/api/v1/{resource}`
- Backward compatibility maintained for 6 months

## Conclusion

This architecture provides a solid foundation for a scalable, OTA-independent hotel automation system that can grow with business needs while maintaining security, performance, and reliability.
