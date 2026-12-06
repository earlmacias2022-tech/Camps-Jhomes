import { randomBytes } from 'node:crypto';
import { parseCookie } from 'cookie';
import argon2 from 'argon2';
import {
  clearSessionCookie,
  createSessionCookie,
  hashSessionToken,
  isValidEmail,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
  toPublicUser,
} from '../services/auth.service.js';
import { createUser, findUserByEmail } from '../models/user.model.js';
import {
  createSession,
  deleteSessionByTokenHash,
} from '../models/session.model.js';

export async function register(request, response) {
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
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
    const user = await createUser({ fullName, email, passwordHash });
    response.status(201).json({ user: toPublicUser(user) });
  } catch (error) {
    if (error.code === '23505') {
      response.status(409).json({ error: 'An account with that email already exists.' });
      return;
    }

    console.error('Registration failed:', error.message);
    response.status(500).json({ error: 'Unable to create the account.' });
  }
}

export async function login(request, response) {
  const rawEmail = typeof request.body?.email === 'string' ? request.body.email : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';

  if (!rawEmail || !password) {
    response.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  try {
    const user = await findUserByEmail(normalizeEmail(rawEmail));
    const passwordMatches = user
      ? await argon2.verify(user.passwordHash, password)
      : false;

    if (!passwordMatches) {
      response.status(401).json({ error: 'Email or password is incorrect.' });
      return;
    }

    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    await createSession({
      tokenHash: hashSessionToken(token),
      userId: user.id,
      expiresAt,
    });

    response.setHeader('Set-Cookie', createSessionCookie(token));
    response.json({ user: toPublicUser(user) });
  } catch (error) {
    console.error('Login failed:', error.message);
    response.status(500).json({ error: 'Unable to sign in.' });
  }
}

export async function logout(request, response) {
  const cookies = parseCookie(request.headers.cookie || '');
  const token = cookies[SESSION_COOKIE_NAME];

  try {
    if (token) {
      await deleteSessionByTokenHash(hashSessionToken(token));
    }

    response.setHeader('Set-Cookie', clearSessionCookie());
    response.status(204).end();
  } catch (error) {
    console.error('Logout failed:', error.message);
    response.status(500).json({ error: 'Unable to sign out.' });
  }
}
