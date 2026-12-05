# API Documentation – Osumare Task Management API

**Base URL:** `http://localhost:3000`

## Endpoints

### 1. List all tasks

- **Method:** `GET`
- **Path:** `/tasks`
- **Success:** `200 OK`
- **Query parameters:** `page` (default 1), `limit` (default 10, maximum 100), `completed` (`true`/`false`), `search` (searches title and description), `sortBy` (`id`, `title`, `createdAt`, `updatedAt`), `order` (`asc`/`desc`).

### 2. Get a task by ID

- **Method:** `GET`
- **Path:** `/tasks/:id`
- **Success:** `200 OK`
- **Errors:** `400 Bad Request` for invalid ID; `404 Not Found` if task is absent.

### 3. Create a task

- **Method:** `POST`
- **Path:** `/tasks`
- **Success:** `201 Created`
- **Required JSON:**

```json
{
  "title": "Book a meeting room",
  "description": "Reserve a room for the project review"
}
```

- `completed` is optional and must be boolean; default is `false`.
- **Errors:** `400 Bad Request` for missing/invalid fields.

### 4. Update a task

- **Method:** `PUT`
- **Path:** `/tasks/:id`
- **Success:** `200 OK`
- **Required JSON:**

```json
{
  "title": "Book the conference room",
  "description": "Reserve it for Friday's review",
  "completed": true
}
```

Both `title` and `description` are required for PUT. `completed` is optional.
- **Errors:** `400 Bad Request` for invalid input/ID; `404 Not Found` if task is absent.

### 5. Delete a task

- **Method:** `DELETE`
- **Path:** `/tasks/:id`
- **Success:** `200 OK`
- **Errors:** `400 Bad Request` for invalid ID; `404 Not Found` if task is absent.

### Supporting endpoints

- `GET /` – API welcome response and endpoint hints.
- `GET /health` – health check response.

## Status code summary

| Status | Meaning |
|---:|---|
| 200 | Successful read, update, delete, or health check |
| 201 | Task created |
| 400 | Invalid ID, query parameter, JSON, or task fields |
| 404 | Task or route not found |
| 500 | Unexpected server error |

## Standard response shape

Successful responses contain `success: true`. Resource responses include the task under `data`. Error responses contain `success: false` and a clear `message`; validation errors may also include an `errors` array.

## Data model

```json
{
  "id": 1,
  "title": "Sample task",
  "description": "A sample description",
  "completed": false,
  "createdAt": "ISO-8601 timestamp",
  "updatedAt": "ISO-8601 timestamp"
}
```

Data is held in memory only and is not persisted after a server restart.
