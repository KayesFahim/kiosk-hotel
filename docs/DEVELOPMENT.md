# Development Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **PostgreSQL** >= 14
- **Git**
- **Docker** (optional, for containerized development)

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd kiosk-hotel
```

### 2. Install Dependencies

```bash
# Install all workspace dependencies
npm install
```

This will install dependencies for all apps and packages in the monorepo.

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env
```

**Required Environment Variables**:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `STRIPE_SECRET_KEY` - Stripe payment key (for testing use test keys)

### 4. Database Setup

#### Option A: Using Docker (Recommended)

```bash
# Start PostgreSQL and Redis containers
docker-compose up -d postgres redis

# Wait for containers to be healthy
docker-compose ps
```

#### Option B: Local PostgreSQL

Install PostgreSQL locally and create a database:

```bash
createdb kiosk_hotel
```

### 5. Database Migrations

```bash
# Navigate to database package
cd packages/database

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed sample data
npm run db:seed
```

### 6. Start Development Servers

```bash
# Return to root directory
cd ../..

# Start all services (kiosk, admin, API)
npm run dev
```

This will start:
- **Kiosk Interface**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3001
- **API Service**: http://localhost:4000

#### Start Individual Services

```bash
# Start only kiosk
npm run dev:kiosk

# Start only admin
npm run dev:admin

# Start only API
npm run dev:api
```

## Project Structure

```
kiosk-hotel/
├── apps/
│   ├── kiosk/           # Guest-facing kiosk (Next.js)
│   ├── admin/           # Admin dashboard (Next.js)
│   └── api/             # Backend API (Node.js + Express)
├── packages/
│   ├── shared/          # Shared types, utilities
│   ├── ui/              # Shared UI components
│   └── database/        # Prisma schema and migrations
├── docs/                # Documentation
├── turbo.json           # Turborepo configuration
├── package.json         # Root package.json
└── docker-compose.yml   # Docker services
```

## Development Workflow

### Adding New Features

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes** to relevant apps/packages

3. **Test your changes** locally

4. **Commit with descriptive messages**:
   ```bash
   git commit -m "feat: add new reservation feature"
   ```

5. **Push and create a pull request**

### Database Changes

When modifying the database schema:

```bash
# Edit schema
nano packages/database/prisma/schema.prisma

# Create migration
cd packages/database
npm run db:migrate

# Generate new Prisma client
npm run db:generate
```

### Adding Dependencies

#### To a specific app:

```bash
# Add to kiosk
npm install <package> --workspace=apps/kiosk

# Add to API
npm install <package> --workspace=apps/api
```

#### To shared package:

```bash
npm install <package> --workspace=packages/shared
```

## Code Quality

### Linting

```bash
# Lint all packages
npm run lint

# Lint specific app
npm run lint --workspace=apps/kiosk
```

### Type Checking

TypeScript is enabled for all projects. Check types:

```bash
# Check types in all projects
npm run build
```

## Testing

### Unit Tests (Coming Soon)

```bash
npm run test
```

### API Testing

Use tools like Postman or curl:

```bash
# Health check
curl http://localhost:4000/health

# Get all reservations
curl http://localhost:4000/api/reservations
```

## Debugging

### API Debugging

Logs are output to console and files:
- Error logs: `apps/api/logs/error.log`
- All logs: `apps/api/logs/combined.log`

### Frontend Debugging

Use React DevTools and browser developer tools.

### Database Debugging

```bash
# Open Prisma Studio
cd packages/database
npm run db:studio
```

This opens a GUI at http://localhost:5555 to browse and edit database records.

## Common Issues

### Port Already in Use

If ports are already in use, modify the port in respective config files:
- Kiosk: `apps/kiosk/package.json` (change `next dev -p 3000`)
- Admin: `apps/admin/package.json` (change `next dev -p 3001`)
- API: `.env` (change `API_PORT`)

### Database Connection Failed

Check:
1. PostgreSQL is running: `docker-compose ps` or `pg_isready`
2. Database credentials in `.env` are correct
3. Database exists: `psql -l`

### Module Not Found

```bash
# Clean all node_modules and reinstall
rm -rf node_modules apps/*/node_modules packages/*/node_modules
npm install
```

## Performance Optimization

### Build for Production

```bash
# Build all apps
npm run build

# Build specific app
npm run build --workspace=apps/kiosk
```

### Analyzing Bundle Size

```bash
# Next.js bundle analyzer (add to next.config.ts if needed)
npm install @next/bundle-analyzer
```

## Docker Development

### Full Stack with Docker

```bash
# Build all services
docker-compose build

# Start all services
docker-compose up

# View logs
docker-compose logs -f api
```

## Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| NODE_ENV | Environment mode | development | No |
| DATABASE_URL | PostgreSQL connection | - | Yes |
| API_PORT | API server port | 4000 | No |
| JWT_SECRET | JWT signing key | - | Yes |
| STRIPE_SECRET_KEY | Stripe API key | - | Yes |

See `.env.example` for full list.

## IDE Setup

### VS Code (Recommended)

Install recommended extensions:
- ESLint
- Prettier
- Prisma
- Tailwind CSS IntelliSense

Settings (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.preferences.importModuleSpecifier": "relative"
}
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment instructions.

## Contributing

1. Follow code style guidelines
2. Write meaningful commit messages
3. Add tests for new features
4. Update documentation
5. Create detailed pull requests

## Support

- Check [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
- Review [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for database structure
- See [OTA_INTEGRATION.md](./OTA_INTEGRATION.md) for OTA setup

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Turborepo Handbook](https://turbo.build/repo/docs)
