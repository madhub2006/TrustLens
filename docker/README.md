# Docker Configuration

Production-ready Docker setup for TrustLens.

## Files

- `Dockerfile.web` - Multi-stage Next.js build
- `Dockerfile.api` - Multi-stage FastAPI build

## Building

```bash
docker build -f docker/Dockerfile.web -t trustlens-web .
docker build -f docker/Dockerfile.api -t trustlens-api .
```

## Development

Use `docker-compose.yml` in the root directory for local development:

```bash
docker-compose up --build
```

## Production

For production deployments, use environment-specific docker-compose files and ensure:

- Environment variables are properly configured
- Database migrations run before starting services
- Health checks pass
- Volume mounts are configured for persistence
