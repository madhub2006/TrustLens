# TrustLens – Production Foundation

**Sprint 0: Project Foundation**

A production-grade monorepo built with modern tooling and best practices for scalable development. This is the foundation for all future sprints.

## Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS with custom design system, CSS variables
- **UI Components**: shadcn/ui integration ready, custom Button component
- **Monorepo**: Turborepo + pnpm workspace
- **Backend**: FastAPI, PostgreSQL, Redis
- **Infrastructure**: Docker, Docker Compose
- **Code Quality**: ESLint, Prettier, TypeScript strict mode
- **Git Workflow**: Husky, lint-staged, Commitlint
- **CI/CD**: GitHub Actions (Lint, Type Check, Build)

## Project Structure

```
trustlens/
├── apps/
│   ├── web/              # Next.js frontend application
│   └── api/              # FastAPI backend application
├── packages/
│   ├── ui/               # Shared UI components
│   ├── config/           # Shared configuration
│   ├── types/            # Shared TypeScript types
│   └── utils/            # Shared utilities (logger, errors)
├── docker/               # Docker configuration
├── .github/workflows/    # CI/CD pipelines
├── docs/                 # Documentation
├── scripts/              # Utility scripts
├── .vscode/              # VS Code settings
└── Configuration files   # TypeScript, ESLint, Prettier, etc.
```

## Design System

### Colors

- **Primary**: #5B4DFF (Deep Purple)
- **Secondary**: #18C8C1 (Teal)
- **Accent**: #FFB547 (Amber)
- **Success**: #36D399 (Green)
- **Danger**: #FF5A7A (Red)
- **Background**: #F5F7FB (Light Blue)
- **Dark**: #0F172A (Navy)

### Typography

- **Display**: Space Grotesk (700)
- **Body**: Inter (400, 500, 600)
- **Monospace**: JetBrains Mono (400, 500, 600, 700)

### CSS Variables

Design tokens are implemented using CSS custom properties in `apps/web/src/app/globals.css`. All colors are defined as RGB values for seamless alpha channel support with Tailwind CSS.

## Prerequisites

- **Node.js**: 20.0.0 or higher
- **pnpm**: 9.1.0 or higher
- **Python**: 3.10+ (for API development)
- **Docker** & **Docker Compose**: For containerized development

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd trustlens
```

### 2. Install dependencies

```bash
pnpm install
```

This installs all root and workspace dependencies using pnpm's efficient workspace management.

### 3. Setup environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration.

### 4. Install pre-commit hooks

```bash
pnpm prepare
```

This installs Husky hooks for automatic linting and commit validation.

## Development

### Start all development servers

```bash
pnpm dev
```

This runs:

- Next.js frontend on `http://localhost:3000`
- FastAPI backend on `http://localhost:8000`

### Start individual services

**Frontend only:**

```bash
cd apps/web
pnpm dev
```

**Backend only:**

```bash
cd apps/api
python -m uvicorn main:app --reload
```

### Using Docker Compose

```bash
docker-compose up --build
```

This starts:

- PostgreSQL on port 5432
- Redis on port 6379
- FastAPI on port 8000
- Next.js on port 3000

## Building

### Build all packages

```bash
pnpm build
```

Builds:

- Next.js frontend (`.next/`)
- Shared packages (TypeScript compilation)

### Build specific apps

```bash
pnpm build:web
pnpm build:api
```

### Production build verification

```bash
cd apps/web
pnpm build
pnpm start
```

## Quality Assurance

### Linting

```bash
pnpm lint              # Check for issues
pnpm lint:fix          # Fix issues automatically
```

### Type checking

```bash
pnpm type-check
```

All packages use strict TypeScript configuration.

### Code formatting

```bash
pnpm format            # Format all files
pnpm format:check      # Check formatting
```

### Pre-commit hooks

Husky automatically runs linting and formatting on staged files before each commit. Commits must follow Conventional Commits specification:

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: format code
refactor: restructure code
test: add tests
chore: maintenance tasks
```

## Testing

Health check endpoints:

**Frontend:**

```bash
curl http://localhost:3000
```

**Backend:**

```bash
curl http://localhost:8000/health
```

Response:

```json
{
  "status": "ok",
  "service": "TrustLens API",
  "version": "0.1.0",
  "environment": "development"
}
```

## Features (Sprint 0)

- ✅ Monorepo setup with Turborepo
- ✅ pnpm workspace configuration
- ✅ Shared TypeScript configuration
- ✅ ESLint + Prettier setup
- ✅ Husky + lint-staged
- ✅ Commitlint with Conventional Commits
- ✅ Environment variable management
- ✅ Absolute imports and path aliases
- ✅ Logger utility
- ✅ Global error handling
- ✅ Docker multi-stage builds
- ✅ Docker Compose development setup
- ✅ GitHub Actions CI/CD pipelines
- ✅ VS Code recommended settings
- ✅ Custom design system with CSS variables
- ✅ Landing page with TrustLens branding
- ✅ Health check endpoint
- ✅ FastAPI foundation with CORS

## Future Sprints

- Sprint 1: Authentication & Authorization
- Sprint 2: Dashboard & UI Components
- Sprint 3: ML Model Integration
- Sprint 4: Data Analysis Features

## Scripts Reference

| Command             | Description                                 |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Start all development servers               |
| `pnpm build`        | Build all packages for production           |
| `pnpm lint`         | Check code for linting issues               |
| `pnpm lint:fix`     | Fix linting issues automatically            |
| `pnpm type-check`   | Run TypeScript type checking                |
| `pnpm format`       | Format all code files                       |
| `pnpm format:check` | Check if code is formatted correctly        |
| `pnpm test`         | Run all tests                               |
| `pnpm clean`        | Remove all build artifacts and node_modules |

## Troubleshooting

### Port already in use

If ports 3000, 8000, 5432, or 6379 are in use:

```bash
# Change in .env.local or docker-compose.yml
# Or kill the process using the port
lsof -i :3000
kill -9 <PID>
```

### Module not found errors

Ensure you're in the correct directory and dependencies are installed:

```bash
cd trustlens
pnpm install
```

### Build fails

Clear cache and rebuild:

```bash
pnpm clean
pnpm install
pnpm build
```

## Contributing

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make changes and commit with Conventional Commits
3. Push to your branch
4. Create a pull request

## License

MIT

## Support

For issues or questions, please open a GitHub issue.

---

**Built with production best practices. Ready for scale.**
