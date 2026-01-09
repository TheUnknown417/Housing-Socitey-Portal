import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Home,
  Wallet,
  Activity,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { formatPKR } from '../../utils/format';
import axiosInstance from '../../utils/axiosInstance';

const AdminOverview = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    axiosInstance
      .get('/complaints?sort=newest')
      .then((res) => setComplaints(res.data?.data || []))
      .catch((err) => console.error('Fetch complaints error', err));
  }, []);

  const openComplaints = complaints.filter((c) => c.status !== 'Resolved');
  const highPriorityComplaints = complaints.filter((c) => c.priority === 'High');

  const stats = [
    { 
      icon: Users, 
      label: 'Active Residents', 
      value: '0', 
      subtitle: 'No data yet',
      change: '0',
      trend: 'up',
      gradient: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Wallet, 
      label: 'Maintenance Collected', 
      value: formatPKR(0),
      subtitle: 'No data yet',
      change: '+0%',
      trend: 'up',
      gradient: 'from-emerald-500 to-teal-500'
    },
    { 
      icon: Activity, 
      label: 'Open Complaints', 
      value: openComplaints.length.toString(), 
      subtitle: `${highPriorityComplaints.length} high priority`,
      change: '0',
      trend: 'down',
      gradient: 'from-amber-500 to-orange-500'
    },
    { 
      icon: Home, 
      label: 'Total Units', 
      value: '0', 
      subtitle: 'No data yet',
      change: '0',
      trend: 'up',
      gradient: 'from-purple-500 to-pink-500'
    },
  ];

  const tasks = [];

  const revenue = [];

  const health = [];

  const notices = [];

  return (
    <div className="space-y-6">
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
              <div className="relative p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-full blur-2xl`}></div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                      stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.subtitle}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Tasks Card */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Operational Focus</h2>
              <p className="text-sm text-gray-500 mt-1">Keep the society flowing smoothly</p>
            </div>
            <div className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-semibold rounded-full">
              Live
            </div>
          </div>
          {tasks.length === 0 ? (
            <div className="p-4 border border-dashed border-gray-200 rounded-xl text-gray-500">
              No operational tasks yet.
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task, idx) => (
                <motion.div
                  key={task.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all group cursor-pointer"
                >
                  <div className={`p-2 rounded-lg ${
                    task.priority === 'high' ? 'bg-red-100 text-red-600' :
                    task.priority === 'medium' ? 'bg-amber-100 text-amber-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{task.title}</p>
                    <p className="text-sm text-gray-500">{task.owner}</p>
                  </div>
                  <div className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg">
                    {task.status}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Health Metrics */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Society Health</h2>
          <p className="text-sm text-gray-500 mb-6">Week-on-week reliability</p>
          {health.length === 0 ? (
            <div className="p-4 border border-dashed border-gray-200 rounded-xl text-gray-500">
              No health metrics yet.
            </div>
          ) : (
            <div className="space-y-6">
              {health.map((metric, idx) => (
                <div key={metric.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 font-medium">{metric.label}</span>
                    <span className="font-bold text-gray-900">{metric.value}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ delay: idx * 0.2, duration: 0.8 }}
                      className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Revenue and Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Collections Mix</h2>
              <p className="text-sm text-gray-500 mt-1">Month to date inflow</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xs font-semibold">+6.2% vs last month</span>
            </div>
          </div>
          {revenue.length === 0 ? (
            <div className="p-4 border border-dashed border-gray-200 rounded-xl text-gray-500">
              No collection data yet.
            </div>
          ) : (
            <div className="space-y-5">
              {revenue.map((item, idx) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                    <span className="text-sm font-bold text-gray-900">{formatPKR(item.amount)}</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ delay: idx * 0.1, duration: 0.8 }}
                      className={`h-full rounded-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notices Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Upcoming Notices</h2>
          <p className="text-sm text-gray-500 mb-6">Shared with residents</p>
          {notices.length === 0 ? (
            <div className="p-4 border border-dashed border-gray-200 rounded-xl text-center text-gray-500">
              No notices yet.
            </div>
          ) : (
            <div className="space-y-4">
              {notices.map((notice, idx) => (
                <motion.div
                  key={notice.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="text-2xl">{notice.icon}</div>
                    <div className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg">
                      {notice.badge}
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors mb-2">{notice.title}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <AlertTriangle className="h-3 w-3 text-amber-500" />
                    {notice.time}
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

export default AdminOverview;
