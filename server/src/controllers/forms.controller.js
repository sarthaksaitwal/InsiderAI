import * as contactService from '../services/contact.service.js';
import * as newsletterService from '../services/newsletter.service.js';

export async function createContact(req, res) {
  const data = await contactService.submitContact(req.body);
  res.status(201).json({
    data,
    message: 'Thanks — your message has reached the InsiderAI team.',
  });
}

export async function createSubscription(req, res) {
  const { status } = await newsletterService.subscribe(req.body.email);
  const alreadySubscribed = status === 'already_subscribed';
  res.status(alreadySubscribed ? 200 : 201).json({
    data: { status },
    message: alreadySubscribed
      ? 'This email is already on the list.'
      : 'You’re subscribed. The next issue will land in your inbox.',
  });
}
