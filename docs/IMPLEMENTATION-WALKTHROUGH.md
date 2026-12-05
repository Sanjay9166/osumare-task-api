# Implementation Walkthrough

Use this file to understand and be able to explain the project. Do not submit or present code you cannot explain.

## The important files

- `src/server.js`: starts the server and listens on port 3000 (or `PORT`).
- `src/app.js`: creates the Express app and connects middleware/routes.
- `src/routes/taskRoutes.js`: maps `GET`, `POST`, `PUT`, and `DELETE` paths.
- `src/controllers/taskController.js`: contains the logic for each API operation.
- `src/data/taskStore.js`: stores tasks in an array and implements array operations.
- `src/middleware/validateTask.js`: checks that request data is valid before it reaches the controller.
- `src/middleware/errorHandler.js`: returns consistent responses for invalid JSON, unknown routes, and unexpected errors.
- `tests/tasks.test.js`: runs automated endpoint tests.

## Concepts to learn

### What is a REST API?

A REST API exposes resources through URLs and uses HTTP methods to describe actions. Here, the resource is a task and the collection URL is `/tasks`.

### What is middleware?

Middleware is a function that runs during the request/response cycle. `express.json()` parses JSON request bodies, `validateTaskBody()` validates task data, and the error handler formats errors.

### Why separate routes and controllers?

Routes decide which function handles an HTTP method/path. Controllers contain the request logic and response status codes. This separation makes the code easier to follow and test.

### Why use an array?

The assignment asks for in-memory storage. An array is straightforward for a small task list. It is not persistent: restarting Node.js clears it.

### What are status codes?

- `200`: the request succeeded.
- `201`: a new task was created.
- `400`: the request data or parameter is invalid.
- `404`: the requested task or route does not exist.
- `500`: an unexpected server error occurred.

## Try this request sequence in Postman

1. `POST /tasks` with a title and description.
2. `GET /tasks` to see the new task.
3. `GET /tasks/1` to read it by ID (use the ID returned from POST).
4. `PUT /tasks/1` with updated title and description and `completed: true`.
5. `GET /tasks?completed=true` to filter completed tasks.
6. `DELETE /tasks/1` to remove the task.
7. `GET /tasks/1` again to confirm a 404 response.

## Questions to practise before the interview

1. What is Node.js and why is it used for this project?
2. What is Express.js?
3. Explain each CRUD HTTP method used in the API.
4. What is the difference between `POST` and `PUT`?
5. Why does this project not use MongoDB or MySQL?
6. What does middleware do?
7. Why does the API validate `title` and `description`?
8. What is the difference between HTTP 400 and 404?
9. What is pagination and why is it useful?
10. What happens to the tasks when the server restarts?
