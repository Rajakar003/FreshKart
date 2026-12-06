---
name: backend-testing
description: Write comprehensive unit, integration, and e2e tests for NestJS backend using Jest and supertest.
associated-agent: backend-developer
---

# Backend Testing Skill

## Standards

### Unit Tests
- Test services in isolation
- Mock Prisma and external dependencies
- Use `jest.mock()` or `jest.fn()`
- Test success and error paths
- Use `describe()` and `it()` blocks

### Integration Tests
- Test controllers with real services
- Use `@nestjs/testing` `Test.createTestingModule()`
- Configure in-memory database for Prisma (or test DB)
- Test full request/response cycle

### E2E Tests
- Test complete application flow
- Use `supertest` for HTTP requests
- Use real database (isolated test DB)
- Clean up between tests

### Testing Patterns
```typescript
// Unit test service
describe('UserService', () => {
  let service: UserService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [UserService, PrismaService],
    }).compile();

    service = module.get<UserService>(UserService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

// Integration test controller
describe('UserController', () => {
  let controller: UserController;
  let service: UserService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [UserController],
      providers: [UserService],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get<UserService>(UserService);
  });
});
```

### Test Coverage
- Services: 100% coverage
- Controllers: 100% route coverage
- DTOs: validation tests for all rules
- Guards: authentication/authorization tests
- Exception filters: error path tests

### Mocking Strategy
- Mock Prisma Service for unit tests
- Use `jest-mock-extended` for typed mocks
- Provide mock implementations for external services

### Test Data
- Use factory functions for consistent test data
- Seed test database before suites
- Clean up after each test

## Rules
- Tests must pass before code is considered complete
- Use proper test setup/teardown
- Mock external services
- Test both success and failure scenarios
- Never commit failing tests

## Deliverables
- Unit tests for all services
- Unit tests for all controllers
- DTO validation tests
- Integration tests for APIs
- E2E tests for critical flows
- Test script in package.json

## Verification
- `pnpm test` passes
- Coverage maintained at 80%+
- All validation rules tested
- Error paths tested