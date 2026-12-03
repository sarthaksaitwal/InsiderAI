import app from './src/app.js';
import config from './src/config/index.js';

const server = app.listen(config.port, () => {
  console.info(`InsiderAI API listening on http://localhost:${config.port} (${config.env})`);
});

const shutdown = (signal) => {
  console.info(`${signal} received, closing server.`);
  server.close(() => process.exit(0));
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
