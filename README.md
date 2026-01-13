# Kiosk Hotel - Fully Automated Hotel Management System

A comprehensive hotel automation platform featuring self-service kiosks, POS system, and multi-OTA integration.

## 🏨 Features

- **Self Check-in/Check-out Kiosks** - Guest-facing touchscreen interface
- **POS System** - Sales tracking and settlement management
- **Property Management System (PMS)** - Reservation and room management
- **Multi-OTA Integration** - Connect with Agoda, Booking.com, Airbnb, Expedia, Trip.com
- **Smart Door Lock Integration** - Automated room access control
- **Payment Processing** - Secure payment gateway integration
- **Admin Dashboard** - Comprehensive hotel operations management

## 🛠 Tech Stack

- **Frontend**: Next.js 14+ with App Router
- **UI Library**: shadcn/ui (Radix UI + Tailwind CSS)
- **Backend**: Node.js + Express
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + NextAuth.js
- **Payment**: Stripe/PayPal integration ready
- **Monorepo**: Turborepo for efficient builds

## 📁 Project Structure

```
kiosk-hotel/
├── apps/
│   ├── kiosk/          # Guest-facing kiosk interface
│   ├── admin/          # Hotel admin dashboard
│   └── api/            # Backend API service
├── packages/
│   ├── shared/         # Shared types, utilities
│   ├── ui/             # Shared UI components
│   └── database/       # Database schemas and migrations
└── docs/               # Architecture and API documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Run database migrations
npm run db:migrate

# Start development servers
npm run dev
```

### Development Commands

```bash
# Run all services
npm run dev

# Run specific service
npm run dev:kiosk    # Kiosk interface
npm run dev:admin    # Admin dashboard
npm run dev:api      # Backend API

# Build all services
npm run build

# Lint all services
npm run lint
```

## 🏗 Architecture

This project follows a microservices architecture with:

- **OTA-Independent Design** - Abstraction layer for easy OTA integration
- **Scalable Infrastructure** - Horizontal scaling support
- **Modular Services** - Independent deployment capability
- **Secure by Default** - Industry-standard security practices

See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed documentation.

## 🔌 OTA Integrations

Supported platforms:
- Agoda
- Booking.com
- Airbnb
- Expedia
- Trip.com

See [OTA_INTEGRATION.md](./docs/OTA_INTEGRATION.md) for integration details.

## 📄 License

Proprietary - All rights reserved

## 🤝 Contributing

This is a commercial project. Contact the project owner for contribution guidelines.
