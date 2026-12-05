function validateTaskBody({ requireAllFields = true } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: 'Request body must be a JSON object.'
      });
    }

    const allowedFields = ['title', 'description', 'completed'];
    const unknownFields = Object.keys(body).filter((field) => !allowedFields.includes(field));
    if (unknownFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Unknown field(s): ${unknownFields.join(', ')}.`,
        allowedFields
      });
    }

    const errors = [];
    for (const field of ['title', 'description']) {
      if (requireAllFields && !(field in body)) {
        errors.push(`${field} is required.`);
      } else if (field in body && (typeof body[field] !== 'string' || body[field].trim().length === 0)) {
        errors.push(`${field} must be a non-empty string.`);
      }
    }

    if ('completed' in body && typeof body.completed !== 'boolean') {
      errors.push('completed must be a boolean.');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors
      });
    }

    req.validatedTask = {
      ...(typeof body.title === 'string' ? { title: body.title.trim() } : {}),
      ...(typeof body.description === 'string' ? { description: body.description.trim() } : {}),
      ...(typeof body.completed === 'boolean' ? { completed: body.completed } : {})
    };
    next();
  };
}

module.exports = { validateTaskBody };
