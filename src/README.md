# Local todo application

The local development stack contains a React frontend, an Express backend, and MongoDB. The frontend is available on port `3000`; the backend and database remain on the Compose networks.

## Start the stack

Requirements: Docker with the Compose plugin. From the repository root:

```bash
docker build -t backend src/backend
docker build -t frontend src/frontend
docker compose -f src/compose.yaml up -d
docker compose -f src/compose.yaml ps
```

Open `http://localhost:3000`, create a todo, and reload the page. View logs with:

```bash
docker compose -f src/compose.yaml logs -f
```

## Stop the stack

```bash
docker compose -f src/compose.yaml down
```

MongoDB data is stored under `src/data` by the development Compose configuration. Remove that local data only when you intentionally want a fresh database.

The production pipelines use `backend/Dockerfile.release` and `frontend/Dockerfile.release`, not these development Dockerfiles. See the [repository README](../README.md) for the AWS and Azure delivery workflows.
