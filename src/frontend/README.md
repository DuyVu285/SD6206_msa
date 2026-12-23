# Todo frontend

React app for listing and creating todos. It calls the backend through `/api`.

- `Dockerfile` runs the React development server on port `3000` for local Compose.
- `Dockerfile.release` runs the React test, builds the static files, and serves them with Nginx on port `8080`. Jenkins and Azure Pipelines build this image.
- `nginx.default.conf` serves the app, forwards `/api` to `backend:3000`, and provides `/healthz` for the Kubernetes readiness probe.

See the [local setup](../README.md) and the [repository README](../../README.md).
