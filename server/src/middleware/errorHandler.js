import config from '../config/index.js';

export function notFound(req, res) {
  res.status(404).json({
    error: { message: `No API route matches ${req.method} ${req.originalUrl}.` },
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: { message: 'The request body is not valid JSON.' } });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: { message: 'The request body is too large.' } });
  }

  const status = Number.isInteger(err.status) ? err.status : 500;

  if (status >= 500) {
    console.error(err);
  }

  const body = {
    error: {
      message: status >= 500 && config.isProduction ? 'Something went wrong on our side.' : err.message,
    },
  };

  if (err.fields) body.error.fields = err.fields;

  return res.status(status).json(body);
}
