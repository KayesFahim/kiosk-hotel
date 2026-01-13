# Contributing to Kiosk Hotel

Thank you for your interest in contributing to the Kiosk Hotel Management System!

## Code of Conduct

This project follows professional standards of conduct. Be respectful, constructive, and collaborative.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - System information (OS, Node version, etc.)
   - Screenshots if applicable

### Suggesting Features

1. Check if the feature has already been suggested
2. Create a new issue with:
   - Clear use case
   - Expected behavior
   - Potential implementation approach

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
6. Push to your fork
7. Create a pull request

## Development Setup

See [DEVELOPMENT.md](./docs/DEVELOPMENT.md) for detailed setup instructions.

## Code Style

### TypeScript

- Use TypeScript for all new code
- Define explicit types, avoid `any`
- Use interfaces for objects
- Document complex logic with comments

### Naming Conventions

- **Files**: kebab-case (`user-service.ts`)
- **Components**: PascalCase (`UserProfile.tsx`)
- **Functions**: camelCase (`getUserById`)
- **Constants**: UPPER_SNAKE_CASE (`API_URL`)
- **Database**: snake_case (`user_id`)

### Commit Messages

Follow conventional commits:

```
feat: add new feature
fix: fix bug
docs: update documentation
style: formatting changes
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

Examples:
- `feat: add reservation cancellation feature`
- `fix: resolve check-in date validation issue`
- `docs: update OTA integration guide`

## Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for >80% code coverage

## Documentation

- Update relevant documentation
- Add JSDoc comments for public APIs
- Include examples for complex features

## Review Process

1. Code review by maintainers
2. Address feedback
3. Approval and merge

## Questions?

Open an issue or contact the maintainers.

Thank you for contributing!
