import { createHash, randomBytes } from 'node:crypto';
import argon2 from 'argon2';
import { stringifySetCookie } from 'cookie';
import { prisma } from '../db/prisma.js';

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

export async function createCustomer({ fullName, email, password }) {
  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });

  return prisma.user.create({
    data: {
      fullName,
      email,
      passwordHash,
      role: 'CUSTOMER',
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
    },
  });
}

export async function verifyLogin(email, password) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return null;
  }

  const passwordMatches = await argon2.verify(user.passwordHash, password);
  return passwordMatches ? user : null;
}

export async function createUserSession(userId) {
  const token = randomBytes(32).toString('base64url');
  const tokenHash = hashSessionToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.userSession.create({
    data: { tokenHash, userId, expiresAt },
  });

  return { token, expiresAt };
}
