import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';
import {
  getAnnouncements,
  getAnnouncement,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from '../controllers/announcements.controller.js';

const router = express.Router();

// Public routes (both admin and resident can view)
router.route('/')
  .get(getAnnouncements) // Get all announcements
  .post(protect, authorize('admin'), createAnnouncement); // Create announcement (admin only)

router.route('/:id')
  .get(getAnnouncement) // Get single announcement
  .put(protect, authorize('admin'), updateAnnouncement) // Update announcement (admin only)
  .delete(protect, authorize('admin'), deleteAnnouncement); // Delete announcement (admin only)

export default router;

