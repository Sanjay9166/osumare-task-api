const app = require('./app');

const PORT = Number(process.env.PORT) || 3000;

const server = app.listen(PORT, () => {
  console.log(`Osumare Task API is running at http://localhost:${PORT}`);
  console.log('Press Ctrl + C to stop the server.');
});

// Close the HTTP server cleanly when the process receives a stop signal.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
