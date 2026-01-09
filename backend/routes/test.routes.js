import express from 'express';

const router = express.Router();

// @route   GET /api/test
// @desc    Test route to check if backend is working
// @access  Public
router.get('/', (req, res) => {
  res.json({ message: 'Backend is working' });
});

export default router;


