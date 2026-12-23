# Todo backend

Express API that stores todos in MongoDB. It listens on port `3000` once the database connection is ready.

| Endpoint | Purpose |
| --- | --- |
| `GET /api` | List todos |
| `POST /api/todos` | Create a todo from a JSON body with `text` |
| `GET /metrics` | Prometheus metrics |

Set `MONGODB_URI` when `NODE_ENV` is `production`. In development, the value comes from `config/config.json`.

- `Dockerfile` runs the development server with nodemon for local Compose.
- `Dockerfile.release` checks the JavaScript syntax and runs the API as a non-root user. Jenkins and Azure Pipelines build this image.

See the [local setup](../README.md) and the [repository README](../../README.md).
