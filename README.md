# Osumare Task Management API

A small RESTful API built with **Node.js** and **Express.js** for the Osumare backend assignment. It manages tasks with in-memory storage and supports CRUD, validation, consistent errors, and optional list features (pagination, filtering, searching, and sorting).

> **Storage note:** The assignment explicitly asks for in-memory storage. Tasks are kept in a JavaScript array and are cleared whenever the server process restarts. No database is used.

## Requirements

- Node.js 20 or newer (tested with Node.js 22)
- npm
- Postman (optional, for manual API testing)

## Run locally

1. Open this folder in VS Code.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the API:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in a browser. The API status is also available at `http://localhost:3000/health`.

For automatic restart during development, use `npm run dev`. On Windows, use a **Command Prompt** terminal if PowerShell blocks `npm.ps1`; see `RUN-ON-WINDOWS.md` for exact steps.

To stop the server, press `Ctrl + C` in the terminal.

## API overview

Base URL: `http://localhost:3000`

| Method | Endpoint | Purpose | Success status |
|---|---|---|---:|
| GET | `/tasks` | List tasks | 200 |
| GET | `/tasks/:id` | Get one task | 200 |
| POST | `/tasks` | Create a task | 201 |
| PUT | `/tasks/:id` | Replace task details | 200 |
| DELETE | `/tasks/:id` | Delete a task | 200 |
| GET | `/health` | Health check | 200 |

### Task fields

| Field | Type | Required when creating/updating? | Description |
|---|---|---|---|
| `id` | number | No (generated) | Unique task ID |
| `title` | string | Yes | Non-empty task title |
| `description` | string | Yes | Non-empty task description |
| `completed` | boolean | No | Defaults to `false` |
| `createdAt` | ISO date string | No (generated) | Creation timestamp |
| `updatedAt` | ISO date string | No (generated) | Last update timestamp |

### Create a task

`POST /tasks`

Request body:

```json
{
  "title": "Complete backend assignment",
  "description": "Build and test the task management API"
}
```

Optional `completed` can be supplied as a boolean.

Example response (201):

```json
{
  "success": true,
  "message": "Task created successfully.",
  "data": {
    "id": 1,
    "title": "Complete backend assignment",
    "description": "Build and test the task management API",
    "completed": false,
    "createdAt": "2026-12-04T10:00:00.000Z",
    "updatedAt": "2026-12-04T10:00:00.000Z"
  }
}
```

Timestamps in an actual response are generated at request time.

### List tasks

`GET /tasks`

Optional query parameters:

| Parameter | Example | Meaning |
|---|---|---|
| `page` | `page=2` | Page number; starts at 1 |
| `limit` | `limit=5` | Items per page; 1–100, default 10 |
| `completed` | `completed=true` | Filter by completion status |
| `search` | `search=assignment` | Case-insensitive search in title and description |
| `sortBy` | `sortBy=title` | `id`, `title`, `createdAt`, or `updatedAt` |
| `order` | `order=asc` | `asc` or `desc`; default `desc` |

Example: `GET /tasks?page=1&limit=5&completed=false&sortBy=createdAt&order=desc`

Example response (200):

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 5,
    "totalItems": 0,
    "totalPages": 0,
    "hasNextPage": false,
    "hasPreviousPage": false
  }
}
```

### Get one task

`GET /tasks/1`

Returns `200` with the task, `400` for an invalid ID, or `404` when the ID does not exist.

### Update a task

`PUT /tasks/1`

This endpoint expects both required text fields. `completed` is optional.

```json
{
  "title": "Complete backend assignment",
  "description": "Finish API tests and documentation",
  "completed": true
}
```

Returns `200` when updated, `400` for invalid input/ID, or `404` if the task does not exist.

### Delete a task

`DELETE /tasks/1`

Returns `200` with the deleted task, `400` for an invalid ID, or `404` if the task does not exist.

## Error response format

Validation errors use HTTP `400`:

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    "title is required.",
    "description is required."
  ]
}
```

The API also uses `404` for unknown routes or missing task IDs and `500` for unexpected server errors. Malformed JSON returns `400`.

## Test the API

### Automated tests

Install dependencies first, then run:

```bash
npm test
```

The tests use Node's built-in test runner and Supertest. They cover create, read, update, delete, validation, not-found cases, malformed JSON, and list query features.

### Postman

1. Open Postman.
2. Select **Import**.
3. Import `postman/Osumare-Task-API.postman_collection.json`.
4. Start the API with `npm start`.
5. Run the requests in the `Osumare Task API` collection. The create request stores the returned task ID in a collection variable for later requests.

A ready-to-use environment is in `postman/Osumare-Task-API.postman_environment.json`. Import it and select it if you prefer environment variables.

## Project structure

```text
osumare-task-api/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/taskController.js
│   ├── data/taskStore.js
│   ├── middleware/errorHandler.js
│   ├── middleware/validateTask.js
│   └── routes/taskRoutes.js
├── tests/tasks.test.js
├── postman/
├── docs/
├── .env.example
├── .gitignore
├── package.json
├── API-DOCUMENTATION.md
├── PROJECT-REPORT.md
├── RUN-ON-WINDOWS.md
└── README.md
```

## Design decisions and limitations

- The store is an in-memory array, as requested; restarting the server clears tasks.
- IDs are generated incrementally for the current server run.
- Request validation is performed by middleware before the controller runs.
- Controllers handle HTTP requests and delegate storage operations to `taskStore`.
- Pagination, sorting, filtering, and search are implemented on `GET /tasks` as bonus functionality.
- This assignment does not require authentication, database persistence, or a frontend.
