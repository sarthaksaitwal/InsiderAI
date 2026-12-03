import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import config from './config/index.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import apiRouter from './routes/index.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests (no Origin header).
      if (!origin || config.clientOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
    methods: ['GET', 'POST'],
  }),
);
app.use(express.json({ limit: '20kb' }));

app.use('/api', apiRouter);
app.use(notFound);
app.use(errorHandler);

export default app;
