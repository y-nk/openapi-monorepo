# CLAUDE Development Guidelines

This document outlines coding conventions and best practices for this project to ensure consistency and maintainability across the codebase.

## Backend Projects (NestJS/Node.js)

### Type Safety & TypeScript
- **Do not write return types manually** - Let TypeScript infer types wherever possible
- Use `typeof` with schema inference for database operations (e.g., `typeof users.$inferInsert`)
- Prefer `import type` syntax for type-only imports
- Enable strict TypeScript settings including `noUncheckedIndexedAccess`

### Architecture & Patterns
- Follow NestJS conventions with decorators (`@Controller`, `@Injectable`, `@Module`)
- Use constructor-based dependency injection consistently
- Organize code into modules with clear separation of concerns
- Use repository pattern for database operations

### Database & ORM
- Use Drizzle ORM with proper schema definitions
- Leverage schema inference for type safety (`$inferInsert`, `$inferSelect`)
- Use proper column constraints (`.notNull()`, `.unique()`, `.primaryKey()`)
- Include timestamp fields with auto-update functionality

### Validation
- Use Zod schemas for validation logic
- Create separate validator packages/modules
- Extend validation with custom DTO classes using utility functions

### Error Handling
- Use NestJS built-in pipes for validation
- Implement proper error boundaries
- Use structured logging with configurable log levels

## Frontend Projects (React/Vite)

### Component Architecture
- Use functional components with hooks
- Export components as named functions (e.g., `export function Component()`)
- Keep components focused and single-purpose
- Use lazy loading for route components

### State Management
- Use React Query for server state management
- Configure appropriate `staleTime` for queries
- Implement proper error boundaries with `react-error-boundary`
- Use React's built-in state management for local UI state

### Routing
- Use React Router v7+ with data APIs
- Implement lazy route loading
- Use proper route structure with nested routes

### Styling
- Import CSS files at component level
- Use CSS modules or styled-components for component-specific styles
- Maintain consistent styling patterns

## Common Guidelines

### Code Style & Formatting
- **Run `pnpm -w format` after adding or modifying code**
- Use Biome for formatting and linting
- Follow configured Biome rules:
  - Single quotes for strings
  - Trailing commas everywhere
  - 2-space indentation
  - 120 character line width
  - Semicolons as needed (ASI)

### Package Management
- Use pnpm workspace architecture
- Organize packages by domain (`@acme/models`, `@acme/services`, etc.)
- Maintain consistent dependency versions across workspace
- Use workspace references (`workspace:*`) for internal dependencies

### Third-Party Libraries
- **Do not code manually things that could be done with a 3rd party library**
- Prefer established, well-maintained packages
- Use appropriate libraries for common tasks:
  - `@tanstack/react-query` for server state
  - `zod` for validation
  - `drizzle-orm` for database operations
  - `react-router` for routing

### Environment & Configuration
- Use Vite for build tooling
- Configure proper environment variable handling
- Use appropriate plugins for the technology stack
- Maintain separate configurations for development and production

### Testing & Quality
- Maintain type safety with strict TypeScript configuration
- Use proper linting rules to catch common issues
- Follow the principle of least surprise in API design
- Ensure code is self-documenting through clear naming

### Project Structure
- Follow monorepo patterns with clear package boundaries
- Separate concerns into appropriate packages (models, services, validators)
- Use consistent naming conventions across packages
- Maintain clean import/export patterns

### Development Workflow
- Use proper development tooling (dev servers, hot reload)
- Implement proper build processes
- Use consistent scripting patterns in package.json
- Follow semantic import ordering