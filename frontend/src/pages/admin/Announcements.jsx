import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, CalendarDays, Pencil, Trash2, Plus, AlertCircle, CheckCircle } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState({
    id: null,
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    date: '',
  });
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/announcements');
      setAnnouncements(response.data.data || []);
      setError('');
    } catch (err) {
      console.error('Error fetching announcements:', err);
      setError(err.response?.data?.message || 'Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  };

  const priorityColors = {
    High: 'bg-red-100 text-red-700 border-red-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Low: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (draft.id) {
        // Update existing announcement
        await axiosInstance.put(`/announcements/${draft.id}`, {
          title: draft.title,
          description: draft.description,
          category: draft.category,
          priority: draft.priority,
          date: draft.date,
        });
      } else {
        // Create new announcement
        await axiosInstance.post('/announcements', {
          title: draft.title,
          description: draft.description,
          category: draft.category,
          priority: draft.priority,
          date: draft.date,
        });
      }

      setDraft({ id: null, title: '', description: '', category: '', priority: 'Medium', date: '' });
      setShowForm(false);
      await fetchAnnouncements(); // Refresh list
    } catch (err) {
      console.error('Error saving announcement:', err);
      setError(err.response?.data?.message || 'Failed to save announcement');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (announcement) => {
    setDraft({
      id: announcement._id,
      title: announcement.title,
      description: announcement.description,
      category: announcement.category,
      priority: announcement.priority,
      date: announcement.date ? new Date(announcement.date).toISOString().split('T')[0] : '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        await axiosInstance.delete(`/announcements/${id}`);
        await fetchAnnouncements(); // Refresh list
      } catch (err) {
        console.error('Error deleting announcement:', err);
        setError(err.response?.data?.message || 'Failed to delete announcement');
      }
    }
  };

  const totalHigh = announcements.filter((a) => a.priority === 'High').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-160px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Announcements</h1>
          <p className="text-gray-600">Publish operations, safety and community updates instantly</p>
        </div>
        <button
          onClick={() => {
            setDraft({ id: null, title: '', description: '', category: '', priority: 'Medium', date: '' });
            setShowForm(!showForm);
            setError('');
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
        >
          <Plus className="h-5 w-5" />
          {showForm ? 'Cancel' : 'New Announcement'}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          <p>{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form Card */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="xl:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {draft.id ? 'Edit Announcement' : 'New Announcement'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    placeholder="Water shutdown in C block"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Details</label>
                  <textarea
                    value={draft.description}
                    onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    placeholder="Share actionable details, timings and contacts."
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                    <input
                      type="text"
                      value={draft.category}
                      onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                      placeholder="Maintenance"
                      required
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={draft.date}
                      onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['High', 'Medium', 'Low'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setDraft({ ...draft, priority: level })}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                          draft.priority === level
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                >
                  {saving ? 'Saving...' : draft.id ? 'Update' : 'Publish'}
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {/* Announcements List */}
        <div className={showForm ? 'xl:col-span-2' : 'xl:col-span-3'}>
          <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Live Announcements</h2>
                <p className="text-gray-600 mt-1">
                  {announcements.length} active • {totalHigh} high priority
                </p>
              </div>
              <div className="px-4 py-2 bg-amber-100 text-amber-700 rounded-xl font-semibold text-sm border-2 border-amber-200">
                Newest first
              </div>
            </div>

            <div className="space-y-4">
              {announcements.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Megaphone className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-semibold">No announcements yet</p>
                  <p className="text-sm">Create your first announcement to get started</p>
                </div>
              ) : (
                announcements.map((item, idx) => {
                  const announcementDate = item.date ? new Date(item.date).toISOString().split('T')[0] : '';
                  return (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4 flex-1">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                            <Megaphone className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-3 flex-wrap">
                              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                              <span className={`px-3 py-1 rounded-lg text-xs font-bold border-2 ${priorityColors[item.priority]}`}>
                                {item.priority}
                              </span>
                              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 border-2 border-gray-200">
                                {item.category}
                              </span>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                              <CalendarDays className="h-4 w-4" />
                              Effective {announcementDate}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnnouncements;
