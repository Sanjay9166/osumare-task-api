const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const taskStore = require('../src/data/taskStore');

describe('Task Management API', () => {
  beforeEach(() => taskStore.reset());

  it('returns an empty task list when no tasks exist', async () => {
    const response = await request(app).get('/tasks');
    assert.equal(response.status, 200);
    assert.deepEqual(response.body.data, []);
    assert.equal(response.body.pagination.totalItems, 0);
  });

  it('creates a task and applies the default completed value', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ title: 'Prepare assignment', description: 'Build the REST API' });

    assert.equal(response.status, 201);
    assert.equal(response.body.data.id, 1);
    assert.equal(response.body.data.title, 'Prepare assignment');
    assert.equal(response.body.data.completed, false);
    assert.ok(response.body.data.createdAt);
  });

  it('rejects missing or invalid required fields', async () => {
    const missing = await request(app).post('/tasks').send({ title: 'Only a title' });
    assert.equal(missing.status, 400);
    assert.match(missing.body.errors.join(' '), /description is required/);

    const invalid = await request(app).post('/tasks').send({
      title: '   ', description: 'Valid description', completed: 'no'
    });
    assert.equal(invalid.status, 400);
    assert.equal(invalid.body.success, false);
  });

  it('gets a task by ID and returns 404 for an unknown ID', async () => {
    const created = await request(app).post('/tasks').send({
      title: 'Read API docs', description: 'Review the README'
    });

    const found = await request(app).get(`/tasks/${created.body.data.id}`);
    assert.equal(found.status, 200);
    assert.equal(found.body.data.title, 'Read API docs');

    const missing = await request(app).get('/tasks/999');
    assert.equal(missing.status, 404);
  });

  it('rejects malformed task IDs', async () => {
    const response = await request(app).get('/tasks/not-a-number');
    assert.equal(response.status, 400);
  });

  it('updates an existing task with PUT', async () => {
    await request(app).post('/tasks').send({
      title: 'Old title', description: 'Old description'
    });

    const response = await request(app).put('/tasks/1').send({
      title: 'Updated title', description: 'Updated description', completed: true
    });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.title, 'Updated title');
    assert.equal(response.body.data.completed, true);
  });

  it('deletes an existing task', async () => {
    await request(app).post('/tasks').send({
      title: 'Temporary task', description: 'This will be deleted'
    });

    const deleted = await request(app).delete('/tasks/1');
    assert.equal(deleted.status, 200);
    assert.equal(deleted.body.data.id, 1);

    const lookup = await request(app).get('/tasks/1');
    assert.equal(lookup.status, 404);
  });

  it('supports pagination, filtering, searching and sorting', async () => {
    await request(app).post('/tasks').send({ title: 'Alpha task', description: 'First item' });
    await request(app).post('/tasks').send({ title: 'Beta task', description: 'Second item', completed: true });
    await request(app).post('/tasks').send({ title: 'Gamma task', description: 'Third item', completed: true });

    const response = await request(app).get('/tasks?completed=true&sortBy=title&order=asc&page=1&limit=1');
    assert.equal(response.status, 200);
    assert.equal(response.body.data.length, 1);
    assert.equal(response.body.data[0].title, 'Beta task');
    assert.equal(response.body.pagination.totalItems, 2);
    assert.equal(response.body.pagination.totalPages, 2);

    const searched = await request(app).get('/tasks?search=third');
    assert.equal(searched.body.data.length, 1);
    assert.equal(searched.body.data[0].title, 'Gamma task');
  });

  it('validates pagination query parameters', async () => {
    const response = await request(app).get('/tasks?page=0&limit=500');
    assert.equal(response.status, 400);
  });

  it('returns a useful response for unknown routes and malformed JSON', async () => {
    const missingRoute = await request(app).get('/unknown-route');
    assert.equal(missingRoute.status, 404);

    const malformedJson = await request(app)
      .post('/tasks')
      .set('Content-Type', 'application/json')
      .send('{"title":');
    assert.equal(malformedJson.status, 400);
    assert.match(malformedJson.body.message, /Invalid JSON/);
  });
});
