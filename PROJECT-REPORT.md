# Project Report – Task Management REST API

## 1. Objective

The objective is to implement a basic RESTful API with Node.js and Express.js that manages tasks through Create, Read, Update, and Delete operations. The solution uses in-memory storage, as specified in the assignment.

## 2. Technology choices

- **Node.js:** JavaScript runtime used to execute the backend application.
- **Express.js:** Provides HTTP routing and middleware support.
- **JavaScript array:** Stores task records in memory without requiring a database.
- **Helmet:** Sets common HTTP security headers.
- **Node.js test runner and Supertest:** Verify the HTTP endpoints automatically.
- **Postman:** Supports manual endpoint testing.

## 3. Data model

Each task contains a generated numeric `id`, required `title` and `description`, a `completed` boolean (default `false`), and generated `createdAt` and `updatedAt` timestamps.

## 4. Architecture and request flow

1. `server.js` starts the HTTP server.
2. `app.js` configures Express, JSON parsing, security headers, routes, and error middleware.
3. `taskRoutes.js` maps HTTP methods and paths to controller functions.
4. `validateTask.js` checks the request body before create and update operations.
5. `taskController.js` validates IDs and query parameters, coordinates the operation, and sends HTTP responses.
6. `taskStore.js` performs in-memory array operations.

This separation keeps routing, validation, request handling, and data operations understandable and maintainable.

## 5. CRUD algorithm choices

- **Create:** Generate the next integer ID, create timestamps, apply `completed: false` by default, and append the task to the array.
- **Read all:** Copy the array, apply optional status/search filters, sort the matching tasks, then slice the requested page.
- **Read one:** Find a task whose numeric ID matches the route parameter.
- **Update:** Find the task by ID and replace its title and description; update the completion status when supplied; refresh `updatedAt`.
- **Delete:** Find the array index and remove the matching task with `splice`.

Array lookup, sorting, and removal are appropriate for a small in-memory assignment. With larger datasets, a database and indexed queries would be more suitable, but that would not meet this assignment's no-database constraint.

## 6. Validation and error handling

Task title and description must be non-empty strings. `completed` must be a boolean. Unknown task fields are rejected. IDs must be positive integers. List query parameters are checked before processing. Malformed JSON returns a clear 400 response, missing resources/routes return 404, and unexpected errors return 500 without exposing internal stack traces to the client.

## 7. Bonus features

The list endpoint supports page-based pagination, sorting by ID/title/timestamps, filtering by completion state, and case-insensitive text search across title and description. Page size is limited to 100 to avoid unnecessarily large responses.

## 8. Testing approach

Automated tests cover empty-list behavior, task creation and defaults, required-field validation, read-by-ID, invalid and missing IDs, update, delete, pagination, filtering, sorting, search, malformed JSON, and unknown routes. The Postman collection provides a second manual verification path.

## 9. Limitations

The application intentionally uses in-memory storage. All tasks and the ID counter reset when the Node.js process restarts. The API is intended for local assignment demonstration and does not implement authentication or persistent database storage because neither is part of the required core scope.

## 10. How to execute

Run `npm install`, then `npm start`. The API listens at `http://localhost:3000`. Run `npm test` to execute the automated test suite. Full request examples and response formats are in `API-DOCUMENTATION.md` and `README.md`.
