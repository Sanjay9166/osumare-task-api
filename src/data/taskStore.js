/**
 * A deliberately simple in-memory store, as required by the assignment.
 * Data is reset whenever the Node.js process restarts.
 */
let tasks = [];
let nextId = 1;

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find((task) => task.id === id) ?? null;
}

function create(taskDetails) {
  const now = new Date().toISOString();
  const task = {
    id: nextId++,
    title: taskDetails.title,
    description: taskDetails.description,
    completed: taskDetails.completed ?? false,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(task);
  return task;
}

function update(id, taskDetails) {
  const task = getById(id);
  if (!task) return null;

  task.title = taskDetails.title;
  task.description = taskDetails.description;
  if (typeof taskDetails.completed === 'boolean') {
    task.completed = taskDetails.completed;
  }
  task.updatedAt = new Date().toISOString();
  return task;
}

function remove(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;
  const [deletedTask] = tasks.splice(index, 1);
  return deletedTask;
}

function reset() {
  tasks = [];
  nextId = 1;
}

module.exports = { getAll, getById, create, update, remove, reset };
