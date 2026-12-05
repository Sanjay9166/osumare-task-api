const taskStore = require('../data/taskStore');

function parseId(rawId) {
  if (!/^\d+$/.test(rawId)) return null;
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function getTasks(req, res) {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);
  const sortBy = req.query.sortBy ?? 'createdAt';
  const order = (req.query.order ?? 'desc').toLowerCase();
  const completed = req.query.completed;
  const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';

  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({
      success: false,
      message: 'page must be a positive integer and limit must be between 1 and 100.'
    });
  }
  if (!['createdAt', 'updatedAt', 'title', 'id'].includes(sortBy)) {
    return res.status(400).json({
      success: false,
      message: 'sortBy must be one of: createdAt, updatedAt, title, id.'
    });
  }
  if (!['asc', 'desc'].includes(order)) {
    return res.status(400).json({ success: false, message: 'order must be asc or desc.' });
  }
  if (completed !== undefined && !['true', 'false'].includes(completed)) {
    return res.status(400).json({ success: false, message: 'completed filter must be true or false.' });
  }

  let results = [...taskStore.getAll()];
  if (completed !== undefined) {
    results = results.filter((task) => task.completed === (completed === 'true'));
  }
  if (search) {
    results = results.filter((task) =>
      task.title.toLowerCase().includes(search) || task.description.toLowerCase().includes(search)
    );
  }

  results.sort((a, b) => {
    const left = a[sortBy];
    const right = b[sortBy];
    const comparison = typeof left === 'string'
      ? left.localeCompare(right)
      : left - right;
    return order === 'asc' ? comparison : -comparison;
  });

  const totalItems = results.length;
  const totalPages = Math.ceil(totalItems / limit);
  const startIndex = (page - 1) * limit;
  const data = results.slice(startIndex, startIndex + limit);

  res.status(200).json({
    success: true,
    data,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1 && totalPages > 0
    }
  });
}

function getTaskById(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, message: 'Task ID must be a positive integer.' });
  }

  const task = taskStore.getById(id);
  if (!task) return res.status(404).json({ success: false, message: `Task with ID ${id} was not found.` });
  res.status(200).json({ success: true, data: task });
}

function createTask(req, res) {
  const task = taskStore.create(req.validatedTask);
  res.status(201).json({ success: true, message: 'Task created successfully.', data: task });
}

function updateTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, message: 'Task ID must be a positive integer.' });
  }

  const updatedTask = taskStore.update(id, req.validatedTask);
  if (!updatedTask) {
    return res.status(404).json({ success: false, message: `Task with ID ${id} was not found.` });
  }
  res.status(200).json({ success: true, message: 'Task updated successfully.', data: updatedTask });
}

function deleteTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ success: false, message: 'Task ID must be a positive integer.' });
  }

  const deletedTask = taskStore.remove(id);
  if (!deletedTask) {
    return res.status(404).json({ success: false, message: `Task with ID ${id} was not found.` });
  }
  res.status(200).json({ success: true, message: 'Task deleted successfully.', data: deletedTask });
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
