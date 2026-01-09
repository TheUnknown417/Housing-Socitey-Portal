import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock3, CheckCircle2, Filter, Loader2, Search, XCircle } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';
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

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    priority: '',
    status: '',
    unit: '',
    sort: 'newest',
  });

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get('/complaints', { params: filters });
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

    const upsertComplaint = (payload) => {
      setComplaints((prev) => {
        const exists = prev.find((c) => c._id === payload._id);
        if (exists) {
          return prev.map((c) => (c._id === payload._id ? payload : c));
        }
        return [payload, ...prev];
      });
    };

    socket.on('complaint:new', upsertComplaint);
    socket.on('complaint:update', upsertComplaint);

    return () => {
      socket.off('complaint:new', upsertComplaint);
      socket.off('complaint:update', upsertComplaint);
      disconnectSocket();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category, filters.priority, filters.status, filters.unit, filters.sort]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axiosInstance.patch(`/complaints/${id}/status`, { status });
      const updated = res.data?.data;
      if (updated) {
        setComplaints((prev) => prev.map((c) => (c._id === id ? updated : c)));
      }
    } catch (error) {
      console.error('Update status error', error);
    }
  };

  const filteredStats = useMemo(() => {
    const open = complaints.filter((c) => c.status !== 'Resolved');
    const high = complaints.filter((c) => c.priority === 'High');
    return { open: open.length, high: high.length };
  }, [complaints]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Complaints Desk</h1>
          <p className="text-gray-600">Real-time complaints feed with triage controls.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">Live</div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 border border-amber-200">
            {filteredStats.open} open • {filteredStats.high} high priority
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-600">
              <Search className="h-4 w-4" />
              <span>Filter complaints</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filters.category}
              onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
            >
              <option value="">Category</option>
              {['Plumbing', 'Electricity', 'Security', 'Others'].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
            >
              <option value="">Priority</option>
              {['High', 'Medium', 'Low'].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              value={filters.status}
              onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
            >
              <option value="">Status</option>
              {['Pending', 'In Progress', 'Resolved'].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <input
              value={filters.unit}
              onChange={(e) => setFilters((prev) => ({ ...prev, unit: e.target.value }))}
              placeholder="Unit"
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
            />
            <select
              value={filters.sort}
              onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <button
              onClick={() =>
                setFilters({ category: '', priority: '', status: '', unit: '', sort: 'newest' })
              }
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading complaints...
          </div>
        ) : complaints.length === 0 ? (
          <div className="p-6 border border-dashed border-gray-200 rounded-xl text-center text-gray-500">
            No complaints yet.
          </div>
        ) : (
          <div className="space-y-4">
            {complaints.map((complaint, idx) => (
              <motion.div
                key={complaint._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className="p-5 rounded-lg border border-gray-100 hover:border-slate-200 hover:shadow-md transition-all bg-white"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 shadow-md">
                      <AlertTriangle className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-gray-900">{complaint.description}</h3>
                        <span
                          className={`px-2 py-1 rounded-md text-xs font-semibold border ${priorityColors[complaint.priority] || 'bg-gray-100 text-gray-700 border-gray-200'}`}
                        >
                          {complaint.priority || 'Medium'}
                        </span>
                        <span className="px-2 py-1 rounded-md text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                          {complaint.category}
                        </span>
                        <span className="px-2 py-1 rounded-md text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-200">
                          {complaint.complaintBy?.unit || 'N/A'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Raised by <span className="font-semibold">{complaint.complaintBy?.name}</span> •{' '}
                        {new Date(complaint.createdAt).toLocaleString()} • {complaint.daysOpen} days open
                      </p>
                      {complaint.notes ? (
                        <p className="text-sm text-gray-700 border-l-4 border-slate-900 pl-3">
                          Admin notes: {complaint.notes}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-md font-bold text-xs border ${statusColors[complaint.status] || statusColors.Pending}`}
                  >
                    {complaint.status}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => handleStatusChange(complaint._id, 'Pending')}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                      complaint.status === 'Pending'
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Clock3 className="h-4 w-4" />
                    Pending
                  </button>
                  <button
                    onClick={() => handleStatusChange(complaint._id, 'In Progress')}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                      complaint.status === 'In Progress'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <AlertTriangle className="h-4 w-4" />
                    In Progress
                  </button>
                  <button
                    onClick={() => handleStatusChange(complaint._id, 'Resolved')}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${
                      complaint.status === 'Resolved'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Resolved
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminComplaints;
