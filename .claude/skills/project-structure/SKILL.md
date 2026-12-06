---
name: project-structure
description: Establish and maintain monorepo folder structure, package dependencies, and workspace configuration.
associated-agent: project-architect
---

# Project Structure Skill

## Objective
Create a consistent monorepo structure using pnpm workspaces that separates frontend and backend while sharing common code.

## Skills Used By
- **Project Architect Agent**: Define structure
- **Backend Developer Agent**: Implement backend packages
- **Frontend Developer Agent**: Implement frontend packages

## Monorepo Structure

```
project-root/
├── apps/                          # Application packages
│   ├── backend/                    # NestJS backend
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── migrations/
│   │   │   └── seed.ts
│   │   ├── src/
│   │   │   ├── common/            # Shared utilities, guards, interceptors
│   │   │   ├── config/             # Configuration module
│   │   │   ├── database/           # Prisma service
│   │   │   ├── modules/           # Feature modules
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   └── health/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── test/
│   │   ├── .env.example
│   │   └── package.json
│   │
│   └── frontend/                   # React frontend
│   │   ├── src/
│   │   │   ├── assets/
│   │   │   ├── components/         # Reusable UI components
│   │   │   ├── features/           # Feature-specific components
│   │   │   │   ├── auth/
│   │   │   │   └── users/
│   │   │   ├── hooks/
│   │   │   ├── layouts/
│   │   │   ├── lib/
│   │   │   ├── pages/
│   │   │   ├── routes/
│   │   │   ├── services/           # API client services
│   │   │   ├── types/
│   │   │   ├── utils/
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── .env.example
│   │   └── package.json
│   │
├── packages/                      # Shared packages
│   └── shared/                      # Shared code
│       ├── src/
│       │   ├── types/             # Shared TypeScript types
│       │   ├── interfaces/        # API interface definitions
│       │   ├── enums/             # Shared enums
│       │   ├── constants/         # Shared constants
│       │   └── utils/             # Frontend utilities only
│       └── package.json
│
├── requirements/                   # Requirements management
├── docs/                          # Documentation
├── .claude/                       # Claude Code configuration
├── docker/                        # Docker configuration
├── docker-compose.yml
├── pnpm-workspace.yaml
├── package.json
├── .gitignore
├── CLAUDE.md
└── README.md
```

## package.json Scripts (Root)

```json
{
  "scripts": {
    "install": "pnpm install",
    "dev": "pnpm --filter backend dev && pnpm --filter frontend dev",
    "build": "pnpm --filter backend build && pnpm --filter frontend build",
    "lint": "pnpm --filter backend lint && pnpm --filter frontend lint",
    "format": "pnpm --filter backend format && pnpm --filter frontend format",
    "test": "pnpm --filter backend test && pnpm --filter frontend test",
    "test:e2e": "pnpm --filter backend test:e2e",
    "db:generate": "pnpm --filter backend db:generate",
    "db:migrate": "pnpm --filter backend db:migrate",
    "db:seed": "pnpm --filter backend db:seed",
    "db:studio": "pnpm --filter backend db:studio"
  }
}
```

## pnpm-workspace.yaml

```yaml
packages:
  - "apps/backend"
  - "apps/frontend"
  - "packages/*"
```

## Rules
- Frontend packages must not import backend Prisma models
- Shared package must be pure TypeScript (no Node.js APIs)
- Each app must be independently buildable
- Never import from parent package unless explicitly allowed
- Use path aliases for clean imports

## Deliverables
- pnpm-workspace.yaml configuration
- package.json with workspace scripts
- .gitignore with appropriate ignores
- Project structure documented in docs/architecture.md