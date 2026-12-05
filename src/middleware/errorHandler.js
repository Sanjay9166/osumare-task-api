function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
}

function errorHandler(error, req, res, next) {
  // Express body-parser uses this status for malformed JSON requests.
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON in request body.'
    });
  }

  console.error(error);
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred.'
  });
}

module.exports = { notFoundHandler, errorHandler };
