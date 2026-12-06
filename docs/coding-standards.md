# Coding Standards

## TypeScript Standards

### Type Safety
- Use TypeScript strict mode
- Enable all strict checks in `tsconfig.json`
- Never use `any` type - use `unknown` if necessary
- Use explicit return types on all functions
- Export types from separate `types.ts` or `types/` folder

### Naming Conventions
| Type | Convention | Example |
|------|------------|---------|
| Interfaces | I or no prefix | `User`, `IUser` |
| Types | PascalCase | `UserType`, `Role` |
| Enums | PascalCase | `UserRole`, `OrderStatus` |
| Functions | camelCase | `getUserById()`, `isActive()` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |
| Files | kebab-case | `user.service.ts` |
| Directories | kebab-case | `user-module/` |

### Code Organization
- Group imports: external → internal → types
- Use barrel exports (`index.ts`) for clean imports
- Keep files under 300 lines
- One class/function per file where possible

## Backend Standards (NestJS)

### Module Structure
```
feature/
  ├── feature.module.ts
  ├── feature.controller.ts
  ├── feature.service.ts
  ├── dto/
  │   ├── create-feature.dto.ts
  │   └── update-feature.dto.ts
  └── tests/
      ├── feature.controller.spec.ts
      └── feature.service.spec.ts
```

### Service Methods
- Use async/await
- Validate inputs before processing
- Use transactions for multi-step operations
- Return typed responses, not entities directly

### Controller Methods
- Thin controllers, delegate to services
- Use DTOs for all requests
- Handle exceptions with filters
- Apply decorators consistently

### Error Handling
```typescript
// Throw specific exceptions
if (!user) {
  throw new NotFoundException(`User ${id} not found`);
}

// Validation errors
throw new BadRequestException('Invalid email format');

// Auth errors
throw new UnauthorizedException('Invalid credentials');
```

## Frontend Standards (React)

### Component Structure
```tsx
interface Props {
  userId: string;
  className?: string;
}

export const UserCard: React.FC<Props> = ({ userId, className }) => {
  return (
    <div className={cn('card', className)}>
      {/* component content */}
    </div>
  );
};
```

### Hooks
- Use custom hooks for reusable logic
- Follow `use` prefix convention
- Return object with data and methods

### State Management
- Use TanStack Query for server state
- Use React Context/useReducer for local state
- Lift state up or use custom hooks
- Avoid prop drilling

### API Integration
```typescript
// services/api.ts
export const userService = {
  getAll: () => api.get<User[]>('/users'),
  getById: (id: string) => api.get<User>(`/users/${id}`),
  create: (data: CreateUserDto) => api.post<User>('/users', data),
};
```

## Shared Package Standards

### Package: `packages/shared/`

- **Types**: `src/types/user.types.ts`
- **Interfaces**: `src/interfaces/api.interfaces.ts`
- **Enums**: `src/enums/role.enums.ts`
- **Constants**: `src/constants/app.constants.ts`
- **Utils**: `src/utils/date.utils.ts` (frontend only!)

### Rules
- No Node.js APIs (fs, path, etc.)
- No Prisma models
- No database logic
- Pure TypeScript only

## File Headers
```typescript
/**
 * User service
 * @module UserModule
 * @description Business logic for user operations
 * @author Your Name
 * @date 2024-01-01
 */
```

## Import Order
```typescript
// External libraries
import { Injectable } from '@nestjs/common';
import { z } from 'zod';

// Internal modules
import { PrismaService } from '../prisma.service';
import { Config } from '../../config';

// Types
import { User } from '../../types/user.types';

// Constants
import { USER_ROLES } from '../../constants/app.constants';
```

## Testing Standards

### Unit Tests
- Test in `tests/` folder within module
- Mock external dependencies
- Test success and error paths
- Use descriptive test names

### E2E Tests
- Test full request/response cycle
- Use real database (isolated test DB)
- Clean up between tests

## Security Standards

### Input Validation
- Validate all external inputs
- Use parameterized queries (Prisma handles this)
- Sanitize user data

### Authentication
- Hash passwords with bcrypt (12 rounds)
- Never store plaintext passwords
- Use HttpOnly cookies for tokens (recommendation)

### Secrets Management
- Never commit `.env` files
- Use environment variables
- Validate required vars at startup

## Documentation Standards

### Comments
- JSDoc for public APIs
- Inline comments for complex logic
- Keep comments updated

### README.md
- Each app package has README.md
- Document setup, scripts, endpoints