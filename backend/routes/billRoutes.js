import express from 'express';
const router = express.Router();
import Bill from '../models/Bills.js';

// GET all bills (Used by Resident Portal)
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 });
    res.status(200).json(bills);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bills", error: err.message });
  }
});

// POST a new bill (Used by Admin Panel)
router.post('/add', async (req, res) => {
  const { id, month, due, amount, residentId } = req.body;
  try {
    const newBill = new Bill({ id, month, due, amount, residentId });
    const savedBill = await newBill.save();
    res.status(201).json(savedBill);
  } catch (err) {
    res.status(400).json({ message: "Failed to upload bill", error: err.message });
  }
});

// UPDATE bill status after payment
router.patch('/pay/:id', async (req, res) => {
  try {
    const updatedBill = await Bill.findOneAndUpdate(
      { id: req.params.id }, 
      { status: 'Paid' },
      { new: true }
    );
    res.status(200).json(updatedBill);
  } catch (err) {
    res.status(400).json({ message: "Payment update failed" });
  }
});

export default router;