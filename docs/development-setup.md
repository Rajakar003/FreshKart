# Development Setup Guide

## Prerequisites

- **Node.js**: v18 or higher
- **pnpm**: v8 or higher (`npm i -g pnpm`)
- **PostgreSQL**: Running locally or accessible
- **Docker**: For containerized database

## Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd d:\Grocery
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Configure Environment Variables

#### Backend (`apps/backend/.env`)
```env
NODE_ENV=development
PORT=3000

DATABASE_URL="postgresql://postgres:password@localhost:5432/app_db"

JWT_SECRET=replace_with_secure_secret_min_32_chars

FRONTEND_URL=http://localhost:5173
```

#### Frontend (`apps/frontend/.env`)
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### 4. Start PostgreSQL
Using Docker:
```bash
docker-compose up postgres -d
```

Or use local installation.

### 5. Set Up Database
```bash
pnpm db:migrate
```

### 6. Seed Database (Optional)
```bash
pnpm db:seed
```

### 7. Start Development Servers
Backend:
```bash
pnpm dev --filter backend
```

Frontend:
```bash
pnpm dev --filter frontend
```

### 8. Access Applications
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **API Docs**: http://localhost:3000/api/docs
- **Prisma Studio**: http://localhost:5555

## Development Scripts

| Script | Description |
|--------|-------------|
| `pnpm install` | Install all dependencies |
| `pnpm dev` | Start both frontend and backend |
| `pnpm build` | Build both applications |
| `pnpm lint` | Run linting |
| `pnpm format` | Format code |
| `pnpm test` | Run all tests |
| `pnpm test:e2e` | Run end-to-end tests |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:migrate` | Run database migrations |
| `pnpm db:seed` | Seed database with test data |
| `pnpm db:studio` | Open Prisma Studio |

## IDE Setup

### Recommended Extensions
- ESLint
- Prettier - Code formatter
- Prisma
- Tailwind CSS IntelliSense
- TypeScript
- NestJS

### VS Code Settings
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "tailwindCSS.includeLanguages": {
    "javascript": "javascriptreact",
    "typescriptreact": "typescriptreact"
  }
}
```

## Debugging

### Backend Debug
```bash
pnpm --filter backend start:debug
```

### Frontend Debug
```bash
pnpm --filter frontend dev
```

## Common Issues

### Database Connection Failed
1. Verify PostgreSQL is running
2. Check `DATABASE_URL` format
3. Ensure correct credentials

### Port Already in Use
- Backend default: 3000
- Frontend default: 5173
- Change port in `.env` file

### Prisma Client Not Generated
Run `pnpm db:generate`