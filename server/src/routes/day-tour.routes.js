import { Router } from 'express';
import {
  listAdminDayTours,
  listPublicDayTours,
  updateDayTourRecord,
} from '../controllers/day-tour.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', listPublicDayTours);
router.get('/admin', requireAuth, requireAdmin, listAdminDayTours);
router.patch('/:slug', requireAuth, requireAdmin, updateDayTourRecord);

export default router;
