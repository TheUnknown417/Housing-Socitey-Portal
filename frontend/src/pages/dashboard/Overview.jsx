import { useEffect, useState } from 'react';
import { Users, AlertCircle, FileText, UserCheck } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import axiosInstance from '../../utils/axiosInstance';
import { motion } from 'framer-motion';

const Overview = () => {
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    // Test backend connection
    axiosInstance
      .get('/test')
      .then((response) => {
        console.log('Backend test response:', response.data);
        setApiConnected(true);
      })
      .catch((error) => {
        console.error('Backend connection error:', error);
        setApiConnected(false);
      });
  }, []);

  const stats = [
    {
      icon: Users,
      label: 'Total Residents',
      value: '0',
      subtitle: 'No data yet',
    },
    {
      icon: AlertCircle,
      label: 'Pending Complaints',
      value: '0',
      subtitle: 'No data yet',
    },
    {
      icon: FileText,
      label: 'Unpaid Bills',
      value: '0',
      subtitle: 'No data yet',
    },
    {
      icon: UserCheck,
      label: 'Visitors Today',
      value: '0',
      subtitle: 'No data yet',
    },
  ];

  const recentActivity = [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* API Status Badge */}
      {apiConnected && (
        <div className="flex justify-end">
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800">
            API Connected
          </Badge>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Recent Activity
        </h2>
        <div className="space-y-3">
          {recentActivity.length === 0 ? (
            <p className="text-sm text-muted-foreground">No activity yet.</p>
          ) : (
            recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="mt-1">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default Overview;






