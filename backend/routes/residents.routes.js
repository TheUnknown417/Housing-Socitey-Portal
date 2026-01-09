import express from 'express';
import { updateProfile } from '../controllers/residents.controller.js';
   
import {
  getResidents,
  approveNOC,
  rejectNOC,
  getResidentNOC,
} from '../controllers/residents.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Admin routes
router.get('/', protect, authorize('admin'), getResidents);
router.put('/:id/approve-noc', protect, authorize('admin'), approveNOC);
router.put('/:id/reject-noc', protect, authorize('admin'), rejectNOC);

// Resident route
router.get('/noc', protect, authorize('resident'), getResidentNOC);
router.put('/profile', protect, updateProfile);

export default router;







