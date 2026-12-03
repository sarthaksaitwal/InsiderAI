import { Router } from 'express';
import * as content from '../controllers/content.controller.js';
import * as forms from '../controllers/forms.controller.js';
import { formLimiter } from '../middleware/rateLimit.js';
import validate from '../middleware/validate.js';
import validateContact from '../validators/contact.validator.js';
import validateNewsletter from '../validators/newsletter.validator.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()), timestamp: new Date().toISOString() });
});

router.get('/projects', content.listProjects);
router.get('/projects/:slug', content.getProject);

router.get('/articles', content.listArticles);
router.get('/articles/:slug', content.getArticle);

router.post('/contact', formLimiter, validate(validateContact), forms.createContact);
router.post('/newsletter', formLimiter, validate(validateNewsletter), forms.createSubscription);

export default router;
