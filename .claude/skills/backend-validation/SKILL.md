---
name: backend-validation
description: Implement request validation using class-validator and class-transformer with consistent error handling.
associated-agent: backend-developer
---

# Backend Validation Skill

## Standards

### DTO Validation
- Use `class-validator` decorators on all DTO properties
- Use `class-transformer` for type conversion
- Separate Create and Update DTOs (Update uses `@IsOptional()`)
- Use `PartialType()` for update DTOs

### Common Validators
- `@IsString()`, `@IsEmail()`, `@IsNumber()`, `@IsBoolean()`
- `@IsOptional()`, `@IsNotEmpty()`, `@IsUUID()`
- `@Min()`, `@Max()`, `@Length()`, `@Matches()`
- `@IsEnum()`, `@IsArray()`, `@ArrayMinSize()`
- `@IsDateString()`, `@IsOptional()`

### Nested Validation
- Use `@ValidateNested()` with `@Type(() => NestedDto)`
- Validate arrays with `@IsArray()` + `@ValidateNested({ each: true })`

### Custom Validators
- Create `@ValidatorConstraint()` classes for business logic validation
- Register with `@Validate()` decorator

### Global ValidationPipe
```typescript
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,          // Strip unknown properties
  forbidNonWhitelisted: true,
  transform: true,          // Auto-transform types
  transformOptions: { enableImplicitConversion: true },
}));
```

### Error Response Mapping
- Map validation errors to standard error format
- Include field name and constraint message
- Return 400 Bad Request for validation failures

## Rules
- All API inputs must be validated
- Never trust client data
- Whitelist unknown properties
- Transform types properly
- Provide clear error messages

## Deliverables
- Validated DTOs for all endpoints
- Global ValidationPipe configuration
- Custom validators where needed
- Consistent error responses

## Verification
- Invalid inputs return 400
- Error messages include field and reason
- Unknown properties stripped
- Type conversion works