FEAT-001: Full-Stack Project Setup
1. Project Overview

Initialize a scalable full-stack application using:

Backend: NestJS
ORM: Prisma
Database: PostgreSQL
Frontend: React.js
Language: TypeScript
Frontend tooling: Vite
Package manager: pnpm
Architecture: Monorepo
2. Project Objectives
Establish a maintainable project architecture.
Separate frontend and backend applications.
Implement centralized database management using Prisma.
Establish reusable components and modules.
Configure API communication.
Establish coding standards and testing practices.
Support future feature development.
Support Claude Code multi-agent development.
3. Technology Stack
Backend
NestJS
TypeScript
Prisma ORM
PostgreSQL
class-validator
class-transformer
Swagger
JWT authentication foundation
Jest
Frontend
React.js
TypeScript
Vite
React Router
Axios
TanStack Query
React Hook Form
Zod
Tailwind CSS
Vitest
React Testing Library
Development Tools
Git
pnpm workspaces
Docker
Docker Compose
ESLint
Prettier

Use compatible stable versions and commit the lockfile.

4. Project Folder Structure
text
project-root/
│
├── apps/
│   ├── backend/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── migrations/
│   │   │   └── seed.ts
│   │   ├── src/
│   │   │   ├── common/
│   │   │   ├── config/
│   │   │   ├── database/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   └── health/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── test/
│   │   ├── .env.example
│   │   └── package.json
│   │
│   └── frontend/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── features/
│       │   │   ├── auth/
│       │   │   └── users/
│       │   ├── hooks/
│       │   ├── layouts/
│       │   ├── lib/
│       │   ├── pages/
│       │   ├── routes/
│       │   ├── services/
│       │   ├── types/
│       │   ├── utils/
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── .env.example
│       └── package.json
│
├── packages/
│   └── shared/
│       ├── src/
│       └── package.json
│
├── requirements/
├── docs/
├── .claude/
├── docker/
├── docker-compose.yml
├── pnpm-workspace.yaml
├── package.json
├── .gitignore
├── CLAUDE.md
└── README.md

5. Backend Requirements
5.1 NestJS Initialization
Initialize NestJS application.
Configure TypeScript.
Configure environment variables.
Configure global validation.
Configure exception handling.
Configure centralized logging.
Configure API versioning.
Configure CORS.
Configure Swagger.
Create health-check endpoint.
5.2 Backend Architecture

Follow modular architecture.

Each feature must contain appropriate:

Module
Controller
Service
DTO
Tests

Responsibilities:

Controllers handle HTTP requests.
Services contain business logic.
DTOs validate requests.
Modules organize feature functionality.
Prisma handles database operations.
5.3 Initial Backend Modules

Create:

Auth Module
Users Module
Health Module
Database Module
Configuration Module
5.4 Prisma Integration
Configure Prisma ORM.
Connect PostgreSQL.
Create Prisma schema.
Create Prisma service.
Configure database migrations.
Configure seed scripts.
Generate Prisma Client.
Implement database connection lifecycle.
Document database conventions.

All database access must use Prisma.

5.5 Initial Database Model

Create a User model with:

id
name
email
password
isActive
createdAt
updatedAt

Requirements:

UUID primary key.
Unique email.
Secure password hashing.
Appropriate indexes.
Created and updated timestamps.

Never store plaintext passwords.

5.6 API Standards

Base URL:

/api/v1

Initial endpoints:

Method	Endpoint	Purpose
GET	/api/v1/health	Health check
GET	/api/v1/users	List users
GET	/api/v1/users/:id	User details
POST	/api/v1/users	Create user
PATCH	/api/v1/users/:id	Update user
DELETE	/api/v1/users/:id	Delete user

Protect user endpoints with appropriate authentication and authorization.

5.7 API Response Format

Success:

json
{
  "success": true,
  "message": "Request successful",
  "data": {}
}


Error:

json
{
  "success": false,
  "message": "Request failed",
  "errors": []
}


Use appropriate HTTP status codes.

6. Frontend Requirements
6.1 React Initialization
Initialize React using Vite.
Configure TypeScript strict mode.
Configure React Router.
Configure Axios.
Configure TanStack Query.
Configure React Hook Form.
Configure Zod.
Configure Tailwind CSS.
Configure ESLint and Prettier.
6.2 Frontend Architecture

Use feature-based architecture.

Components must be reusable.

Keep API services separate from UI components.

Keep business logic separate from presentation logic.

6.3 Initial Screens

Create:

Home Page
Login Page
User Listing Page
Create User Page
Edit User Page
Not Found Page
6.4 Frontend Standards
Use functional components.
Use TypeScript interfaces and types.
Implement responsive layouts.
Implement reusable UI components.
Implement centralized API configuration.
Handle API errors consistently.
Handle loading, success and empty states.
Implement form validation.
Avoid duplicated logic.
7. Shared Package

Create packages/shared for:

Common TypeScript types.
API interfaces.
Shared enums.
Shared constants.
Frontend-compatible utilities.

Never expose Prisma server-side models or sensitive database fields to the frontend.

8. Environment Configuration
Backend

Create .env.example:

env
NODE_ENV=development
PORT=3000

DATABASE_URL="postgresql://postgres:password@localhost:5432/app_db"

JWT_SECRET=replace_with_secure_secret

FRONTEND_URL=http://localhost:5173

Frontend

Create .env.example:

