const express = require('express');
const helmet = require('helmet');
const taskRoutes = require('./routes/taskRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Osumare Task Management API is running.',
    endpoints: {
      tasks: '/tasks',
      health: '/health'
    }
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok' });
});

app.use('/tasks', taskRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
