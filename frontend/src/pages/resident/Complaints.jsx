import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Loader2, Plus } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import { getSocket, disconnectSocket } from '../../utils/socket';

const statusColors = {
  Pending: 'bg-amber-100 text-amber-700 border-amber-200',
  'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
  Resolved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const priorityColors = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  Low: 'bg-blue-100 text-blue-700 border-blue-200',
};

const ResidentComplaints = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ category: 'Plumbing', description: '', unit: '' });
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchComplaints = async () => {
    if (!user?._id) return;
    setLoading(true);
    try {
      const res = await axiosInstance.get('/complaints', {
        params: { userId: user._id, sort: 'newest' },
      });
      setComplaints(res.data?.data || []);
    } catch (error) {
      console.error('Fetch complaints error', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
    const socket = getSocket();

    const handleUpdate = (updated) => {
      setComplaints((prev) => {
        const exists = prev.find((c) => c._id === updated._id);
        if (exists) {
          return prev.map((c) => (c._id === updated._id ? updated : c));
        }
        if (updated.complaintBy?.userId !== user?._id) return prev;
        return [updated, ...prev];
      });
    };

    socket.on('complaint:update', handleUpdate);
    socket.on('complaint:new', handleUpdate);

    return () => {
      socket.off('complaint:update', handleUpdate);
      socket.off('complaint:new', handleUpdate);
      disconnectSocket();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?._id) return;
    setSubmitting(true);
    try {
      const payload = {
        complaintBy: {
          userId: user._id,
          name: user.name,
          unit: form.unit || user.houseNumber,
        },
        category: form.category,
        description: form.description,
        unit: form.unit || user.houseNumber,
      };
      const res = await axiosInstance.post('/complaints', payload);
      const newComplaint = res.data?.data;
      if (newComplaint) {
        setComplaints((prev) => [newComplaint, ...prev]);
      }
      setForm({ category: 'Plumbing', description: '', unit: user?.houseNumber || '' });
      setShowForm(false);
    } catch (error) {
      console.error('Submit complaint error', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complaints</h1>
          <p className="text-gray-600">Raise an issue and track live updates from the admin desk</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-lg transition-all"
        >
          <Plus className="h-5 w-5" />
          {showForm ? 'Cancel' : 'New Complaint'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {showForm && (
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 sticky top-24 space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">New Complaint</h2>
                <p className="text-sm text-gray-500 mt-1">Be descriptive so the team can resolve faster.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-slate-900 focus:outline-none"
                  >
                    {['Plumbing', 'Electricity', 'Security', 'Others'].map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea
                    rows={4}
                    placeholder="Describe the issue with as many details as possible"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Unit / Apartment</label>
                  <input
                    type="text"
                    placeholder="e.g. B-204"
                    value={form.unit || user?.houseNumber || ''}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-slate-900 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-md transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {submitting ? 'Submitting...' : 'Submit Complaint'}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Tickets</h2>
                <p className="text-gray-600 mt-1">Real-time updates without refresh.</p>
              </div>
              <div className="px-3 py-1 bg-slate-900 text-white rounded-full text-xs font-semibold">
                Live
              </div>
            </div>

            {loading ? (
              <div className="flex items-center gap-2 text-gray-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading complaints...</span>
              </div>
            ) : complaints.length === 0 ? (
              <div className="p-6 border border-dashed border-gray-200 rounded-xl text-center text-gray-500">
                No complaints yet. Raise your first ticket to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint, idx) => (
                  <motion.div
                    key={complaint._id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-5 rounded-lg border border-gray-100 hover:border-slate-200 hover:shadow-md transition-all bg-white"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="p-3 rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 shadow-md">
                          <AlertCircle className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <h3 className="text-lg font-semibold text-gray-900">{complaint.description}</h3>
                          <p className="text-sm text-gray-600">
                            {complaint.category} • Unit {complaint.complaintBy?.unit || 'N/A'}
                          </p>
                          <p className="text-xs text-gray-500">
                            Opened {new Date(complaint.createdAt).toLocaleString()} • {complaint.daysOpen} days open
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${priorityColors[complaint.priority] || 'bg-gray-100 text-gray-700 border-gray-200'}`}
                        >
                          {complaint.priority || 'Medium'}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${statusColors[complaint.status] || statusColors.Pending}`}
                        >
                          {complaint.status}
                        </span>
                      </div>
                    </div>
                    {complaint.notes ? (
                      <p className="mt-3 text-sm text-gray-700 border-t border-gray-100 pt-3">
                        Admin note: {complaint.notes}
                      </p>
                    ) : null}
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

export default ResidentComplaints;
