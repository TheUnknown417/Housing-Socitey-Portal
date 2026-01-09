import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Upload, FileText, CalendarClock, Trash2, Plus, Download, CheckCircle, Loader2, X } from 'lucide-react';
import { formatPKR } from '../../utils/format';

const AdminBills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    month: '',
    amount: '',
    category: 'Maintenance',
    file: null,
  });
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Load existing bills from MongoDB on mount
  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/bills');
        setBills(res.data);
      } catch (err) {
        console.error("Failed to load bills:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  // Handle Upload (Connects to MongoDB)
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!form.month || !form.amount) return;
    
    setUploading(true);

    const billPayload = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      month: form.month,
      due: "25th of " + form.month.split(' ')[0],
      amount: Number(form.amount),
      residentId: "ALL_RESIDENTS",
      category: form.category,
      fileName: form.file ? form.file.name : 'No Attachment'
    };

    try {
      const response = await axios.post('http://localhost:5000/api/bills/add', billPayload);
      setBills((prev) => [response.data, ...prev]);
      setForm({ month: '', amount: '', category: 'Maintenance', file: null });
      setShowForm(false);
      alert("Bill published successfully to MongoDB!");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Error uploading to database. Check if backend is running.");
    } finally {
      setUploading(false);
    }
  };

  const removeBill = async (id, mongoId) => {
    if (window.confirm('Delete this bill from database?')) {
      try {
        await axios.delete(`http://localhost:5000/api/bills/${mongoId}`);
        setBills((prev) => prev.filter((b) => b.id !== id));
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete bill");
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 font-display">Bills & Invoices</h1>
          <p className="text-gray-600 font-medium">Upload monthly PDFs and keep residents informed instantly</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
        >
          {showForm ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          {showForm ? 'Cancel' : 'Upload Bill'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-50 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Create New Invoice</h2>
              <form onSubmit={handleUpload} className="space-y-5">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Billing Month</label>
                  <input
                    type="text"
                    placeholder="e.g. October 2025"
                    value={form.month}
                    onChange={(e) => setForm({ ...form, month: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Amount (₨)</label>
                  <input
                    type="number"
                    placeholder="3400"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none transition-all font-bold text-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none transition-all font-medium"
                  >
                    <option>Maintenance</option>
                    <option>Utilities</option>
                    <option>Security</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Attachment (Optional)</label>
                  <label className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-blue-400 transition-all">
                    <Upload className="h-5 w-5 text-gray-400" />
                    <span className="text-sm font-medium text-gray-500">
                      {form.file ? form.file.name : 'Upload PDF'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                      className="hidden"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full px-4 py-4 bg-gray-900 hover:bg-black text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-xl disabled:opacity-50 transition-all"
                >
                  {uploading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : 'Confirm & Publish'}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {/* Bills List */}
        <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Active Invoices</h2>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black border border-emerald-100 uppercase tracking-widest">
                <CheckCircle className="h-3 w-3" /> Live Atlas Sync
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-500" />
              </div>
            ) : bills.length === 0 ? (
              <div className="p-12 border-2 border-dashed border-gray-100 rounded-2xl text-center text-gray-400 font-medium italic">
                The database is empty. Upload your first bill to see it here.
              </div>
            ) : (
              <div className="space-y-4">
                {bills.map((bill) => (
                  <motion.div
                    key={bill._id}
                    layout
                    className="flex items-center justify-between p-5 rounded-2xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-gray-900 group-hover:bg-blue-600 transition-colors">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{bill.month}</h3>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{bill.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <p className="text-xl font-black text-gray-900">{formatPKR(bill.amount)}</p>
                      <button 
                        onClick={() => removeBill(bill.id, bill._id)} 
                        className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminBills;