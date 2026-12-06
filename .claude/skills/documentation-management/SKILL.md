---
name: documentation-management
description: Maintain project documentation including architecture, API, design, and development guidelines.
associated-agent: project-orchestrator
---

# Documentation Management Skill

## Objective
Create, organize, and maintain comprehensive documentation that supports development, onboarding, and knowledge transfer.

## Documentation Types

### 1. Architecture Documentation
- System overview (docs/architecture.md)
- Module structure
- Data flow diagrams
- Component relationships

### 2. API Documentation
- Endpoint specifications (docs/api-documentation.md)
- Request/response schemas
- Authentication flow
- Error codes
- Rate limits

### 3. Design Documentation
- Design system (docs/design-system.md)
- Component specifications
- UI patterns
- Accessibility guidelines
- Responsive rules

### 4. Development Documentation
- Development setup (docs/development-setup.md)
- Coding standards (docs/coding-standards.md)
- Testing strategy (docs/testing-strategy.md)
- Security guidelines (docs/security-guidelines.md)
- Deployment guide (docs/deployment.md)

### 5. Database Documentation
- Schema design (docs/database.md)
- Model relationships
- Indexes
- Migrations

## Documentation Structure

### Markdown Standards
- Use clear headings (H1-H4)
- Use tables for structured data
- Use code blocks for examples
- Use bullet points for lists
- Keep paragraphs short

### File Organization
```
docs/
├── README.md              # Documentation index
├── architecture.md        # System architecture
├── database.md            # Database design
├── api-documentation.md   # API reference
├── design-system.md       # UI/UX design system
├── development-setup.md   # Initial setup
├── coding-standards.md    # Code style guides
├── testing-strategy.md    # Testing approach
├── security-guidelines.md # Security best practices
├── deployment.md          # Deployment process
├── frontend-documentation.md # Frontend patterns
└── code-review.md         # Review standards
```

## Update Process

### When to Update
- New feature added
- API endpoint created
- Design pattern changed
- Architecture decision made
- Tool/methodology added

### Update Checklist
- [ ] Requirement ID referenced
- [ ] Current and accurate
- [ ] Examples if applicable
- [ ] Links to related docs
- [ ] Reviewed by subject matter expert

## Documentation Quality Standards
- **Accurate**: Reflects current implementation
- **Complete**: Covers all aspects
- **Clear**: Easy to understand
- **Consistent**: Follows style guide
- **Up-to-date**: Version matches codebase

## Rules
- Document before or during implementation
- Update docs when code changes
- Review docs during code review
- Keep docs in sync with code
- Include examples where helpful

## Deliverables
- Updated documentation
- Documentation version aligned with code
- Review/approval if significant changes

## Verification Checklist
- [ ] Documentation updated for changes
- [ ] Accuracy verified
- [ ] Examples provided
- [ ] Cross-links updated
- [ ] Review completed