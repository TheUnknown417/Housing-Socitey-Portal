import { motion } from 'framer-motion';
import PageHeader from '../../components/PageHeader';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Calendar } from 'lucide-react';

const Announcements = () => {
  // Sample data - replace with real data from API
  const announcements = [
    {
      id: 1,
      title: 'Monthly Maintenance Meeting',
      description:
        'The monthly maintenance meeting will be held on January 20th at 6 PM in the community hall.',
      category: 'Meeting',
      date: '2024-01-15',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Water Supply Interruption',
      description:
        'Water supply will be interrupted on January 18th from 9 AM to 3 PM for maintenance work.',
      category: 'Maintenance',
      date: '2024-01-14',
      priority: 'high',
    },
    {
      id: 3,
      title: 'New Year Celebration',
      description:
        'Join us for the New Year celebration on January 1st at 7 PM in the community hall.',
      category: 'Event',
      date: '2024-01-01',
      priority: 'medium',
    },
  ];

  const getPriorityBadge = (priority) => {
    const variants = {
      high: 'destructive',
      medium: 'default',
      low: 'secondary',
    };
    return (
      <Badge variant={variants[priority] || 'default'}>
        {priority.toUpperCase()}
      </Badge>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Announcements"
        description="Stay updated with society announcements"
        actionLabel="New Announcement"
        onAction={() => console.log('New announcement')}
      />

      <div className="grid gap-4">
        {announcements.map((announcement) => (
          <motion.div
            key={announcement.id}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-foreground">
                      {announcement.title}
                    </h3>
                    {getPriorityBadge(announcement.priority)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {announcement.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {announcement.date}
                    </div>
                    <Badge variant="outline">{announcement.category}</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Announcements;








