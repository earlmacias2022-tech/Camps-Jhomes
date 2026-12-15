import express from 'express';
import cors from 'cors';
import { pool } from './db/pool.js';
import authRoutes from './routes/auth.routes.js';
import accommodationRoutes from './routes/accommodation.routes.js';
import dayTourRoutes from './routes/day-tour.routes.js';
import { requireAdmin, requireAuth } from './middleware/auth.middleware.js';

const app = express();

const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: frontendOrigin, credentials: true }));
app.use('/api/accommodations', express.json({ limit: '14mb' }), accommodationRoutes);
app.use(express.json({ limit: '10kb' }));
app.use('/api/auth', authRoutes);
app.use('/api/day-tours', dayTourRoutes);

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/api/health/db', async (_request, response) => {
  try {
    await pool.query('SELECT 1');
    response.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Database health check failed:', error.message);
    response.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

// A small protected endpoint makes it possible to verify role checks before
// administrative features are added in a later phase.
app.get('/api/admin/access-check', requireAuth, requireAdmin, (_request, response) => {
  response.json({ status: 'ok', access: 'admin' });
});

export default app;
