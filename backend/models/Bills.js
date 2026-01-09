import mongoose from 'mongoose'; // Use import instead of require

const BillSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  month: { type: String, required: true },
  due: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: 'Unpaid' },
  residentId: { type: String },
  category: { type: String },
  fileName: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// Use export default instead of module.exports
const Bill = mongoose.model('Bill', BillSchema);
export default Bill;