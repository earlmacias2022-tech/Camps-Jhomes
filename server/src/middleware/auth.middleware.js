import { parseCookie } from 'cookie';
import { findSessionWithUser, deleteSessionById } from '../models/session.model.js';
import {
  clearSessionCookie,
  hashSessionToken,
  SESSION_COOKIE_NAME,
  toPublicUser,
} from '../services/auth.service.js';

export async function requireAuth(request, response, next) {
  const cookies = parseCookie(request.headers.cookie || '');
  const token = cookies[SESSION_COOKIE_NAME];

  if (!token) {
    response.status(401).json({ error: 'Authentication required.' });
    return;
  }

  try {
    const session = await findSessionWithUser(hashSessionToken(token));

    if (!session) {
      response.setHeader('Set-Cookie', clearSessionCookie());
      response.status(401).json({ error: 'Session is invalid or expired.' });
      return;
    }

    if (session.expiresAt <= new Date()) {
      await deleteSessionById(session.sessionId);
      response.setHeader('Set-Cookie', clearSessionCookie());
      response.status(401).json({ error: 'Session is invalid or expired.' });
      return;
    }

    request.auth = {
      sessionId: session.sessionId,
      user: toPublicUser({
        id: session.userId,
        fullName: session.fullName,
        email: session.email,
        role: session.role,
      }),
    };

    next();
  } catch (error) {
    console.error('Authentication check failed:', error.message);
    response.status(500).json({ error: 'Unable to verify the session.' });
  }
}

export function requireAdmin(request, response, next) {
  if (!request.auth) {
    response.status(401).json({ error: 'Authentication required.' });
    return;
  }

  if (request.auth.user.role !== 'ADMIN') {
    response.status(403).json({ error: 'Administrator access required.' });
    return;
  }

  next();
}
