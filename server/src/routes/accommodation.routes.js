import { Router } from 'express';
import {
  createAccommodationRecord,
  getAccommodationImage,
  listAdminAccommodations,
  listPublicAccommodations,
  permanentlyDeleteAccommodation,
  permanentlyDeleteAccommodationImage,
  setAccommodationStatus,
  updateAccommodationRecord,
  uploadAccommodationImage,
  getAccommodationImageRecord,
} from '../controllers/accommodation.controller.js';
import { requireAdmin, requireAuth } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', listPublicAccommodations);
router.get('/admin', requireAuth, requireAdmin, listAdminAccommodations);
router.post('/:id/images', requireAuth, requireAdmin, uploadAccommodationImage);
router.get('/:id/images/:imageId', getAccommodationImageRecord);
router.delete('/:id/images/:imageId', requireAuth, requireAdmin, permanentlyDeleteAccommodationImage);
router.get('/:id/image', getAccommodationImage);
router.post('/', requireAuth, requireAdmin, createAccommodationRecord);
router.patch('/:id', requireAuth, requireAdmin, updateAccommodationRecord);
router.patch('/:id/status', requireAuth, requireAdmin, setAccommodationStatus);
router.delete('/:id', requireAuth, requireAdmin, permanentlyDeleteAccommodation);

export default router;
