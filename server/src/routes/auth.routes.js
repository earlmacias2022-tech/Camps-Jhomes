import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { parseCookie } from 'cookie';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import {
  clearSessionCookie,
  createCustomer,
  createSessionCookie,
  createUserSession,
  hashSessionToken,
  isValidEmail,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  SESSION_COOKIE_NAME,
  toPublicUser,
  verifyLogin,
} from '../services/auth.service.js';

const router = Router();

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts. Please try again later.' },
});

router.post('/register', authRateLimit, async (request, response) => {
  const fullName = typeof request.body?.fullName === 'string'
    ? request.body.fullName.trim()
    : '';
  const rawEmail = typeof request.body?.email === 'string' ? request.body.email : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  const email = normalizeEmail(rawEmail);

  if (!fullName || fullName.length > 100) {
    response.status(400).json({ error: 'Enter a name with no more than 100 characters.' });
    return;
  }

  if (email.length > 254 || !isValidEmail(email)) {
    response.status(400).json({ error: 'Enter a valid email address.' });
    return;
  }

  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    response.status(400).json({
      error: `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
    });
    return;
  }

  try {
    const user = await createCustomer({ fullName, email, password });
    response.status(201).json({ user });
  } catch (error) {
    if (error.code === 'P2002') {
      response.status(409).json({ error: 'An account with that email already exists.' });
      return;
    }

    console.error('Registration failed:', error.message);
    response.status(500).json({ error: 'Unable to create the account.' });
  }
});

router.post('/login', authRateLimit, async (request, response) => {
  const rawEmail = typeof request.body?.email === 'string' ? request.body.email : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';

  if (!rawEmail || !password) {
    response.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  try {
    const user = await verifyLogin(normalizeEmail(rawEmail), password);

    if (!user) {
      response.status(401).json({ error: 'Email or password is incorrect.' });
      return;
    }

    const session = await createUserSession(user.id);
    response.setHeader('Set-Cookie', createSessionCookie(session.token));
    response.json({ user: toPublicUser(user) });
  } catch (error) {
    console.error('Login failed:', error.message);
    response.status(500).json({ error: 'Unable to sign in.' });
  }
});

router.post('/logout', async (request, response) => {
  const cookies = parseCookie(request.headers.cookie || '');
  const token = cookies[SESSION_COOKIE_NAME];

  try {
    if (token) {
      await prisma.userSession.deleteMany({
        where: { tokenHash: hashSessionToken(token) },
      });
    }

    response.setHeader('Set-Cookie', clearSessionCookie());
    response.status(204).end();
  } catch (error) {
    console.error('Logout failed:', error.message);
    response.status(500).json({ error: 'Unable to sign out.' });
  }
});

router.get('/me', requireAuth, (request, response) => {
  response.json({ user: request.auth.user });
});

export default router;
