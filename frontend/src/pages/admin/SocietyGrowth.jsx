import { motion } from 'framer-motion';
import { TrendingUp, Activity, LineChart, Users, ArrowUp } from 'lucide-react';

const growthMetrics = [
  { label: 'Maintenance collection rate', value: 92, delta: '+3.4%', color: 'from-blue-500 to-indigo-500' },
  { label: 'Complaint resolution SLA', value: 81, delta: '+4.1%', color: 'from-emerald-500 to-teal-500' },
  { label: 'Visitor pre-approvals', value: 76, delta: '+6.8%', color: 'from-amber-500 to-orange-500' },
  { label: 'Amenity utilisation', value: 63, delta: '+2.3%', color: 'from-fuchsia-500 to-purple-500' },
];

const trendline = [72, 74, 75, 78, 80, 83, 88, 92];

const SocietyGrowth = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Society Growth</h1>
        <p className="text-gray-600">Track the health of collections, service delivery, and engagement</p>
      </div>

      {/* Operational Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Operational Score</h2>
              <p className="text-gray-600 mt-1">Trailing 8 weeks</p>
            </div>
            <div className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl font-semibold text-sm border-2 border-emerald-200">
              Improving steadily
            </div>
          </div>
          <div className="flex items-end gap-3 h-48 mb-4">
            {trendline.map((point, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full rounded-t-xl bg-gradient-to-t from-blue-500 to-purple-500 shadow-lg transition-all hover:shadow-xl"
                  style={{ height: `${point}%` }}
                />
                <span className="text-xs text-gray-500 mt-2 font-semibold">W{idx + 1}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            Collections, resident satisfaction and SLA compliance combined
          </div>
        </div>

        {/* Engagement Highlights */}
        <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Engagement Highlights</h2>
          <p className="text-gray-600 text-sm mb-6">Resident touchpoints</p>
          <div className="space-y-4">
            {[
              { icon: Users, label: 'Weekly active residents', value: '247' },
              { icon: LineChart, label: 'Digital payments', value: '89%' },
              { icon: Activity, label: 'Amenity bookings', value: '312 this month' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{item.label}</p>
                        <p className="text-sm text-gray-600">{item.value}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-700 border-2 border-emerald-200">
                      Live
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">KPIs That Matter</h2>
          <p className="text-gray-600 mt-1">Stay ahead of collections, safety and satisfaction targets</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {growthMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50"
            >
              <p className="text-sm text-gray-600 mb-3 font-semibold">{metric.label}</p>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-3xl font-bold text-gray-900">{metric.value}%</span>
                <span className="px-2 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-700 border-2 border-emerald-200 flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  {metric.delta}
                </span>
              </div>
              <div className="h-3 rounded-full bg-gray-200 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                  className={`h-full rounded-full bg-gradient-to-r ${metric.color} shadow-lg`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocietyGrowth;
