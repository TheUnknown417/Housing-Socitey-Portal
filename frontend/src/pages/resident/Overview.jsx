import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Wallet, AlertCircle, CalendarClock, Shield } from 'lucide-react';
import { formatPKR } from '../../utils/format';

const ResidentOverview = () => {
  const { user } = useAuth();

  const stats = [
    { icon: Wallet, label: 'Outstanding dues', value: formatPKR(0), subtitle: 'No dues yet', gradient: 'from-emerald-500 to-teal-500' },
    { icon: CalendarClock, label: 'Upcoming bill', value: 'No bill', subtitle: 'No data yet', gradient: 'from-blue-500 to-cyan-500' },
    { icon: AlertCircle, label: 'Complaints', value: '0 open', subtitle: 'No data yet', gradient: 'from-amber-500 to-orange-500' },
    { icon: Shield, label: 'Status', value: 'Active', subtitle: 'Account verified', gradient: 'from-purple-500 to-pink-500' },
  ];

  const schedule = [];

  const updates = [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Society Snapshot</h1>
          <p className="text-gray-600 mt-1">
              House {user?.houseNumber && user?.block ? `${user.houseNumber}-${user.block}` : user?.houseNumber || user?.house_no || '—'}
         </p>
        </div>
        <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl font-semibold text-sm border-2 border-emerald-200">
          Access verified
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 border-gray-100 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full blur-2xl`}></div>
                <div className="relative">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg mb-4 w-fit`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-sm font-semibold text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.subtitle}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Schedule Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Upcoming Maintenance</h2>
              <p className="text-gray-600 mt-1">We keep you notified in advance</p>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold border-2 border-blue-200">
              Auto reminders
            </div>
          </div>
          {schedule.length === 0 ? (
            <div className="p-6 border border-dashed border-gray-200 rounded-xl text-center text-gray-500">
              No upcoming maintenance yet.
            </div>
          ) : (
            <div className="space-y-4">
              {schedule.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <p className="font-bold text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.time}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold border-2 border-gray-200">
                    {item.badge}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Updates Card */}
        <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Latest Updates</h2>
            <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">
              View all
            </button>
          </div>
          {updates.length === 0 ? (
            <div className="p-6 border border-dashed border-gray-200 rounded-xl text-center text-gray-500">
              No updates yet.
            </div>
          ) : (
            <div className="space-y-4">
              {updates.map((update, idx) => (
                <motion.div
                  key={update.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-xl">{update.icon}</div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">{update.title}</p>
                      <p className="text-sm text-gray-600">{update.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResidentOverview;
