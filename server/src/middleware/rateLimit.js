import { rateLimit } from 'express-rate-limit';
import config from '../config/index.js';

export const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: config.formRateLimit,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: { message: 'Too many submissions from this address. Try again in a few minutes.' },
  },
});
