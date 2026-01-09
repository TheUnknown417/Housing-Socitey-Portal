import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, CalendarDays, Bell } from 'lucide-react';
import axiosInstance from '../../utils/axiosInstance';

const ResidentAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newAnnouncements, setNewAnnouncements] = useState([]);

  const priorityColors = {
    High: 'bg-red-100 text-red-700 border-red-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Low: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  useEffect(() => {
    fetchAnnouncements();
    // Poll for new announcements every 30 seconds
    const interval = setInterval(fetchAnnouncements, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/announcements');
      const fetchedAnnouncements = response.data.data || [];
      
      // Check for new announcements
      const lastFetchTime = localStorage.getItem('lastAnnouncementFetch');
      if (lastFetchTime) {
        const newOnes = fetchedAnnouncements.filter(
          (ann) => new Date(ann.createdAt) > new Date(lastFetchTime)
        );
        if (newOnes.length > 0) {
          setNewAnnouncements(newOnes);
          // Show browser notification if permission granted
          if (Notification.permission === 'granted') {
            newOnes.forEach((ann) => {
              new Notification(`New Announcement: ${ann.title}`, {
                body: ann.description.substring(0, 100),
                icon: '/vite.svg',
              });
            });
          }
        }
      } else {
        // Request notification permission on first load
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission();
        }
      }
      
      setAnnouncements(fetchedAnnouncements);
      localStorage.setItem('lastAnnouncementFetch', new Date().toISOString());
      setError('');
    } catch (err) {
      console.error('Error fetching announcements:', err);
      setError(err.response?.data?.message || 'Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  };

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
          <p className="text-gray-600">All community updates shared by the admin team</p>
        </div>
        {newAnnouncements.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-xl font-semibold text-sm border-2 border-red-200 animate-pulse">
            <Bell className="h-4 w-4" />
            {newAnnouncements.length} New
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          <p>{error}</p>
        </div>
      )}

      {/* Announcements List */}
      <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Latest</h2>
            <p className="text-gray-600 mt-1">You receive alerts for high priority updates automatically</p>
          </div>
          <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-semibold text-sm border-2 border-blue-200">
            Auto alerts
          </div>
        </div>

        <div className="space-y-4">
          {announcements.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Megaphone className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-semibold">No announcements yet</p>
              <p className="text-sm">Check back later for updates from the admin team</p>
            </div>
          ) : (
            announcements.map((announcement, idx) => {
              const announcementDate = announcement.date ? new Date(announcement.date).toISOString().split('T')[0] : '';
              const isNew = newAnnouncements.some((na) => na._id === announcement._id);
              return (
                <motion.div
                  key={announcement._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-5 rounded-xl border-2 transition-all bg-gradient-to-r from-white to-gray-50 ${
                    isNew
                      ? 'border-red-300 shadow-lg bg-gradient-to-r from-red-50 to-white'
                      : 'border-gray-100 hover:border-blue-200 hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                      <Megaphone className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-lg font-bold text-gray-900">{announcement.title}</h3>
                        {isNew && (
                          <span className="px-2 py-1 rounded-lg text-xs font-bold bg-red-500 text-white animate-pulse">
                            NEW
                          </span>
                        )}
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold border-2 ${priorityColors[announcement.priority]}`}>
                          {announcement.priority}
                        </span>
                        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 border-2 border-gray-200">
                          {announcement.category}
                        </span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{announcement.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays className="h-4 w-4" />
                        Effective {announcementDate}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default ResidentAnnouncements;
