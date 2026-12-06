import { createHash } from 'node:crypto';
import { stringifySetCookie } from 'cookie';

export const SESSION_COOKIE_NAME = 'campjhomes_session';
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

const sessionTtlHours = Number(process.env.SESSION_TTL_HOURS || 24);

if (!Number.isFinite(sessionTtlHours) || sessionTtlHours < 1 || sessionTtlHours > 720) {
  throw new Error('SESSION_TTL_HOURS must be a number between 1 and 720.');
}

export const SESSION_TTL_MS = sessionTtlHours * 60 * 60 * 1000;

export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function toPublicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  };
}

export function hashSessionToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  };
}

export function createSessionCookie(token) {
  return stringifySetCookie({
    name: SESSION_COOKIE_NAME,
    value: token,
    ...cookieOptions(),
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export function clearSessionCookie() {
  return stringifySetCookie({
    name: SESSION_COOKIE_NAME,
    value: '',
    ...cookieOptions(),
    expires: new Date(0),
  });
}
