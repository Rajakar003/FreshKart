# Testing Strategy

## Overview

Comprehensive testing strategy covering unit, integration, and end-to-end tests.

## Test Types

### Unit Tests
- **Scope**: Individual functions, methods, components
- **Tools**: 
  - Backend: Jest
  - Frontend: Vitest
- **Coverage Target**: 100% for services, logic functions
- **Mock**: External services, Prisma client

### Integration Tests
- **Scope**: Module boundaries, API endpoints
- **Tools**:
  - Backend: Jest + Supertest
  - Frontend: React Testing Library
- **Coverage Target**: All API routes
- **Mock**: Database (use in-memory or test DB)

### End-to-End Tests
- **Scope**: Complete user flows
- **Tools**: Cypress, Playwright
- **Coverage Target**: Critical user paths
- **Environment**: Clean test database

## Test File Organization

### Backend (`apps/backend/test/`)
```
test/
├── unit/
│   ├── user.service.spec.ts
│   └── auth.service.spec.ts
├── integration/
│   ├── users.controller.spec.ts
│   └── auth.controller.spec.ts
└── e2e/
    ├── users.e2e-spec.ts
    └── app.e2e-spec.ts
```

### Frontend (`apps/frontend/src/`)
```
src/
├── components/
│   ├── user-card/
│   │   ├── user-card.tsx
│   │   └── user-card.test.tsx
├── features/
│   ├── auth/
│   │   ├── auth.test.ts
│   │   └── login-form.test.tsx
└── services/
    └── api.test.ts
```

## Test Configuration

### Jest (Backend)
```typescript
// jest.config.js
module.exports = {
  moduleFileExtensions: ['js', 'html', 'ts'],
  rootDir: '.',
  testEnvironment: 'node',
  testRegex: '.*\\.spec\\.ts$',
  coverageDirectory: '../coverage',
  collectCoverageFrom: ['src/**/*.ts'],
  setupFilesAfterEnv: ['<rootDir>/test/setup.ts'],
};
```

### Vitest (Frontend)
```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
    coverage: {
      reporter: ['text', 'json', 'html'],
    },
  },
});
```

## Running Tests

```bash
# Backend
pnpm test                    # Unit tests
pnpm test:integration       # Integration tests
pnpm test:e2e              # E2E tests

# Frontend
pnpm test                    # All tests
pnpm test:unit              # Unit tests
pnpm test:ui               # UI tests in browser

# With coverage
pnpm test --coverage
```

## Mocking Strategy

### Backend
- Mock Prisma: `jest.mock('@prisma/client')`
- Mock external APIs: `jest.mock('axios')`
- Use `jest.mocked()` for typed mocks

### Frontend
- Mock API calls: `msw` (Mock Service Worker)
- Mock browser APIs: jest-dom
- Use `vi.mock()` for Vitest

## CI/CD Integration

### GitHub Actions
```yaml
- name: Run tests
  run: pnpm test --coverage

- name: Upload coverage
  uses: codecov/codecov-action@v3
```

### Coverage Gates
- PR: 80% line coverage
- Main branch: 90% line coverage

## Test Data Management

### Factories
- Create factory functions for test data
- Use `faker` for realistic data
- Separate factories by feature

```typescript
// test/factories/user.factory.ts
export function createUserFactory(overrides?: Partial<User>) {
  return {
    id: faker.string.uuid(),
    email: faker.internet.email(),
    name: faker.person.fullName(),
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}
```

## Performance Testing

### Load Testing
- Tools: k6, artillery
- Run in CI on schedule
- Monitor response times

### Benchmarks
- Use `benchmark` for algorithm testing
- Compare performance before/after changes

## Test Reporting

### Unit Test Report
- Pass/fail count
- Coverage percentage
- Failed assertions

### Integration Test Report
- Endpoint test results
- Response validation
- Database state verification

### E2E Test Report
- Browser screenshots on failure
- Video recordings
- Performance metrics

## Best Practices

1. **Write tests first** (TDD optional but recommended)
2. **Test behavior, not implementation**
3. **One assertion per test** (for clear failures)
4. **Use descriptive test names**
5. **Clean up test data**
6. **Run tests locally before PR**
7. **Fix flakiness immediately**