env
VITE_API_BASE_URL=http://localhost:3000/api/v1


Requirements:

Never commit actual secrets.
Validate required environment variables.
Maintain separate environment configurations.
Never expose backend secrets to frontend code.
9. Docker Configuration

Create Docker Compose configuration.

Services:

PostgreSQL
Optional database administration tool

Requirements:

Persistent database volume.
Environment-based credentials.
Database health checks.
Configurable ports.
Reliable application connectivity.
10. Root Development Scripts

Configure pnpm workspace scripts.

Required commands:

bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm format
pnpm test
pnpm test:e2e
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm db:studio


Every command must execute its intended operation.

11. Security Requirements
Secure password hashing.
Request validation.
Authentication and authorization.
CORS restrictions.
Environment-based secrets.
Secure database access.
Rate limiting.
Secure error handling.
Avoid exposing sensitive information.
Secure HTTP headers.
12. Testing Requirements
Backend
Application bootstrap tests.
Prisma connection tests.
Health endpoint tests.
User service unit tests.
Controller tests.
DTO validation tests.
API integration tests.
Frontend
Application rendering tests.
Routing tests.
Component tests.
Form validation tests.
API integration tests.
Error handling tests.
Integration
Frontend/backend communication.
Database connectivity.
User creation.
User listing.
User update.
Authentication foundation.
13. Documentation Requirements

Create:

README.md
docs/architecture.md
docs/database.md
docs/api-documentation.md
docs/development-setup.md
docs/deployment.md

Documentation must reflect the actual implementation.

14. Claude Code Agent Responsibilities
Project Architect
Define monorepo architecture.
Define package boundaries.
Establish coding standards.
Define integration contracts.
Review technical decisions.
Designer
Create design system.
Define typography and colors.
Design initial screens.
Define responsive behavior.
Define reusable components.
Backend Developer
Initialize NestJS.
Configure Prisma.
Configure PostgreSQL.
Implement backend modules.
Configure API documentation.
Write backend tests.
Frontend Developer
Initialize React and Vite.
Configure routing.
Configure API client.
Implement UI components.
Implement initial screens.
Write frontend tests.
Tester
Validate application startup.
Validate database connectivity.
Test APIs.
Test frontend.
Test integration.
Execute regression tests.
Prepare QA report.
15. Implementation Phases
Phase 1: Architecture
Review requirements.
Finalize architecture.
Initialize monorepo.
Configure pnpm workspaces.
Document technical decisions.
Phase 2: Backend
Initialize NestJS.
Configure TypeScript.
Configure Prisma.
Configure PostgreSQL.
Create database schema.
Configure migrations.
Create initial modules.
Configure Swagger.
Implement validation.
Write backend tests.
Phase 3: Frontend
Initialize React and Vite.
Configure TypeScript.
Configure Tailwind CSS.
Configure routing.
Configure Axios.
Configure TanStack Query.
Create reusable components.
Implement initial screens.
Write frontend tests.
Phase 4: Integration
Connect frontend and backend.
Verify API communication.
Verify database operations.
Validate error handling.
Verify environment configuration.
Phase 5: DevOps and Documentation
Configure Docker Compose.
Configure development scripts.
Configure linting.
Configure formatting.
Create project documentation.
Phase 6: Testing and Completion
Execute backend tests.
Execute frontend tests.
Execute integration tests.
Execute regression tests.
Resolve critical and high-severity defects.
Review documentation.
Obtain final approval.
16. Acceptance Criteria
Project
Monorepo is configured.
pnpm workspace works.
Dependencies install successfully.
Frontend and backend are independently buildable.
Backend
NestJS starts successfully.
Prisma Client generates successfully.
PostgreSQL connection works.
Migrations execute successfully.
Swagger documentation is accessible.
Health endpoint works.
Validation and exception handling work.
Frontend
React application starts successfully.
TypeScript configuration works.
Routing works.
API client works.
Initial screens render.
Responsive layout works.
Integration
Frontend communicates with backend.
Backend communicates with PostgreSQL.
User creation works.
User listing works.
User update works.
Quality
Lint passes.
Formatting checks pass.
Backend tests pass.
Frontend tests pass.
Integration tests pass.
Documentation is complete.
No unresolved critical or high-severity defects.
17. Definition of Done

A developer must be able to:

Clone the repository.
Install dependencies using pnpm.
Configure environment variables.
Start PostgreSQL through Docker Compose.
Run Prisma migrations.
Start NestJS.
Start React.
Access Swagger documentation.
Navigate the initial application screens.
Execute the test suites successfully.
18. Mandatory Development Rules
Inspect existing repository before modifications.
Preserve existing functionality.
Follow modular architecture.
Use TypeScript across applications.
Use Prisma as the only ORM.
Keep frontend and backend independently buildable.
Do not hardcode secrets.
Avoid unnecessary dependencies.
Document architectural decisions.
Reference FEAT-001 in implementation tasks.
Never claim tests passed without executing them.
Do not mark the feature complete before acceptance criteria are verified.
19. Expected Deliverables
Complete monorepo.
NestJS backend.
Prisma integration.
PostgreSQL configuration.
React frontend.
Shared TypeScript package.
Docker Compose configuration.
Environment example files.
Database migrations.
Swagger documentation.
Automated test suites.
Setup documentation.
Agent implementation reports.
Final QA report.

Requirement ID: FEAT-001

Final Status: Pending implementation and QA approval.